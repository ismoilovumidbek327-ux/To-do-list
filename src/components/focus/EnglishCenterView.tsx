import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Gamepad2,
  MessageSquare,
  Send,
  Volume2,
} from 'lucide-react';
import {
  FocusState,
  VocabReviewState,
  VocabWord,
} from '../../types/focus';
import { VOCAB_DECK } from '../../data/vocabBank';
import { VocabGame2D } from '../VocabGame2D';
import { coachEnglishAI, synthesizeSpeech } from '../../lib/focusApi';
import { addDays } from '../../lib/focusStore';
import { daysUntil, todayInTashkent, tr } from '../../lib/focusI18n';

interface EnglishCenterViewProps {
  state: FocusState;
  onRateVocab: (wordId: string, rating: 'again' | 'hard' | 'good' | 'easy', next: VocabReviewState) => void;
  onGameComplete: (summary: { score: number; xpEarned: number; practicedWordIds: string[] }) => void;
  onUpdateEnglishLevel: (level: FocusState['profile']['englishLevel']) => void;
}

export const EnglishCenterView: React.FC<EnglishCenterViewProps> = ({
  state,
  onRateVocab,
  onGameComplete,
  onUpdateEnglishLevel,
}) => {
  const lang = state.profile.language;
  const today = todayInTashkent();
  const daysLeft = daysUntil(state.profile.englishMilestoneDate);

  const [tab, setTab] = useState<'vocab' | 'game' | 'coach'>('vocab');
  const [wordIdx, setWordIdx] = useState(0);
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);

  // Coach state
  const [coachMode, setCoachMode] = useState<'speaking' | 'writing'>('speaking');
  const [coachInput, setCoachInput] = useState('');
  const [coachBusy, setCoachBusy] = useState(false);
  const [coachThread, setCoachThread] = useState<
    Array<{
      role: 'user' | 'assistant';
      text: string;
      followUp?: string;
      corrections?: Array<{ original: string; corrected: string; explanationUz: string }>;
      upgrades?: Array<{ phrase: string; meaningUz: string }>;
      tipUz?: string;
    }>
  >([]);

  const currentWord: VocabWord = VOCAB_DECK[wordIdx % VOCAB_DECK.length];
  const dueCount = useMemo(
    () =>
      VOCAB_DECK.filter((w) => {
        const prog = state.vocabProgress[w.id];
        return !prog || prog.nextReviewDate <= today;
      }).length,
    [state.vocabProgress, today]
  );
  const masteredCount = useMemo(
    () => Object.values(state.vocabProgress).filter((v) => v.mastered).length,
    [state.vocabProgress]
  );

  const playPronunciation = async (text: string) => {
    setSpeakingWord(text);
    try {
      const res = await synthesizeSpeech({ text, voice: state.profile.preferredVoice, language: 'en' });
      if (res.audioBase64) {
        const audio = new Audio(`data:${res.mimeType};base64,${res.audioBase64}`);
        await audio.play();
        setSpeakingWord(null);
        return;
      }
    } catch {
      // Fallback to browser SpeechSynthesis
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.92;
      utter.onend = () => setSpeakingWord(null);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeakingWord(null);
    }
  };

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    const prev = state.vocabProgress[currentWord.id];
    let intervalDays = prev?.intervalDays || 1;
    let ease = prev?.ease || 2.5;
    let reps = prev?.reps || 0;

    if (rating === 'again') {
      intervalDays = 0;
      reps = 0;
      ease = Math.max(1.3, ease - 0.2);
    } else if (rating === 'hard') {
      intervalDays = Math.max(1, Math.round(intervalDays * 1.2));
      reps += 1;
      ease = Math.max(1.3, ease - 0.1);
    } else if (rating === 'good') {
      intervalDays = reps === 0 ? 1 : Math.round(intervalDays * ease);
      reps += 1;
    } else {
      intervalDays = reps === 0 ? 4 : Math.round(intervalDays * ease * 1.3);
      reps += 1;
      ease = Math.min(3.2, ease + 0.15);
    }

    onRateVocab(currentWord.id, rating, {
      wordId: currentWord.id,
      ease,
      intervalDays,
      reps,
      nextReviewDate: addDays(today, Math.max(0, intervalDays)),
      lastResult: rating,
      mastered: reps >= 3 && intervalDays >= 4,
    });
    setWordIdx((i) => (i + 1) % VOCAB_DECK.length);
  };

  const sendCoachMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachInput.trim()) return;
    const msg = coachInput.trim();
    setCoachInput('');
    setCoachThread((prev) => [...prev, { role: 'user', text: msg }]);
    setCoachBusy(true);
    try {
      const res = await coachEnglishAI({
        message: msg,
        mode: coachMode,
        level: state.profile.englishLevel,
      });
      setCoachThread((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: res.reply,
          followUp: res.followUp,
          corrections: res.corrections,
          upgrades: res.upgrades,
          tipUz: res.tipUz,
        },
      ]);
    } catch {
      setCoachThread((prev) => [
        ...prev,
        { role: 'assistant', text: tr(lang, 'Coach is momentarily offline. Please try again.', 'Murabbiy vaqtincha band.') },
      ]);
    } finally {
      setCoachBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{tr(lang, 'English Development Center', 'Ingliz tili rivojlanish markazi')}</h1>
          <p className="text-sm text-slate-400">
            {daysLeft} {tr(lang, 'days to March 6, 2027 milestone', 'kun qoldi (6-mart, 2027 maqsadi)')} · {dueCount} {tr(lang, 'due today', 'bugun takrorlash')} · {masteredCount} {tr(lang, 'mastered', 'o‘zlashtirilgan')}
          </p>
        </div>

        <select
          value={state.profile.englishLevel}
          onChange={(e) => onUpdateEnglishLevel(e.target.value as FocusState['profile']['englishLevel'])}
          className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-1.5 text-xs text-slate-200"
        >
          {(['Unassessed', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lv) => (
            <option key={lv} value={lv}>Level: {lv}</option>
          ))}
        </select>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-2 text-xs">
        <button
          type="button"
          onClick={() => setTab('vocab')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium ${tab === 'vocab' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          <BookOpen className="w-3.5 h-3.5" /> {tr(lang, 'Vocabulary & SM-2', 'Lug‘at va Takrorlash')}
        </button>
        <button
          type="button"
          onClick={() => setTab('game')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium ${tab === 'game' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          <Gamepad2 className="w-3.5 h-3.5" /> {tr(lang, '2D Arcade Game', '2D O‘yin (Lexicon Pulse)')}
        </button>
        <button
          type="button"
          onClick={() => setTab('coach')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium ${tab === 'coach' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> {tr(lang, 'AI Speaking & Writing Coach', 'AI Nutq va Yozish murabbiyi')}
        </button>
      </div>

      {tab === 'vocab' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 os-card p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-[var(--accent)]">
                  Word {wordIdx + 1} / {VOCAB_DECK.length} · Difficulty {currentWord.difficulty}/3
                </div>
                <h2 className="text-3xl font-bold text-white mt-1">{currentWord.word}</h2>
                <div className="text-sm font-mono text-slate-400 mt-0.5">{currentWord.ipa}</div>
              </div>
              <button
                type="button"
                onClick={() => playPronunciation(currentWord.word)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border)] bg-white/5 hover:bg-white/10 text-xs text-white"
              >
                <Volume2 className="w-4 h-4 text-[var(--accent)]" />
                {speakingWord === currentWord.word ? tr(lang, 'Playing…', 'Ijro…') : tr(lang, 'Listen', 'Tinglash')}
              </button>
            </div>

            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm">
              <span className="text-emerald-300 font-semibold">O‘zbekcha: </span>
              <span className="text-white">{currentWord.uzMeaning}</span>
            </div>

            <div className="space-y-2 text-sm text-slate-200 leading-relaxed">
              <div><span className="text-slate-400">Definition: </span>{currentWord.enDefinition}</div>
              <div><span className="text-slate-400">Contextual usage: </span>{currentWord.contextualMeaning}</div>
              <div><span className="text-slate-400">Sentence pattern: </span><span className="font-mono text-indigo-300">{currentWord.sentencePattern}</span></div>
              <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3 text-slate-100">
                <span className="text-[11px] font-mono text-slate-400 block mb-1">SAT Example Sentence</span>
                “{currentWord.satExample}”
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-[var(--border)] bg-slate-950/50 p-3">
                <div className="text-slate-400 mb-1">Collocations & Phrases</div>
                <div className="text-slate-200">{[...currentWord.collocations, ...currentWord.phrases].join(' · ')}</div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-slate-950/50 p-3">
                <div className="text-slate-400 mb-1">Synonyms / Antonyms</div>
                <div className="text-emerald-300">{currentWord.synonyms.join(', ')}</div>
                <div className="text-rose-300 mt-1">{currentWord.antonyms.join(', ')}</div>
              </div>
            </div>

            {/* Spaced Repetition SM-2 buttons */}
            <div className="pt-2 space-y-2">
              <div className="text-xs text-slate-400">{tr(lang, 'How well did you recall this word?', 'So‘zni qanchalik yaxshi esladingiz?')}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button type="button" onClick={() => handleRate('again')} className="py-2 rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-200 text-xs font-medium hover:bg-rose-500/20">
                  Again (today)
                </button>
                <button type="button" onClick={() => handleRate('hard')} className="py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-200 text-xs font-medium hover:bg-amber-500/20">
                  Hard (+1d)
                </button>
                <button type="button" onClick={() => handleRate('good')} className="py-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 text-indigo-200 text-xs font-medium hover:bg-indigo-500/20">
                  Good (+SM2)
                </button>
                <button type="button" onClick={() => handleRate('easy')} className="py-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-200 text-xs font-medium hover:bg-emerald-500/20">
                  Easy (+4d)
                </button>
              </div>
            </div>
          </div>

          {/* Quick Word Selector */}
          <div className="os-card p-4 space-y-2 max-h-[540px] overflow-y-auto">
            <div className="text-xs font-semibold text-slate-300 mb-2">{tr(lang, 'Academic & SAT Deck', 'Akademik va SAT ro‘yxati')}</div>
            {VOCAB_DECK.map((w, i) => {
              const prog = state.vocabProgress[w.id];
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWordIdx(i)}
                  className={`w-full text-left flex items-center justify-between rounded-lg px-3 py-2 text-xs border transition ${
                    i === wordIdx ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] bg-slate-950/40 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="font-medium">{w.word}</span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {prog?.mastered ? 'mastered' : prog ? `rep ${prog.reps}` : 'new'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'game' && (
        <VocabGame2D words={VOCAB_DECK} lang={lang} onRoundComplete={onGameComplete} />
      )}

      {tab === 'coach' && (
        <div className="os-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-white">{tr(lang, 'AI English Coach (Uzbek Explanations)', 'AI Ingliz tili murabbiyi')}</h3>
              <p className="text-xs text-slate-400">
                {tr(
                  lang,
                  'Write or speak a paragraph. Get corrections, upgraded SAT vocabulary, and Uzbek explanations.',
                  'Ingliz tilida gap yoki matn yozing. Xatolar va yaxshiroq iboralar o‘zbekcha tushuntiriladi.'
                )}
              </p>
            </div>
            <div className="flex rounded-lg border border-[var(--border)] overflow-hidden text-xs">
              <button type="button" onClick={() => setCoachMode('speaking')} className={`px-3 py-1.5 ${coachMode === 'speaking' ? 'bg-[var(--accent)] text-white' : 'text-slate-300'}`}>
                Speaking
              </button>
              <button type="button" onClick={() => setCoachMode('writing')} className={`px-3 py-1.5 ${coachMode === 'writing' ? 'bg-[var(--accent)] text-white' : 'text-slate-300'}`}>
                Writing
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {coachThread.length === 0 && (
              <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-4 text-sm text-slate-300">
                {tr(
                  lang,
                  'Try: "I want to prepare to SAT exam very good because my dream is study abroad."',
                  'Masalan: "I want to prepare to SAT exam very good because my dream is study abroad."'
                )}
              </div>
            )}
            {coachThread.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl border p-3.5 text-sm space-y-2 ${
                  m.role === 'user'
                    ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] ml-8 text-white'
                    : 'border-[var(--border)] bg-slate-950/70 mr-6 text-slate-100'
                }`}
              >
                <div>{m.text}</div>
                {m.corrections && m.corrections.length > 0 && (
                  <div className="space-y-1 text-xs border-t border-[var(--border)] pt-2">
                    {m.corrections.map((c, ci) => (
                      <div key={ci}>
                        <span className="text-rose-300 line-through">{c.original}</span> →{' '}
                        <span className="text-emerald-300 font-medium">{c.corrected}</span>
                        <span className="text-slate-400"> ({c.explanationUz})</span>
                      </div>
                    ))}
                  </div>
                )}
                {m.upgrades && m.upgrades.length > 0 && (
                  <div className="text-xs text-indigo-300">
                    Upgrades: {m.upgrades.map((u) => `${u.phrase} (${u.meaningUz})`).join(' · ')}
                  </div>
                )}
                {m.tipUz && <div className="text-xs text-amber-200/90">{m.tipUz}</div>}
                {m.followUp && <div className="text-xs text-slate-300 italic">{m.followUp}</div>}
              </div>
            ))}
          </div>

          <form onSubmit={sendCoachMessage} className="flex gap-2">
            <input
              type="text"
              value={coachInput}
              onChange={(e) => setCoachInput(e.target.value)}
              placeholder={tr(lang, 'Write your English sentence or essay snippet…', 'Inglizcha gapingizni yozing…')}
              className="flex-1 rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={coachBusy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {coachBusy ? '…' : tr(lang, 'Check', 'Tekshirish')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
