import React, { useRef, useState } from 'react';
import {
  Download,
  Plus,
  Printer,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  FocusState,
  Language,
  NoteEntry,
  UserProfile,
} from '../../types/focus';
import { tr } from '../../lib/focusI18n';

interface SettingsViewProps {
  state: FocusState;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onImportState: (next: FocusState) => void;
  onAddNote: (note: NoteEntry) => void;
  onDeleteNote: (id: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  state,
  onUpdateProfile,
  onImportState,
  onAddNote,
  onDeleteNote,
}) => {
  const lang = state.profile.language;
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  // Modular notes / books / vision / finance
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteTag, setNoteTag] = useState<NoteEntry['tag']>('note');
  const [noteMeta, setNoteMeta] = useState('');

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `focus-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(tr(lang, 'Backup downloaded as JSON.', 'Zaxira nusxa yuklandi.'));
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as FocusState;
      if (!parsed.profile || !Array.isArray(parsed.tasks)) {
        throw new Error('Invalid format');
      }
      onImportState(parsed);
      setStatusMsg(tr(lang, 'Backup imported successfully!', 'Zaxira nusxa tiklandi!'));
    } catch {
      setStatusMsg(tr(lang, 'Could not read backup file. Make sure it is a FOCUS OS JSON export.', 'Faylni o‘qib bo‘lmadi.'));
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    onAddNote({
      id: `note_${Date.now()}`,
      title: noteTitle.trim(),
      content: noteContent.trim(),
      tag: noteTag,
      meta: noteMeta.trim() || undefined,
      updatedAt: new Date().toISOString(),
    });
    setNoteTitle('');
    setNoteContent('');
    setNoteMeta('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{tr(lang, 'Settings, Extras & Backup', 'Sozlamalar va Zaxira')}</h1>
        <p className="text-sm text-slate-400">
          {tr(lang, 'Personalize themes, language, SAT study hours, modular life tools, and data exports.', 'Mavzu, til, o‘qish soatlari va eksport sozlamalari.')}
        </p>
      </div>

      {statusMsg && <div className="text-xs text-emerald-300">{statusMsg}</div>}

      {/* Core Profile Settings */}
      <div className="os-card p-5 space-y-4">
        <h2 className="text-base font-semibold text-white">{tr(lang, 'Profile & Preferences', 'Profil va Afzalliklar')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <label className="space-y-1">
            <span className="text-xs text-slate-400">{tr(lang, 'Display Name', 'Ismingiz')}</span>
            <input
              type="text"
              value={state.profile.name}
              onChange={(e) => onUpdateProfile({ name: e.target.value })}
              className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-400">{tr(lang, 'Language', 'Til')}</span>
            <select
              value={state.profile.language}
              onChange={(e) => onUpdateProfile({ language: e.target.value as Language })}
              className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white"
            >
              <option value="en">English</option>
              <option value="uz">O‘zbekcha</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-400">{tr(lang, 'Accent Theme', 'Mavzu rangi')}</span>
            <select
              value={state.profile.theme}
              onChange={(e) => onUpdateProfile({ theme: e.target.value as UserProfile['theme'] })}
              className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white"
            >
              <option value="indigo">Indigo Focus</option>
              <option value="ocean">Ocean Blue</option>
              <option value="emerald">Emerald Calm</option>
              <option value="amber">Amber Warm</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-400">{tr(lang, 'SAT Target Score', 'SAT maqsad ball')}</span>
            <input
              type="number"
              min={800}
              max={1600}
              step={10}
              value={state.profile.satTarget}
              onChange={(e) => onUpdateProfile({ satTarget: Number(e.target.value) })}
              className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-400">{tr(lang, 'Daily Study Hours', 'Kunlik o‘qish soati')}</span>
            <input
              type="number"
              min={0.5}
              max={12}
              step={0.5}
              value={state.profile.availableStudyHours}
              onChange={(e) => onUpdateProfile({ availableStudyHours: Number(e.target.value) })}
              className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-400">{tr(lang, 'English Milestone Date', 'Ingliz tili muddati')}</span>
            <input
              type="date"
              value={state.profile.englishMilestoneDate}
              onChange={(e) => onUpdateProfile({ englishMilestoneDate: e.target.value })}
              className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white"
            />
          </label>
        </div>
      </div>

      {/* Backup & Export */}
      <div className="os-card p-5 space-y-3">
        <h2 className="text-base font-semibold text-white">{tr(lang, 'Backup, Restore & Print', 'Zaxira va Chop etish')}</h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-medium"
          >
            <Download className="w-3.5 h-3.5" /> {tr(lang, 'Export JSON Backup', 'JSON Eksport')}
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border)] bg-white/5 text-slate-100 text-xs"
          >
            <Upload className="w-3.5 h-3.5" /> {tr(lang, 'Import JSON Backup', 'JSON Import')}
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border)] bg-white/5 text-slate-100 text-xs"
          >
            <Printer className="w-3.5 h-3.5" /> {tr(lang, 'Print / Save PDF', 'PDF / Chop etish')}
          </button>
        </div>
      </div>

      {/* Modular Life Hub: Notes, Books, Vision Board, Financial Goals */}
      <div className="os-card p-5 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">{tr(lang, 'Personal Hub — Notes, Books, Vision & Finance', 'Shaxsiy bo‘lim: Qaydlar, Kitoblar, Vizyon, Moliya')}</h2>
          <p className="text-xs text-slate-400">{tr(lang, 'Capture notes, journal thoughts, book progress, vision board goals, or savings targets.', 'Qaydlar, kitob jarayoni va moliyaviy maqsadlarni saqlang.')}</p>
        </div>

        <form onSubmit={handleCreateNote} className="space-y-2.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder={tr(lang, 'Title', 'Sarlavha')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white" />
            <select value={noteTag} onChange={(e) => setNoteTag(e.target.value as NoteEntry['tag'])} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white">
              <option value="note">Note</option>
              <option value="journal">Digital Journal</option>
              <option value="book">Book Tracker</option>
              <option value="vision">Vision Board</option>
              <option value="finance">Financial Goal</option>
            </select>
            <input value={noteMeta} onChange={(e) => setNoteMeta(e.target.value)} placeholder={tr(lang, 'Progress / Target (e.g., 45/320p or $500)', 'Jarayon yoki maqsad')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white" />
          </div>
          <textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} rows={2} placeholder={tr(lang, 'Details…', 'Batafsil…')} className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 p-2.5 text-sm text-white" />
          <button type="submit" className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium">
            <Plus className="w-3.5 h-3.5" /> {tr(lang, 'Save Item', 'Saqlash')}
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {state.notes.map((n) => (
            <div key={n.id} className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3.5 space-y-1">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="text-[11px] font-mono text-[var(--accent)] uppercase">
                    {n.tag}{n.meta ? ` · ${n.meta}` : ''}
                  </div>
                  <div className="text-sm font-semibold text-white">{n.title}</div>
                </div>
                <button type="button" onClick={() => onDeleteNote(n.id)} className="text-slate-500 hover:text-rose-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              {n.content && <p className="text-xs text-slate-300 whitespace-pre-line">{n.content}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Keyboard Shortcuts Reference */}
      <div className="os-card p-5 space-y-2 text-xs text-slate-300">
        <h2 className="text-sm font-semibold text-white">{tr(lang, 'Keyboard Shortcuts', 'Tezkor tugmalar')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono">
          <div><span className="text-[var(--accent)]">Alt+1</span> Home</div>
          <div><span className="text-[var(--accent)]">Alt+2</span> Missions</div>
          <div><span className="text-[var(--accent)]">Alt+3</span> SAT Center</div>
          <div><span className="text-[var(--accent)]">Alt+4</span> Focus Mode</div>
          <div><span className="text-[var(--accent)]">Alt+5</span> Mascot Shop</div>
        </div>
      </div>
    </div>
  );
};
