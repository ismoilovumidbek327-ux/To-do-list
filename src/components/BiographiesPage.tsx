import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, MessageSquare, Search, Send, Compass } from 'lucide-react';
import { BiographyPerson, Language } from '../types';
import { BIOGRAPHIES, BIOGRAPHY_CATEGORIES } from '../data/biographies';
import { t } from '../lib/i18n';
import { analyzeBiography, dialogueWithIdeas } from '../lib/api';

interface BiographiesPageProps {
  lang: Language;
  userGoalsSummary: string;
  selectedPerson: BiographyPerson | null;
  onSelectPerson: (person: BiographyPerson | null) => void;
  onActivityCompleted: () => void;
}

export const BiographiesPage: React.FC<BiographiesPageProps> = ({
  lang,
  userGoalsSummary,
  selectedPerson,
  onSelectPerson,
  onActivityCompleted,
}) => {
  const copy = t(lang).biographies;
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // AI states on detail view
  const [analysisText, setAnalysisText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisErr, setAnalysisErr] = useState('');

  const [dialogueMessages, setDialogueMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [dialogueInput, setDialogueInput] = useState('');
  const [dialogueLoading, setDialogueLoading] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BIOGRAPHIES.filter((p) => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.origin.en.toLowerCase().includes(q) ||
        p.origin.uz.toLowerCase().includes(q) ||
        p.tagline.en.toLowerCase().includes(q) ||
        p.tagline.uz.toLowerCase().includes(q)
      );
    });
  }, [search, activeCategory]);

  const handleOpen = (person: BiographyPerson) => {
    onSelectPerson(person);
    setAnalysisText('');
    setAnalysisErr('');
    setDialogueMessages([]);
    setShowDialogue(false);
    setDialogueInput('');
  };

  const handleAnalyze = async (person: BiographyPerson) => {
    setAnalyzing(true);
    setAnalysisErr('');
    try {
      const summary = `${person.tagline.en}\nDifficulties: ${person.difficulties.en}\nKey strategies: ${person.strategies.map((s) => s.en).join(' ')}\nMistakes: ${person.mistakesAndLessons.en}`;
      const { analysis } = await analyzeBiography({
        personName: person.name,
        category: person.category,
        biographySummary: summary,
        userGoals: userGoalsSummary,
        language: lang,
      });
      setAnalysisText(analysis);
      onActivityCompleted();
    } catch (err) {
      setAnalysisErr(err instanceof Error ? err.message : 'Analysis failed.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDialogueSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPerson || !dialogueInput.trim() || dialogueLoading) return;
    const question = dialogueInput.trim();
    setDialogueInput('');
    const nextHist = [...dialogueMessages, { role: 'user' as const, content: question }];
    setDialogueMessages(nextHist);
    setDialogueLoading(true);
    try {
      const philosophy = `${selectedPerson.philosophy.en} Strategies: ${selectedPerson.strategies.map((s) => s.en).join(' ')} Principles: ${selectedPerson.leadershipPrinciples.map((l) => l.en).join(' ')}`;
      const { reply } = await dialogueWithIdeas({
        personName: selectedPerson.name,
        philosophy,
        question,
        language: lang,
        history: dialogueMessages.slice(-6),
      });
      setDialogueMessages([...nextHist, { role: 'assistant', content: reply }]);
      onActivityCompleted();
    } catch (err) {
      setDialogueMessages([
        ...nextHist,
        {
          role: 'assistant',
          content: err instanceof Error ? err.message : 'Could not complete simulation.',
        },
      ]);
    } finally {
      setDialogueLoading(false);
    }
  };

  if (selectedPerson) {
    const p = selectedPerson;
    return (
      <div className="space-y-8 pb-12">
        <button
          onClick={() => onSelectPerson(null)}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'uz' ? 'Kutubxonaga qaytish' : 'Back to Archive'}
        </button>

        {/* Portrait & Header */}
        <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-64 shrink-0 aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-[#0D1220] relative">
            {p.portraitUrl ? (
              <img
                src={p.portraitUrl}
                alt={p.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative"
                style={{
                  background: `radial-gradient(circle at 30% 20%, ${p.accentHex}2E, #0A0E1A 70%)`,
                }}
              >
                <span className="font-display text-6xl font-semibold text-white/90 tracking-wider">
                  {p.initials}
                </span>
                <span className="text-xs text-slate-400 mt-3 tabular-nums">{p.dates}</span>
                <span className="text-xs text-slate-500 mt-1">{p.era}</span>
              </div>
            )}
          </div>

          <div className="flex-1 space-y-4">
            <div className="text-xs text-[#D4AF37]">
              {lang === 'uz' ? p.categoryUz : p.category} <span aria-hidden="true">·</span> {p.era}
            </div>
            <h1 className="font-display text-3xl md:text-4xl text-white font-semibold">{p.name}</h1>
            <p className="text-sm text-slate-400 tabular-nums">
              {p.dates} <span aria-hidden="true">·</span> {p.origin[lang]}
            </p>
            <p className="text-base text-slate-200 leading-relaxed max-w-2xl">{p.tagline[lang]}</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => handleAnalyze(p)}
                disabled={analyzing}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                {analyzing ? copy.analyzing : copy.whatCanILearn}
              </button>
              <button
                onClick={() => setShowDialogue((v) => !v)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white text-sm font-medium rounded-lg border border-white/15 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                {copy.talkWithIdeas}
              </button>
            </div>
          </div>
        </div>

        {/* AI Analysis Result */}
        {(analysisText || analysisErr) && (
          <div className="glass-panel rounded-2xl p-6 border border-[#D4AF37]/30 space-y-3">
            <h2 className="font-display text-lg text-[#D4AF37]">{copy.whatCanILearn}</h2>
            {analysisErr ? (
              <p className="text-xs text-amber-300">{analysisErr}</p>
            ) : (
              <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {analysisText}
              </div>
            )}
          </div>
        )}

        {/* Educational Idea Simulation Panel */}
        {showDialogue && (
          <div className="glass-panel rounded-2xl p-6 border border-blue-400/30 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg text-white">
                {copy.talkWithIdeas}: {p.name}
              </h2>
              <p className="text-xs text-amber-300/90 leading-relaxed">{copy.disclosure}</p>
            </div>
            <div className="max-h-80 overflow-y-auto space-y-3 pr-1">
              {dialogueMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#D4AF37]/15 text-slate-100 ml-8 border border-[#D4AF37]/25'
                      : 'bg-white/6 text-slate-200 mr-8 border border-white/10'
                  }`}
                >
                  {msg.content}
                </div>
              ))}
              {dialogueLoading && (
                <p className="text-xs text-slate-400">
                  {lang === 'uz' ? 'Javob tayyorlanmoqda…' : 'Synthesizing documented perspective…'}
                </p>
              )}
            </div>
            <form onSubmit={handleDialogueSend} className="flex gap-2">
              <input
                type="text"
                value={dialogueInput}
                onChange={(e) => setDialogueInput(e.target.value)}
                placeholder={copy.askPlaceholder}
                className="flex-1 bg-[#070A12] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                disabled={dialogueLoading || !dialogueInput.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Structured 17-point Biography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SectionCard title={copy.sections.background} body={p.childhood[lang]} />
          <SectionCard title={copy.sections.education} body={p.education[lang]} />
          <SectionCard title={copy.sections.difficulties} body={p.difficulties[lang]} />
          <SectionCard title={copy.sections.career} body={p.careerBeginnings[lang]} />
          <ListCard title={copy.sections.achievements} items={p.achievements.map((x) => x[lang])} />
          <ListCard title={copy.sections.decisions} items={p.keyDecisions.map((x) => x[lang])} />
          <ListCard title={copy.sections.strategies} items={p.strategies.map((x) => x[lang])} />
          <SectionCard title={copy.sections.habits} body={p.habits[lang]} />
          <ListCard
            title={copy.sections.leadership}
            items={p.leadershipPrinciples.map((x) => x[lang])}
          />
          <SectionCard title={copy.sections.mistakes} body={p.mistakesAndLessons[lang]} />
          <SectionCard title={copy.sections.philosophy} body={p.philosophy[lang]} />
          <SectionCard title={copy.sections.advice} body={p.practicalAdvice[lang]} highlight />
        </div>

        {/* Attributed Quotes */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg text-[#D4AF37]">{copy.sections.quotes}</h2>
          <div className="space-y-4">
            {p.quotes.map((q, idx) => (
              <div key={idx} className="space-y-1.5">
                <p className="font-display text-lg text-white">“{q.text[lang]}”</p>
                <p className="text-xs text-slate-400">{q.source}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline & Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg text-white">{copy.sections.timeline}</h2>
            <div className="divide-y divide-white/10">
              {p.timeline.map((item, idx) => (
                <div key={idx} className="py-3 flex gap-4">
                  <span className="font-mono tabular-nums text-xs text-[#D4AF37] w-24 shrink-0">
                    {item.year}
                  </span>
                  <span className="text-sm text-slate-200">{item.event[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#D4AF37]" />
              <h2 className="font-display text-lg text-white">{copy.sections.resources}</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {p.recommendedResources.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
          <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
        </div>
        <p className="text-xs font-mono tabular-nums text-slate-400">
          {filtered.length} / {BIOGRAPHIES.length} {lang === 'uz' ? 'shaxs' : 'figures'}
        </p>
      </div>

      {/* Search + Category Filter */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="w-full bg-[#0D1220] border border-white/15 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {BIOGRAPHY_CATEGORIES.map((cat) => (
            <button
              key={cat.en}
              onClick={() => setActiveCategory(cat.en)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat.en
                  ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
              }`}
            >
              {lang === 'uz' ? cat.uz : cat.en}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((person) => (
          <button
            key={person.id}
            onClick={() => handleOpen(person)}
            className="group text-left rounded-2xl overflow-hidden glass-panel hover:border-[#D4AF37]/45 transition-colors cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D1220]">
              {person.portraitUrl ? (
                <img
                  src={person.portraitUrl}
                  alt={person.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center p-6 text-center transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{
                    background: `radial-gradient(circle at 25% 20%, ${person.accentHex}30, #0A0E1A 72%)`,
                  }}
                >
                  <span className="font-display text-5xl font-semibold text-white/90 tracking-wider">
                    {person.initials}
                  </span>
                  <span className="text-xs text-slate-400 mt-3">{person.era}</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/35 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 space-y-1">
                <p className="text-xs text-[#D4AF37]">
                  {lang === 'uz' ? person.categoryUz : person.category}
                </p>
                <h2 className="font-display text-lg text-white font-semibold leading-snug">
                  {person.name}
                </h2>
                <p className="text-xs text-slate-300 tabular-nums">{person.dates}</p>
              </div>
            </div>
            <div className="p-4 flex-1">
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                {person.tagline[lang]}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const SectionCard: React.FC<{ title: string; body: string; highlight?: boolean }> = ({
  title,
  body,
  highlight,
}) => (
  <div
    className={`glass-panel rounded-2xl p-6 space-y-2.5 ${
      highlight ? 'border border-[#D4AF37]/30' : ''
    }`}
  >
    <h3 className="font-display text-base text-[#D4AF37]">{title}</h3>
    <p className="text-sm text-slate-200 leading-relaxed">{body}</p>
  </div>
);

const ListCard: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="glass-panel rounded-2xl p-6 space-y-3">
    <h3 className="font-display text-base text-[#D4AF37]">{title}</h3>
    <ul className="space-y-2 text-sm text-slate-200 leading-relaxed">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="text-[#D4AF37] font-mono text-xs mt-1">0{i + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);
