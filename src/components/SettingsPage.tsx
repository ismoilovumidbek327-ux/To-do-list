import React, { useState } from 'react';
import { Check, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import { CefrLevel, Language, MemoryItem, MentorMode, UserProfile, VoiceName } from '../types';
import { t } from '../lib/i18n';

interface SettingsPageProps {
  lang: Language;
  profile: UserProfile;
  isSignedIn: boolean;
  memories: MemoryItem[];
  onSignIn: () => void;
  onSignOut: () => void;
  onUpdateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  onAddMemory: (category: MemoryItem['category'], content: string) => Promise<void>;
  onUpdateMemory: (id: string, category: MemoryItem['category'], content: string) => Promise<void>;
  onDeleteMemory: (id: string) => Promise<void>;
}

const VOICES: VoiceName[] = ['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir'];
const LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const MODES: MentorMode[] = ['strict', 'friendly', 'strategic', 'motivational', 'business', 'english'];
const MEM_CATS: MemoryItem['category'][] = ['goal', 'business', 'learning', 'decision', 'preference'];

export const SettingsPage: React.FC<SettingsPageProps> = ({
  lang,
  profile,
  isSignedIn,
  memories,
  onSignIn,
  onSignOut,
  onUpdateProfile,
  onAddMemory,
  onUpdateMemory,
  onDeleteMemory,
}) => {
  const copy = t(lang).settings;
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [savedFlag, setSavedFlag] = useState(false);

  const [memCat, setMemCat] = useState<MemoryItem['category']>('goal');
  const [memText, setMemText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editCat, setEditCat] = useState<MemoryItem['category']>('goal');

  const handleSavePrefs = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateProfile({ displayName: displayName.trim() || profile.displayName });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2000);
  };

  const handleAddMemorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memText.trim()) return;
    await onAddMemory(memCat, memText.trim());
    setMemText('');
  };

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
      </div>

      {/* Account Card */}
      <section className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-[#D4AF37]">{copy.account}</p>
          <p className="text-base text-white font-semibold">{profile.displayName}</p>
          <p className="text-xs text-slate-400">
            {isSignedIn ? profile.email || 'Google Account' : t(lang).guestMode}
          </p>
        </div>
        {isSignedIn ? (
          <button
            onClick={onSignOut}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white/10 text-white rounded-lg border border-white/15 hover:bg-white/15 cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            {t(lang).signOut}
          </button>
        ) : (
          <button
            onClick={onSignIn}
            className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer self-start sm:self-auto"
          >
            {t(lang).signInGoogle}
          </button>
        )}
      </section>

      {/* Preferences */}
      <form onSubmit={handleSavePrefs} className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 text-xs text-slate-300">
            <span>{lang === 'uz' ? 'Ismingiz' : 'Display Name'}</span>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </label>

          <label className="space-y-1.5 text-xs text-slate-300">
            <span>{copy.language}</span>
            <select
              value={profile.language}
              onChange={(e) => onUpdateProfile({ language: e.target.value as Language })}
              className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="en">English</option>
              <option value="uz">O‘zbekcha (Latin)</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs text-slate-300">
            <span>{copy.voice}</span>
            <select
              value={profile.preferredVoice}
              onChange={(e) => onUpdateProfile({ preferredVoice: e.target.value as VoiceName })}
              className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              {VOICES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 text-xs text-slate-300">
            <span>{copy.englishLevel}</span>
            <select
              value={profile.englishLevel}
              onChange={(e) => onUpdateProfile({ englishLevel: e.target.value as CefrLevel })}
              className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 text-xs text-slate-300">
            <span>{copy.defaultMode}</span>
            <select
              value={profile.mentorMode}
              onChange={(e) => onUpdateProfile({ mentorMode: e.target.value as MentorMode })}
              className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer"
          >
            {copy.saveProfile}
          </button>
          {savedFlag && (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
              <Check className="w-4 h-4" />
              {copy.saved}
            </span>
          )}
        </div>
      </form>

      {/* Personal AI Memory Manager */}
      <section className="glass-panel rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="font-display text-xl text-white">{copy.memoryTitle}</h2>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'uz'
              ? 'Bu yerda saqlangan ma’lumotlar har bir AI Mentor suhbatida kontekst sifatida ishlatiladi.'
              : 'Every saved note here is shared directly with your AI Mentor so advice stays tailored to your life.'}
          </p>
        </div>

        <form onSubmit={handleAddMemorySubmit} className="flex flex-col sm:flex-row gap-3">
          <select
            value={memCat}
            onChange={(e) => setMemCat(e.target.value as MemoryItem['category'])}
            className="bg-[#070A12] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
          >
            {MEM_CATS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            value={memText}
            onChange={(e) => setMemText(e.target.value)}
            placeholder={copy.memoryPlaceholder}
            className="flex-1 bg-[#070A12] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {copy.addMemory}
          </button>
        </form>

        <div className="divide-y divide-white/8">
          {memories.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              {lang === 'uz' ? 'Hozircha saqlangan xotira yo‘q.' : 'No saved AI memories yet.'}
            </p>
          ) : (
            memories.map((mem) => (
              <div key={mem.id} className="py-3.5 flex items-start justify-between gap-4">
                {editingId === mem.id ? (
                  <div className="flex-1 flex flex-col sm:flex-row gap-2">
                    <select
                      value={editCat}
                      onChange={(e) => setEditCat(e.target.value as MemoryItem['category'])}
                      className="bg-[#070A12] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    >
                      {MEM_CATS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1 bg-[#070A12] border border-white/15 rounded-lg px-3 py-1.5 text-sm text-white"
                    />
                    <button
                      onClick={async () => {
                        await onUpdateMemory(mem.id, editCat, editText);
                        setEditingId(null);
                      }}
                      className="px-3 py-1.5 bg-[#D4AF37] text-[#070A12] text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1">
                      <span className="text-xs text-[#D4AF37]">{mem.category}</span>
                      <p className="text-sm text-slate-200 leading-relaxed">{mem.content}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          setEditingId(mem.id);
                          setEditCat(mem.category);
                          setEditText(mem.content);
                        }}
                        className="text-slate-400 hover:text-white p-1 cursor-pointer"
                        aria-label="Edit memory"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteMemory(mem.id)}
                        className="text-slate-500 hover:text-red-400 p-1 cursor-pointer"
                        aria-label="Delete memory"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
