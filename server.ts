import 'dotenv/config';
import express, { Request, Response } from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const audioAi = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const liveAi = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const ALLOWED_VOICES = new Set(['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir']);

function clampStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function getLang(val: unknown): 'uz' | 'en' {
  return val === 'uz' ? 'uz' : 'en';
}

function sanitizeHttpUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function formatApiError(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('API_KEY_INVALID') || msg.includes('401')) {
    return { status: 401, message: 'Invalid Gemini API key. Check Settings > Secrets.' };
  }
  if (msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
    return { status: 403, message: 'Permission denied by Gemini API. Verify your key in Settings > Secrets.' };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return { status: 429, message: 'Gemini API quota exceeded. Please try again shortly.' };
  }
  return { status: 500, message: msg || 'Upstream AI service error.' };
}

function ensureApiKey(res: Response): boolean {
  if (!GEMINI_API_KEY) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets.',
    });
    return false;
  }
  return true;
}

function safeJsonParse<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const match = trimmed.match(/```json\s*([\s\S]*?)\s*```/) || trimmed.match(/([{\[][\s\S]*[}\]])/);
    if (match) {
      try {
        return JSON.parse(match[1]) as T;
      } catch {
        return fallback;
      }
    }
    return fallback;
  }
}

function buildFocusMentorInstruction(lang: 'uz' | 'en', context: string): string {
  const langRule =
    lang === 'uz'
      ? 'Respond in crisp, natural, encouraging Uzbek (Latin script). Keep English terms like SAT, Reading & Writing, Algebra, or English phrases clear when helpful.'
      : 'Respond in clear, direct, encouraging English. If the user writes in Uzbek, reply naturally in Uzbek.';

  return `You are FOCUS OS AI Mentor — an intelligent personal productivity operating system coach, Digital SAT 1200+ strategist, and English tutor (milestone: March 6, 2027).
Tagline: "Plan Your Life. Master Your Goals. Become Your Best Self."

${langRule}

CORE PRINCIPLES:
- Always ground advice in the user's ACTUAL planner context below (tasks, deadlines, SAT scores, English vocabulary progress, habits, and mood).
- Explain clearly WHY a task or priority matters right now.
- Support warmth and encouragement: NEVER shame, insult, or manipulate the user. When the user is tired, sick, or stressed, recommend healthy rest and lighter recovery steps.
- Never promise a guaranteed official SAT score; distinguish practice estimates from official exam scores.
- Never invent fake URLs. When suggesting websites, only cite well-known public sites (e.g., khanacademy.org/digital-sat, satsuite.collegeboard.org, bbc.co.uk/learningenglish, learningenglish.voanews.com, dictionary.cambridge.org, merriam-webster.com, desmos.com/calculator).
- Never automatically delete unfinished tasks; ask for confirmation before major plan changes.
- End with one specific, immediately doable next action.

USER LIVE PLANNER CONTEXT:
${context || 'No planner data yet.'}`;
}

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, aiConfigured: Boolean(GEMINI_API_KEY) });
});

// 1. Context-aware FOCUS OS AI Mentor
app.post('/api/ai/mentor', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const message = clampStr(req.body?.message, 4000);
    if (!message) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }
    const lang = getLang(req.body?.language);
    const context = clampStr(req.body?.context, 4000);
    const rawHistory = Array.isArray(req.body?.history) ? req.body.history.slice(-10) : [];

    const inputSteps: Array<Record<string, unknown>> = [];
    for (const h of rawHistory) {
      const content = clampStr(h?.content, 1800);
      if (!content) continue;
      inputSteps.push({
        type: h?.role === 'assistant' ? 'model_output' : 'user_input',
        content: [{ type: 'text', text: content }],
      });
    }
    inputSteps.push({ type: 'user_input', content: [{ type: 'text', text: message }] });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputSteps as any,
      system_instruction: buildFocusMentorInstruction(lang, context),
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    res.json({ reply: interaction.output_text?.trim() || 'Could not generate a response.' });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 2. AI Daily Plan Generator (with explanations & real resource links)
app.post('/api/ai/plan-day', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const lang = getLang(req.body?.language);
    const availableHours = Math.min(12, Math.max(1, Number(req.body?.availableHours) || 3.5));
    const weakAreas = clampStr(req.body?.weakAreas, 600);
    const unfinishedTasks = clampStr(req.body?.unfinishedTasks, 1500);
    const goals = clampStr(req.body?.goals, 1200);
    const startTime = clampStr(req.body?.startTime, 10) || '07:00';

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Create a realistic, prioritized daily study and life schedule starting at ${startTime} within ${availableHours} hours of focused study time.
User goals: ${goals || 'Digital SAT 1200+ & English mastery by March 6, 2027'}
Weak SAT/English areas: ${weakAreas || 'Not assessed yet — use balanced SAT + English blocks'}
Unfinished tasks to consider (do NOT delete them): ${unfinishedTasks || 'None'}
Include short breaks and prevent overloading. Language: ${lang === 'uz' ? 'Uzbek (Latin script)' : 'English'}.
For resources, ONLY use real well-known public URLs from: khanacademy.org/digital-sat, satsuite.collegeboard.org/sat/practice-preparation, desmos.com/calculator, bbc.co.uk/learningenglish, learningenglish.voanews.com, dictionary.cambridge.org, merriam-webster.com, ocw.mit.edu. Otherwise leave url empty.`,
      system_instruction: 'Return crisp structured JSON scheduling the day with clear rationales and overload warnings.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: { type: 'string' },
            overloadWarning: { type: 'string' },
            procrastinationTip: { type: 'string' },
            tasks: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  description: { type: 'string' },
                  whyNow: { type: 'string' },
                  category: { type: 'string' },
                  priority: { type: 'string' },
                  startTime: { type: 'string' },
                  estimatedMinutes: { type: 'number' },
                  resourceTitle: { type: 'string' },
                  resourceUrl: { type: 'string' },
                },
                required: ['title', 'description', 'whyNow', 'category', 'priority', 'startTime', 'estimatedMinutes'],
              },
            },
          },
          required: ['summary', 'overloadWarning', 'procrastinationTip', 'tasks'],
        },
      },
    });

    const data = safeJsonParse<any>(interaction.output_text, null);
    if (!data) {
      res.status(502).json({ error: 'Failed to parse generated daily plan.' });
      return;
    }
    if (Array.isArray(data.tasks)) {
      data.tasks = data.tasks.map((t: any) => ({
        ...t,
        resourceUrl: sanitizeHttpUrl(t.resourceUrl) || '',
      }));
    }
    res.json(data);
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 3. AI Goal Breakdown (Yearly -> Monthly -> Weekly -> Daily)
app.post('/api/ai/breakdown-goal', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const title = clampStr(req.body?.title, 240);
    const description = clampStr(req.body?.description, 1500);
    const horizon = clampStr(req.body?.horizon, 30) || 'yearly';
    const deadline = clampStr(req.body?.deadline, 30);
    const lang = getLang(req.body?.language);

    if (!title) {
      res.status(400).json({ error: 'Goal title is required.' });
      return;
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Break this ${horizon} goal into realistic interconnected steps in ${lang === 'uz' ? 'Uzbek (Latin script)' : 'English'}:
Goal: ${title}
Description: ${description || 'N/A'}
Deadline: ${deadline || 'N/A'}
Generate 3 milestones (monthly/weekly focus) and 5 concrete daily starter tasks.`,
      system_instruction: 'You are a pragmatic personal strategy planner. Output clean structured JSON.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            rationale: { type: 'string' },
            milestones: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  horizon: { type: 'string' },
                },
                required: ['title', 'horizon'],
              },
            },
            dailyTasks: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  estimatedMinutes: { type: 'number' },
                  priority: { type: 'string' },
                },
                required: ['title', 'estimatedMinutes', 'priority'],
              },
            },
          },
          required: ['rationale', 'milestones', 'dailyTasks'],
        },
      },
    });

    const parsed = safeJsonParse(interaction.output_text, null);
    if (!parsed) {
      res.status(502).json({ error: 'Could not parse goal breakdown.' });
      return;
    }
    res.json(parsed);
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 4. SAT Incorrect Answer 5-Point Analysis
app.post('/api/ai/sat/analyze', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const promptText = clampStr(req.body?.prompt, 2000);
    const skill = clampStr(req.body?.skill, 80);
    const userChoice = clampStr(req.body?.userChoice, 500);
    const correctChoice = clampStr(req.body?.correctChoice, 500);
    const lang = getLang(req.body?.language);

    if (!promptText || !correctChoice) {
      res.status(400).json({ error: 'Question prompt and correctChoice are required.' });
      return;
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Analyze this Digital SAT mistake in ${lang === 'uz' ? 'clear Uzbek (Latin script) keeping English quotes accurate' : 'clear English'}:
Skill: ${skill}
Question: ${promptText}
Student answered: ${userChoice}
Correct answer: ${correctChoice}`,
      system_instruction: 'You are an expert Digital SAT tutor. Clearly explain all 5 required diagnostic points.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            whyWrong: { type: 'string' },
            whyRight: { type: 'string' },
            concept: { type: 'string' },
            howToRecognize: { type: 'string' },
            howToAvoid: { type: 'string' },
          },
          required: ['whyWrong', 'whyRight', 'concept', 'howToRecognize', 'howToAvoid'],
        },
      },
    });

    const parsed = safeJsonParse(interaction.output_text, null);
    if (!parsed) {
      res.status(502).json({ error: 'Could not parse SAT analysis.' });
      return;
    }
    res.json(parsed);
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 5. SAT Diagnostic Schedule Recommendation
app.post('/api/ai/sat/diagnostic', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const rwEstimate = Number(req.body?.rwEstimate) || 480;
    const mathEstimate = Number(req.body?.mathEstimate) || 480;
    const weakSkills = Array.isArray(req.body?.weakSkills)
      ? req.body.weakSkills.map((s: any) => clampStr(s, 80)).filter(Boolean).join(', ')
      : '';
    const lang = getLang(req.body?.language);

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `A student completed a short Digital SAT practice diagnostic (NOT an official exam score):
Practice RW estimate: ${rwEstimate}/800
Practice Math estimate: ${mathEstimate}/800
Weak skills detected: ${weakSkills || 'General foundation needed'}
Target: 1200+ Digital SAT. English milestone: March 6, 2027.
Respond in ${lang === 'uz' ? 'Uzbek (Latin script)' : 'English'} with:
1. Honest assessment clearly noting this is a practice estimate.
2. Specific adaptive strategy shifting study minutes toward the weaker section.
3. Top 3 weekly priorities.`,
      system_instruction: 'Be encouraging, realistic, and never guarantee a specific official score.',
      store: false,
    });

    res.json({ recommendation: interaction.output_text?.trim() || '' });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 6. English Speaking & Writing Coach
app.post('/api/ai/english/coach', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const message = clampStr(req.body?.message, 2500);
    const mode = clampStr(req.body?.mode, 40) || 'speaking';
    const level = clampStr(req.body?.level, 20) || 'B1';

    if (!message) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Mode: ${mode} | Learner level: ${level}\nLearner text: "${message}"`,
      system_instruction: `You are an English Mastery Coach helping an Uzbek learner reach fluency by March 6, 2027.
Return structured JSON with:
- reply: Natural English conversational response (2-3 sentences)
- followUp: Next speaking/writing prompt
- corrections: array of {original, corrected, explanationUz}
- upgrades: array of {phrase, meaningUz} (2 natural idioms/collocations)
- tipUz: 1 short pronunciation or grammar tip in Uzbek`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            reply: { type: 'string' },
            followUp: { type: 'string' },
            corrections: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  original: { type: 'string' },
                  corrected: { type: 'string' },
                  explanationUz: { type: 'string' },
                },
                required: ['original', 'corrected', 'explanationUz'],
              },
            },
            upgrades: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  phrase: { type: 'string' },
                  meaningUz: { type: 'string' },
                },
                required: ['phrase', 'meaningUz'],
              },
            },
            tipUz: { type: 'string' },
          },
          required: ['reply', 'followUp', 'corrections', 'upgrades', 'tipUz'],
        },
      },
    });

    const parsed = safeJsonParse(interaction.output_text, null);
    if (!parsed) {
      res.status(502).json({ error: 'Could not parse English feedback.' });
      return;
    }
    res.json(parsed);
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 7. AI Daily / Weekly Review
app.post('/api/ai/review', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const kind = req.body?.kind === 'weekly' ? 'weekly' : 'daily';
    const lang = getLang(req.body?.language);
    const stats = clampStr(req.body?.stats, 2000);
    const reflection = clampStr(req.body?.reflection, 2500);

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Generate a supportive, sharp ${kind} FOCUS OS report in ${lang === 'uz' ? 'Uzbek (Latin script)' : 'English'}.
Actual user data:
${stats}

User reflection:
${reflection || 'No manual notes provided.'}

Cover: key wins, unfinished items (no shaming), mood/habit patterns (no medical diagnoses!), SAT/English momentum, and 3 concrete improvements for ${kind === 'weekly' ? 'next week' : 'tomorrow'}.`,
      system_instruction: 'Be honest, structured, encouraging, and grounded strictly in provided data.',
      store: false,
    });

    res.json({ report: interaction.output_text?.trim() || '' });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 8. Grounded Resource Recommender (uses google_search so URLs come from real web results)
app.post('/api/ai/recommend-resources', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const taskTitle = clampStr(req.body?.taskTitle, 200);
    const category = clampStr(req.body?.category, 60) || 'SAT';
    if (!taskTitle) {
      res.status(400).json({ error: 'taskTitle is required.' });
      return;
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Find 3 high-quality, free, real learning resource links for the student task: "${taskTitle}" (Category: ${category}). Prefer Khan Academy, College Board, BBC Learning English, VOA Learning English, Cambridge Dictionary, Merriam-Webster, Desmos, or reputable university sites.`,
      system_instruction: 'Use Google Search grounding. Provide brief descriptions without inventing URLs.',
      tools: [{ type: 'google_search' }],
      store: false,
    });

    const resources: Array<{ title: string; url: string; description: string; verified: boolean }> = [];
    const seen = new Set<string>();
    for (const step of interaction.steps ?? []) {
      if (step.type === 'model_output') {
        for (const block of step.content ?? []) {
          if (block.type === 'text') {
            for (const ann of block.annotations ?? []) {
              if (ann.type === 'url_citation' && ann.url) {
                const safeUrl = sanitizeHttpUrl(ann.url);
                if (safeUrl && !seen.has(safeUrl)) {
                  seen.add(safeUrl);
                  resources.push({
                    title: clampStr(ann.title, 100) || new URL(safeUrl).hostname.replace(/^www\./, ''),
                    url: safeUrl,
                    description: 'Web-grounded learning resource for this task.',
                    verified: true,
                  });
                }
              }
            }
          }
        }
      }
    }

    res.json({
      resources: resources.slice(0, 4),
      note: interaction.output_text?.trim() || '',
    });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 9. Text-to-Speech (gemini-3.8-flash-lite-tts)
app.post('/api/tts', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const text = clampStr(req.body?.text, 1500);
    if (!text) {
      res.status(400).json({ error: 'Text is required.' });
      return;
    }
    const rawVoice = clampStr(req.body?.voice, 30);
    const voice = ALLOWED_VOICES.has(rawVoice) ? rawVoice : 'Zephyr';
    const lang = getLang(req.body?.language);

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Warm, clear, encouraging personal study mentor',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ language: lang === 'uz' ? 'uz-UZ' : 'en-US', voice }],
      },
      store: false,
    });

    const audioData = interaction.output_audio?.data;
    if (!audioData) {
      res.status(502).json({ error: 'No audio returned by TTS model.' });
      return;
    }
    res.json({ audioBase64: audioData, mimeType: 'audio/wav' });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

// 10. Audio Transcription (gemini-3.5-transcribe)
app.post('/api/transcribe', async (req: Request, res: Response) => {
  if (!ensureApiKey(res)) return;
  try {
    const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64 : '';
    const mimeType = clampStr(req.body?.mimeType, 50) || 'audio/webm';
    if (!audioBase64 || audioBase64.length > 10_000_000) {
      res.status(400).json({ error: 'Valid audio payload is required.' });
      return;
    }
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.5-transcribe',
      input: [
        { type: 'audio', data: audioBase64, mime_type: mimeType },
        { type: 'text', text: 'Transcribe accurately in its original language (English or Uzbek). Return only the transcript.' },
      ],
      store: false,
    });
    res.json({ text: interaction.output_text?.trim() || '' });
  } catch (err) {
    const { status, message } = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws/live' });

  wss.on('connection', (clientWs: WebSocket) => {
    let liveSession: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let isClosing = false;

    const sendSafe = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    clientWs.on('message', async (rawData) => {
      let msg: any;
      try {
        msg = JSON.parse(rawData.toString());
      } catch {
        return;
      }

      if (msg?.type === 'start') {
        if (!GEMINI_API_KEY) {
          sendSafe({ type: 'error', error: 'GEMINI_API_KEY is not configured. Using browser fallback.' });
          return;
        }
        try {
          const lang = getLang(msg.language);
          const voice = ALLOWED_VOICES.has(msg.voice) ? msg.voice : 'Zephyr';
          const userContext = clampStr(msg.userContext, 2500);
          if (liveSession) {
            try { liveSession.close(); } catch { /* ignore */ }
            liveSession = null;
          }
          liveSession = await liveAi.live.connect({
            model: 'gemini-4-live',
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              systemInstruction:
                buildFocusMentorInstruction(lang, userContext) +
                '\nKeep spoken answers warm, crisp, and concise (2-4 sentences).',
            },
            callbacks: {
              onmessage: (liveMsg: LiveServerMessage) => {
                const content = liveMsg.serverContent;
                if (content?.inputTranscription?.text) sendSafe({ type: 'inputTranscript', text: content.inputTranscription.text });
                if (content?.outputTranscription?.text) sendSafe({ type: 'outputTranscript', text: content.outputTranscription.text });
                for (const part of content?.modelTurn?.parts ?? []) {
                  if (part.inlineData?.data) sendSafe({ type: 'audio', data: part.inlineData.data });
                }
                if (content?.interrupted) sendSafe({ type: 'interrupted' });
                if (content?.turnComplete) sendSafe({ type: 'turnComplete' });
              },
              onerror: (err: any) => sendSafe({ type: 'error', error: err?.message || 'Live voice session error.' }),
              onclose: () => { if (!isClosing) sendSafe({ type: 'closed' }); },
            },
          });
          sendSafe({ type: 'ready' });
        } catch (err) {
          const { message } = formatApiError(err);
          sendSafe({ type: 'error', error: message });
        }
        return;
      }

      if (msg?.type === 'audio' && typeof msg.data === 'string' && liveSession) {
        try { liveSession.sendRealtimeInput({ audio: { data: msg.data, mimeType: 'audio/pcm;rate=16000' } }); } catch { /* ignore */ }
        return;
      }
      if (msg?.type === 'text' && typeof msg.text === 'string' && liveSession) {
        try { liveSession.sendRealtimeInput({ text: clampStr(msg.text, 2000) }); } catch { /* ignore */ }
        return;
      }
      if (msg?.type === 'stop' && liveSession) {
        try { liveSession.close(); } catch { /* ignore */ }
        liveSession = null;
      }
    });

    clientWs.on('close', () => {
      isClosing = true;
      if (liveSession) {
        try { liveSession.close(); } catch { /* ignore */ }
        liveSession = null;
      }
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    }
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`FOCUS OS server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
