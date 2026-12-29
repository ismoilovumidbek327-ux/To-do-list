import { Language } from '../types/focus';

async function postJson<T>(url: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export function askFocusMentor(params: {
  message: string;
  language: Language;
  context: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}) {
  return postJson<{ reply: string }>('/api/ai/mentor', params);
}

export function generateDailyPlan(params: {
  language: Language;
  availableHours: number;
  weakAreas: string;
  unfinishedTasks: string;
  goals: string;
  startTime: string;
}) {
  return postJson<{
    summary: string;
    overloadWarning: string;
    procrastinationTip: string;
    tasks: Array<{
      title: string;
      description: string;
      whyNow: string;
      category: string;
      priority: string;
      startTime: string;
      estimatedMinutes: number;
      resourceTitle?: string;
      resourceUrl?: string;
    }>;
  }>('/api/ai/plan-day', params);
}

export function breakdownGoalWithAI(params: {
  title: string;
  description: string;
  horizon: string;
  deadline: string;
  language: Language;
}) {
  return postJson<{
    rationale: string;
    milestones: Array<{ title: string; horizon: string }>;
    dailyTasks: Array<{ title: string; estimatedMinutes: number; priority: string }>;
  }>('/api/ai/breakdown-goal', params);
}

export function analyzeSATMistakeAI(params: {
  prompt: string;
  skill: string;
  userChoice: string;
  correctChoice: string;
  language: Language;
}) {
  return postJson<{
    whyWrong: string;
    whyRight: string;
    concept: string;
    howToRecognize: string;
    howToAvoid: string;
  }>('/api/ai/sat/analyze', params);
}

export function getSATDiagnosticAdviceAI(params: {
  rwEstimate: number;
  mathEstimate: number;
  weakSkills: string[];
  language: Language;
}) {
  return postJson<{ recommendation: string }>('/api/ai/sat/diagnostic', params);
}

export function coachEnglishAI(params: {
  message: string;
  mode: string;
  level: string;
}) {
  return postJson<{
    reply: string;
    followUp: string;
    corrections: Array<{ original: string; corrected: string; explanationUz: string }>;
    upgrades: Array<{ phrase: string; meaningUz: string }>;
    tipUz: string;
  }>('/api/ai/english/coach', params);
}

export function generateReviewReportAI(params: {
  kind: 'daily' | 'weekly';
  language: Language;
  stats: string;
  reflection: string;
}) {
  return postJson<{ report: string }>('/api/ai/review', params);
}

export function recommendTaskResourcesAI(params: {
  taskTitle: string;
  category: string;
}) {
  return postJson<{
    resources: Array<{ title: string; url: string; description: string; verified: boolean }>;
    note: string;
  }>('/api/ai/recommend-resources', params);
}

export function synthesizeSpeech(params: {
  text: string;
  voice: string;
  language: Language;
}) {
  return postJson<{ audioBase64: string; mimeType: string }>('/api/tts', params);
}

export function transcribeAudio(params: {
  audioBase64: string;
  mimeType: string;
}) {
  return postJson<{ text: string }>('/api/transcribe', params);
}
