import React, { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { Language } from '../types';
import { KNOWLEDGE_CATEGORIES } from '../data/academies';
import { t } from '../lib/i18n';
import { askKnowledge } from '../lib/api';

interface KnowledgePageProps {
  lang: Language;
  onActivityCompleted: () => void;
}

interface AnswerItem {
  category: string;
  question: string;
  answer: string;
  sources: Array<{ url: string; title?: string }>;
}

export const KnowledgePage: React.FC<KnowledgePageProps> = ({ lang, onActivityCompleted }) => {
  const copy = t(lang).knowledge;
  const [category, setCategory] = useState(KNOWLEDGE_CATEGORIES[0]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState<AnswerItem[]>([]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;
    const q = question.trim();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await askKnowledge({ question: q, category, language: lang });
      setHistory((prev) => [{ category, question: q, answer: res.answer, sources: res.sources }, ...prev]);
      setQuestion('');
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not fetch answer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {KNOWLEDGE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <form onSubmit={handleAsk} className="glass-panel rounded-2xl p-4 flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={copy.placeholder}
            className="w-full bg-[#070A12] border border-white/15 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer whitespace-nowrap"
        >
          {loading ? '…' : copy.askBtn}
        </button>
      </form>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {errorMsg}
        </div>
      )}

      <div className="space-y-5">
        {history.length === 0 && (
          <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
            {lang === 'uz'
              ? 'Tarix, fan, texnologiya, psixologiya, falsafa yoki iqtisodiyot bo‘yicha istalgan savol bering — javob tasdiqlangan veb-manbalar bilan beriladi.'
              : 'Ask about history, science, technology, psychology, philosophy, or economics — responses use live search grounding with cited sources.'}
          </div>
        )}

        {history.map((item, idx) => (
          <article key={idx} className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs text-[#D4AF37]">{item.category}</p>
              <h2 className="font-display text-lg text-white">{item.question}</h2>
            </div>
            <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
              {item.answer}
            </div>
            {item.sources.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-xs text-slate-400">{copy.sources}</p>
                <div className="flex flex-wrap gap-3">
                  {item.sources.map((src, si) => (
                    <a
                      key={si}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-blue-300 hover:text-blue-200 underline underline-offset-4"
                    >
                      <span className="truncate max-w-[240px]">{src.title || src.url}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
