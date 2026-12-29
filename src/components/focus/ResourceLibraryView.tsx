import React, { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { FocusState, ResourceLink } from '../../types/focus';
import { ResourceFavicon, ResourceLinksEditor } from '../ResourceLinksEditor';
import { extractDomain, sanitizeExternalUrl } from '../../lib/resources';
import { tr } from '../../lib/focusI18n';

interface ResourceLibraryViewProps {
  state: FocusState;
  onUpdateGlobalResources: (next: ResourceLink[]) => void;
}

export const ResourceLibraryView: React.FC<ResourceLibraryViewProps> = ({
  state,
  onUpdateGlobalResources,
}) => {
  const lang = state.profile.language;
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all');

  const combined = useMemo(() => {
    const rows: Array<{ r: ResourceLink; source: string }> = [];
    state.globalResources.forEach((r) => rows.push({ r, source: tr(lang, 'Global Library', 'Umumiy kutubxona') }));
    state.tasks.forEach((t) => t.resources.forEach((r) => rows.push({ r, source: t.title })));
    const q = query.trim().toLowerCase();
    return rows.filter(({ r, source }) => {
      if (statusFilter === 'pending' && r.completed) return false;
      if (statusFilter === 'done' && !r.completed) return false;
      if (q && !`${r.title} ${r.url} ${r.description} ${source}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.globalResources, state.tasks, query, statusFilter, lang]);

  return (
    <div className="space-y-6 page-enter">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">{tr(lang, 'Resource Library', 'O‘quv manbalar kutubxonasi')}</h1>
        <p className="text-sm text-slate-400 mt-1">
          {tr(
            lang,
            'All verified study links and resources attached to your missions. Opening a link never auto-completes a mission.',
            'Missiyalarga biriktirilgan barcha tekshirilgan havolalar. Havolani ochish missiyani avtomatik yopmaydi.'
          )}
        </p>
      </div>

      <div className="os-card p-5 space-y-4">
        <h2 className="text-base font-bold text-white">{tr(lang, 'Curated Core Library', 'Asosiy kutubxona')}</h2>
        <ResourceLinksEditor
          resources={state.globalResources}
          onChange={onUpdateGlobalResources}
          contextTitle="Digital SAT & Academic English"
          contextCategory="SAT"
          lang={lang}
        />
      </div>

      <div className="os-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr(lang, 'Search resources…', 'Manba qidirish…')}
              className="w-full rounded-xl border border-[var(--border)] bg-slate-950/70 pl-9 pr-3 py-2 text-sm text-white"
            />
          </div>
          <div className="flex rounded-lg border border-[var(--border)] overflow-hidden text-xs">
            {(['all', 'pending', 'done'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-2 ${statusFilter === f ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
              >
                {f === 'all' ? tr(lang, 'All', 'Barchasi') : f === 'pending' ? tr(lang, 'Unread', 'Ko‘rilmagan') : tr(lang, 'Done', 'Ko‘rilgan')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {combined.map(({ r, source }, idx) => {
            const safe = sanitizeExternalUrl(r.url);
            return (
              <div key={`${r.id}_${idx}`} className="rounded-xl border border-[var(--border)] bg-slate-950/60 p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <ResourceFavicon url={r.url} />
                    <span className={`text-sm font-medium truncate ${r.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                      {r.title}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 truncate font-mono">
                    {extractDomain(r.url)} · {source}
                  </div>
                </div>
                {safe && (
                  <a
                    href={safe}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-cyan-400/60 bg-white/5 text-xs text-white shrink-0"
                  >
                    <ExternalLink className="w-3 h-3" /> {tr(lang, 'Open', 'Ochish')}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
