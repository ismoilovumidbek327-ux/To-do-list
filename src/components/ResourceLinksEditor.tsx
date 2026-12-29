import React, { useState } from 'react';
import {
  CheckSquare,
  ExternalLink,
  Globe,
  Link2,
  Pencil,
  Plus,
  Sparkles,
  Square,
  Trash2,
} from 'lucide-react';
import { Language, ResourceLink, ResourceType, TaskCategory } from '../types/focus';
import {
  extractDomain,
  getFaviconUrl,
  inferResourceType,
  RESOURCE_TYPES,
  sanitizeExternalUrl,
  suggestVerifiedResourcesForTask,
} from '../lib/resources';
import { recommendTaskResourcesAI } from '../lib/focusApi';
import { tr } from '../lib/focusI18n';

interface ResourceLinksEditorProps {
  resources: ResourceLink[];
  onChange: (next: ResourceLink[]) => void;
  contextTitle: string;
  contextCategory: TaskCategory;
  lang: Language;
  compact?: boolean;
}

export const ResourceFavicon: React.FC<{ url: string; className?: string }> = ({ url, className = 'w-4 h-4' }) => {
  const [failed, setFailed] = useState(false);
  const fav = getFaviconUrl(url);
  if (!fav || failed) {
    return <Globe className={`${className} text-slate-400 shrink-0`} />;
  }
  return (
    <img
      src={fav}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} rounded-sm shrink-0 object-contain`}
    />
  );
};

export const ResourceLinksEditor: React.FC<ResourceLinksEditorProps> = ({
  resources,
  onChange,
  contextTitle,
  contextCategory,
  lang,
  compact = false,
}) => {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<ResourceType>('website');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiNote, setAiNote] = useState('');

  const resetForm = () => {
    setTitle('');
    setUrl('');
    setType('website');
    setDescription('');
    setError('');
    setAdding(false);
    setEditingId(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const safeUrl = sanitizeExternalUrl(url);
    if (!safeUrl) {
      setError(tr(lang, 'Enter a valid http:// or https:// web address.', 'To‘g‘ri http:// yoki https:// havolasini kiriting.'));
      return;
    }
    const domain = extractDomain(safeUrl);
    const finalTitle = title.trim() || domain || tr(lang, 'Learning Resource', 'O‘quv manba');
    const resolvedType = type === 'website' ? inferResourceType(safeUrl) : type;

    if (editingId) {
      onChange(
        resources.map((r) =>
          r.id === editingId
            ? { ...r, title: finalTitle, url: safeUrl, type: resolvedType, description: description.trim() }
            : r
        )
      );
    } else {
      const next: ResourceLink = {
        id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: finalTitle,
        url: safeUrl,
        type: resolvedType,
        description: description.trim(),
        completed: false,
        category: contextCategory,
        verified: false,
        createdAt: new Date().toISOString(),
      };
      onChange([...resources, next]);
    }
    resetForm();
  };

  const startEdit = (r: ResourceLink) => {
    setEditingId(r.id);
    setTitle(r.title);
    setUrl(r.url);
    setType(r.type);
    setDescription(r.description);
    setError('');
    setAdding(true);
  };

  const toggleResourceComplete = (id: string) => {
    onChange(resources.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)));
  };

  const deleteResource = (id: string) => {
    onChange(resources.filter((r) => r.id !== id));
  };

  const handleRecommend = async () => {
    setAiBusy(true);
    setAiNote('');
    try {
      const res = await recommendTaskResourcesAI({
        taskTitle: contextTitle || contextCategory,
        category: contextCategory,
      });
      const existingUrls = new Set(resources.map((r) => r.url));
      const newOnes: ResourceLink[] = [];
      for (const item of res.resources || []) {
        const safe = sanitizeExternalUrl(item.url);
        if (!safe || existingUrls.has(safe)) continue;
        existingUrls.add(safe);
        newOnes.push({
          id: `res_ai_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          title: item.title || extractDomain(safe),
          url: safe,
          type: inferResourceType(safe),
          description: item.description || '',
          completed: false,
          aiRecommended: true,
          verified: Boolean(item.verified),
          category: contextCategory,
          createdAt: new Date().toISOString(),
        });
      }
      if (newOnes.length > 0) {
        onChange([...resources, ...newOnes]);
        setAiNote(
          tr(
            lang,
            `Added ${newOnes.length} grounded resource${newOnes.length > 1 ? 's' : ''}.`,
            `${newOnes.length} ta tekshirilgan manba qo‘shildi.`
          )
        );
      } else {
        setAiNote(tr(lang, 'No additional unique links found right now.', 'Yangi noyob havolalar topilmadi.'));
      }
    } catch {
      const fallback = suggestVerifiedResourcesForTask(contextTitle, contextCategory).filter(
        (f) => !resources.some((r) => r.url === f.url)
      );
      if (fallback.length > 0) {
        onChange([...resources, ...fallback]);
        setAiNote(tr(lang, 'Added verified library links.', 'Tasdiqlangan kutubxona havolalari qo‘shildi.'));
      } else {
        setAiNote(tr(lang, 'Verified library links already attached.', 'Tasdiqlangan havolalar allaqachon biriktirilgan.'));
      }
    } finally {
      setAiBusy(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
          <Link2 className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>{tr(lang, 'Learning Resources', 'O‘quv manbalari')}</span>
          <span className="text-slate-500">· {resources.length}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleRecommend}
            disabled={aiBusy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-[var(--border)] bg-white/5 hover:bg-white/10 text-slate-200 transition disabled:opacity-50"
          >
            <Sparkles className="w-3 h-3 text-[var(--accent)]" />
            {aiBusy ? tr(lang, 'Finding…', 'Izlanmoqda…') : tr(lang, 'AI Suggest', 'AI Tavsiya')}
          </button>
          <button
            type="button"
            onClick={() => {
              resetForm();
              setAdding(true);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--accent)] hover:opacity-90 text-white transition"
          >
            <Plus className="w-3 h-3" />
            {tr(lang, 'Add Link', 'Havola qo‘shish')}
          </button>
        </div>
      </div>

      {aiNote && <p className="text-xs text-slate-400">{aiNote}</p>}

      {resources.length > 0 && (
        <div className="space-y-1.5">
          {resources.map((r) => {
            const safe = sanitizeExternalUrl(r.url);
            const domain = safe ? extractDomain(safe) : '';
            return (
              <div
                key={r.id}
                className={`flex items-start justify-between gap-2.5 rounded-lg border border-[var(--border)] bg-slate-950/50 ${
                  compact ? 'px-2.5 py-2' : 'px-3 py-2.5'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleResourceComplete(r.id)}
                    title={tr(lang, 'Mark resource reviewed (separate from task)', 'Manbani ko‘rib chiqilgan deb belgilash')}
                    className="mt-0.5 text-slate-400 hover:text-[var(--accent)] transition shrink-0"
                  >
                    {r.completed ? (
                      <CheckSquare className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <ResourceFavicon url={r.url} />
                      <span
                        className={`text-sm font-medium truncate ${
                          r.completed ? 'line-through text-slate-500' : 'text-slate-100'
                        }`}
                      >
                        {r.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                      <span>{domain || r.url}</span>
                      <span>·</span>
                      <span className="capitalize">{r.type}</span>
                      {r.verified && (
                        <>
                          <span>·</span>
                          <span className="text-emerald-400">{tr(lang, 'verified', 'tasdiqlangan')}</span>
                        </>
                      )}
                      {r.aiRecommended && !r.verified && (
                        <>
                          <span>·</span>
                          <span className="text-indigo-300">{tr(lang, 'AI grounded', 'AI tavsiya')}</span>
                        </>
                      )}
                    </div>
                    {!compact && r.description && (
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{r.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {safe && (
                    <a
                      href={safe}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-[var(--border)] bg-white/5 hover:bg-[var(--accent)] hover:border-transparent text-slate-100 transition"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {tr(lang, 'Open', 'Ochish')}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => startEdit(r)}
                    className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition"
                    aria-label={tr(lang, 'Edit link', 'Havolani tahrirlash')}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteResource(r.id)}
                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                    aria-label={tr(lang, 'Remove link', 'Havolani o‘chirish')}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {adding && (
        <form onSubmit={handleSave} className="rounded-lg border border-[var(--border)] bg-slate-900/90 p-3 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tr(lang, 'Resource title (e.g., Khan Academy Algebra)', 'Manba nomi')}
              className="w-full rounded-md border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[var(--accent)]"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as ResourceType)}
              className="w-full rounded-md border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-sm text-white focus:outline-none focus:border-[var(--accent)]"
            >
              {RESOURCE_TYPES.map((rt) => (
                <option key={rt.value} value={rt.value}>
                  {lang === 'uz' ? rt.labelUz : rt.labelEn}
                </option>
              ))}
            </select>
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError('');
            }}
            placeholder="https://www.khanacademy.org/digital-sat"
            className="w-full rounded-md border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[var(--accent)]"
          />
          {!compact && (
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={tr(lang, 'Short note or chapter (optional)', 'Qisqa izoh (ixtiyoriy)')}
              className="w-full rounded-md border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[var(--accent)]"
            />
          )}
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-3 py-1 rounded-md text-xs text-slate-300 hover:bg-white/5"
            >
              {tr(lang, 'Cancel', 'Bekor qilish')}
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded-md text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90"
            >
              {editingId ? tr(lang, 'Save Link', 'Saqlash') : tr(lang, 'Attach Link', 'Biriktirish')}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
