import React, { useState } from 'react';
import { RefreshCw, Volume2 } from 'lucide-react';
import { Language, VoiceName } from '../types';
import { t } from '../lib/i18n';
import { fetchMotivationStory, HistoricalStoryResult, synthesizeSpeech } from '../lib/api';

const FOCUS_OPTIONS: Array<{ en: string; uz: string }> = [
  { en: 'discipline and persistence', uz: 'intizom va qat’iyat' },
  { en: 'overcoming failure', uz: 'muvaffaqiyatsizlikni yengish' },
  { en: 'courage under pressure', uz: 'bosim ostida jasorat' },
  { en: 'lifelong learning', uz: 'umrbod o‘rganish' },
];

interface MotivationPageProps {
  lang: Language;
  voice: VoiceName;
  onActivityCompleted: () => void;
}

export const MotivationPage: React.FC<MotivationPageProps> = ({
  lang,
  voice,
  onActivityCompleted,
}) => {
  const copy = t(lang).motivation;
  const [focus, setFocus] = useState(FOCUS_OPTIONS[0].en);
  const [story, setStory] = useState<HistoricalStoryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadStory = async (selectedFocus?: string) => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetchMotivationStory({
        focus: selectedFocus ?? focus,
        language: lang,
      });
      setStory(res);
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not load story.');
    } finally {
      setLoading(false);
    }
  };

  const listen = async () => {
    if (!story || speaking) return;
    setErrorMsg('');
    setSpeaking(true);
    try {
      const fullText = `${story.title}. ${story.story} ${story.lesson}`;
      const { audioBase64, mimeType } = await synthesizeSpeech({
        text: fullText.slice(0, 1900),
        voice,
        language: lang,
      });
      const audio = new Audio(`data:${mimeType};base64,${audioBase64}`);
      audio.onended = () => setSpeaking(false);
      audio.onerror = () => setSpeaking(false);
      await audio.play();
    } catch (err) {
      setSpeaking(false);
      setErrorMsg(err instanceof Error ? err.message : 'Voice playback failed.');
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {FOCUS_OPTIONS.map((opt) => (
          <button
            key={opt.en}
            onClick={() => {
              setFocus(opt.en);
              loadStory(opt.en);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              focus === opt.en
                ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {opt[lang]}
          </button>
        ))}

        <button
          onClick={() => loadStory()}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white/10 text-white rounded-lg border border-white/15 hover:bg-white/15 disabled:opacity-50 cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? copy.generating : copy.generateStory}
        </button>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {errorMsg}
        </div>
      )}

      {!story && !loading && (
        <div className="glass-panel rounded-2xl p-10 text-center space-y-4">
          <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            {lang === 'uz'
              ? 'Yuqoridagi mavzuni tanlang yoki tugmani bosib, haqiqiy tarixiy voqea asosidagi ilhomlantiruvchi hikoyani yuklang.'
              : 'Select a theme above or click Load New Historical Story to retrieve a documented real-world story of discipline and resilience.'}
          </p>
          <button
            onClick={() => loadStory()}
            className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer"
          >
            {copy.generateStory}
          </button>
        </div>
      )}

      {story && (
        <article className="glass-panel rounded-2xl p-6 md:p-10 space-y-6 border border-[#D4AF37]/25">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#D4AF37]">
                {story.figure} <span aria-hidden="true">·</span> {story.era}
              </p>
              <h2 className="font-display text-2xl md:text-3xl text-white font-semibold">
                {story.title}
              </h2>
            </div>
            <button
              onClick={listen}
              disabled={speaking}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white/10 text-white rounded-lg border border-white/15 hover:bg-white/15 disabled:opacity-50 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-[#D4AF37]" />
              {speaking ? (lang === 'uz' ? 'O‘qilmoqda…' : 'Playing…') : copy.listenVoice}
            </button>
          </div>

          <p className="text-base text-slate-200 leading-relaxed whitespace-pre-wrap">
            {story.story}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-white/10">
            <div className="space-y-1.5">
              <p className="text-xs text-[#D4AF37]">
                {lang === 'uz' ? 'Asosiy saboq' : 'Core Lesson'}
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">{story.lesson}</p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs text-emerald-400">{copy.challengeLabel}</p>
              <p className="text-sm text-white font-medium leading-relaxed">
                {story.challengeToday}
              </p>
            </div>
          </div>
        </article>
      )}
    </div>
  );
};
