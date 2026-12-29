import React, { useRef, useState } from 'react';
import { Mic, Send, Square, Volume2 } from 'lucide-react';
import { CefrLevel, Language, VoiceName } from '../types';
import { ENGLISH_CHALLENGES, ENGLISH_TOPICS } from '../data/academies';
import { t } from '../lib/i18n';
import {
  assessEnglishLevel,
  EnglishAssessmentResult,
  EnglishPracticeResult,
  practiceEnglish,
  synthesizeSpeech,
  transcribeAudio,
} from '../lib/api';

interface EnglishPageProps {
  lang: Language;
  level: CefrLevel;
  voice: VoiceName;
  onUpdateLevel: (level: CefrLevel) => void;
  onActivityCompleted: () => void;
}

interface TurnItem {
  user: string;
  ai: EnglishPracticeResult;
}

export const EnglishPage: React.FC<EnglishPageProps> = ({
  lang,
  level,
  voice,
  onUpdateLevel,
  onActivityCompleted,
}) => {
  const copy = t(lang).english;
  const [tab, setTab] = useState<'practice' | 'assess' | 'challenges'>('practice');
  const [topic, setTopic] = useState(ENGLISH_TOPICS[0]);
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<TurnItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [sample, setSample] = useState('');
  const [assessment, setAssessment] = useState<EnglishAssessmentResult | null>(null);
  const [assessLoading, setAssessLoading] = useState(false);

  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const handlePractice = async (textOverride?: string) => {
    const msg = (textOverride ?? input).trim();
    if (!msg || loading) return;
    setErrorMsg('');
    setInput('');
    setLoading(true);
    try {
      const history = turns.slice(-4).flatMap((turn) => [
        { role: 'user' as const, content: turn.user },
        { role: 'assistant' as const, content: turn.ai.reply },
      ]);
      const result = await practiceEnglish({ message: msg, topic, level, history });
      setTurns((prev) => [{ user: msg, ai: result }, ...prev]);
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Practice request failed.');
    } finally {
      setLoading(false);
    }
  };

  const toggleRecording = async () => {
    setErrorMsg('');
    if (recording && mediaRef.current) {
      mediaRef.current.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      mediaRef.current = rec;
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const dataUrl = typeof reader.result === 'string' ? reader.result : '';
          const base64 = dataUrl.split(',')[1] || '';
          if (!base64) return;
          setTranscribing(true);
          try {
            const { text } = await transcribeAudio({
              audioBase64: base64,
              mimeType: blob.type || 'audio/webm',
            });
            if (text) {
              await handlePractice(text);
            }
          } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Audio transcription failed.');
          } finally {
            setTranscribing(false);
          }
        };
        reader.readAsDataURL(blob);
      };
      rec.start();
      setRecording(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Microphone access denied.');
    }
  };

  const speakEnglish = async (text: string) => {
    try {
      const { audioBase64, mimeType } = await synthesizeSpeech({ text, voice, language: 'en' });
      const audio = new Audio(`data:${mimeType};base64,${audioBase64}`);
      await audio.play();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not play voice.');
    }
  };

  const handleAssess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sample.trim() || assessLoading) return;
    setErrorMsg('');
    setAssessLoading(true);
    try {
      const res = await assessEnglishLevel(sample);
      setAssessment(res);
      if (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(res.cefrLevel)) {
        onUpdateLevel(res.cefrLevel as CefrLevel);
      }
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Assessment failed.');
    } finally {
      setAssessLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
          <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
        </div>
        <div className="text-xs text-[#D4AF37]">
          {copy.levelLabel}: <span className="font-mono font-semibold text-white">{level}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['practice', 'assess', 'challenges'] as const).map((key) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              tab === key
                ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {copy.tabs[key]}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {errorMsg}
        </div>
      )}

      {tab === 'practice' && (
        <div className="space-y-5">
          {/* Topic Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {ENGLISH_TOPICS.map((tp) => (
              <button
                key={tp}
                onClick={() => setTopic(tp)}
                className={`px-3 py-1.5 text-xs rounded-lg cursor-pointer transition-colors ${
                  topic === tp
                    ? 'bg-blue-500/25 text-blue-200 border border-blue-400/50'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                }`}
              >
                {tp}
              </button>
            ))}
          </div>

          {/* Input + Mic Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handlePractice();
            }}
            className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              className="flex-1 bg-[#070A12] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={toggleRecording}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border cursor-pointer whitespace-nowrap ${
                  recording
                    ? 'bg-red-500/25 border-red-400/60 text-red-100'
                    : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
                }`}
              >
                {recording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {recording ? copy.stopRecord : copy.record}
              </button>
              <button
                type="submit"
                disabled={loading || transcribing || !input.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>

          {(transcribing || loading) && (
            <p className="text-xs text-slate-400">
              {transcribing ? copy.transcribing : 'Analyzing your English & preparing feedback…'}
            </p>
          )}

          {/* Feedback Stream */}
          <div className="space-y-5">
            {turns.length === 0 && (
              <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
                {lang === 'uz'
                  ? 'Mavzuni tanlang va ingliz tilida yozing yoki Speak tugmasini bosib gapiring. Xatolaringiz o‘zbek tilida tushuntiriladi.'
                  : 'Pick a topic and type or press Speak in English. Every mistake is explained clearly in Uzbek alongside natural expressions.'}
              </div>
            )}

            {turns.map((turn, idx) => (
              <div key={idx} className="glass-panel rounded-2xl p-6 space-y-5">
                <div className="text-xs text-slate-400">
                  You said: <span className="text-slate-100 font-medium">“{turn.user}”</span>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-white leading-relaxed">{turn.ai.reply}</p>
                  <p className="text-sm text-[#D4AF37] font-medium">{turn.ai.followUpQuestion}</p>
                  <button
                    onClick={() => speakEnglish(`${turn.ai.reply} ${turn.ai.followUpQuestion}`)}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#D4AF37] cursor-pointer pt-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Listen
                  </button>
                </div>

                {turn.ai.corrections?.length > 0 && (
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <p className="text-xs text-amber-300">{copy.corrections}</p>
                    {turn.ai.corrections.map((c, ci) => (
                      <div key={ci} className="bg-white/4 rounded-lg p-3 space-y-1 text-xs">
                        <p>
                          <span className="text-red-300 line-through">{c.original}</span>
                          {' → '}
                          <span className="text-emerald-300 font-medium">{c.corrected}</span>
                        </p>
                        <p className="text-slate-300">{c.explanationUz}</p>
                      </div>
                    ))}
                  </div>
                )}

                {turn.ai.naturalExpressions?.length > 0 && (
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <p className="text-xs text-blue-300">{copy.natural}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {turn.ai.naturalExpressions.map((ex, ei) => (
                        <div key={ei} className="bg-white/4 rounded-lg px-3 py-2 text-xs">
                          <span className="text-white font-medium">{ex.phrase}</span>
                          <span className="text-slate-400"> — {ex.meaningUz}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {turn.ai.pronunciationTips && (
                  <p className="text-xs text-slate-300 pt-2">
                    <span className="text-[#D4AF37]">{copy.pronunciation}: </span>
                    {turn.ai.pronunciationTips}
                  </p>
                )}

                {turn.ai.fluencyFeedbackUz && (
                  <p className="text-xs text-emerald-300">{turn.ai.fluencyFeedbackUz}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'assess' && (
        <div className="space-y-6">
          <form onSubmit={handleAssess} className="glass-panel rounded-2xl p-6 space-y-4">
            <textarea
              value={sample}
              onChange={(e) => setSample(e.target.value)}
              rows={5}
              required
              placeholder={copy.assessPlaceholder}
              className="w-full bg-[#070A12] border border-white/15 rounded-lg p-4 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={assessLoading || !sample.trim()}
              className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
            >
              {assessLoading ? 'Assessing…' : copy.assessBtn}
            </button>
          </form>

          {assessment && (
            <div className="glass-panel rounded-2xl p-6 space-y-4 border border-[#D4AF37]/30">
              <div className="flex items-baseline gap-3">
                <span className="text-xs text-slate-400">Estimated CEFR Level</span>
                <span className="font-display text-3xl text-[#D4AF37] font-semibold">
                  {assessment.cefrLevel}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-emerald-400 mb-1">Kuchli tomonlar</p>
                  <p className="text-slate-200 leading-relaxed">{assessment.strengthsUz}</p>
                </div>
                <div>
                  <p className="text-xs text-amber-400 mb-1">Rivojlantirish kerak</p>
                  <p className="text-slate-200 leading-relaxed">{assessment.weaknessesUz}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-blue-300 mb-1">Tavsiya etilgan yo‘nalish</p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {assessment.recommendedFocusUz}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="text-xs text-[#D4AF37] mb-1">Today’s Practice Prompt</p>
                <p className="text-sm text-white">{assessment.dailyPracticeTaskEn}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'challenges' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ENGLISH_CHALLENGES.map((ch) => (
            <div key={ch.title} className="glass-panel rounded-2xl p-6 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-display text-lg text-[#D4AF37]">{ch.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed">{ch.promptEn}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{ch.tipUz}</p>
              </div>
              <button
                onClick={() => {
                  setTab('practice');
                  setInput('');
                }}
                className="self-start px-4 py-2 text-xs font-semibold bg-white/10 text-white rounded-lg hover:bg-[#D4AF37] hover:text-[#070A12] transition-colors cursor-pointer"
              >
                Practice This Prompt
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
