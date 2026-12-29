import React, { useMemo, useState } from 'react';
import { Check, Flame, Plus, Sparkles, Trash2 } from 'lucide-react';
import {
  FocusState,
  HabitItem,
  MoodEntry,
  MoodTag,
  TaskCategory,
} from '../../types/focus';
import { addDays, computeHabitStreak } from '../../lib/focusStore';
import { askFocusMentor } from '../../lib/focusApi';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface HabitsViewProps {
  state: FocusState;
  onAddHabit: (h: HabitItem) => void;
  onToggleHabitDay: (habitId: string, dateKey: string) => void;
  onDeleteHabit: (habitId: string) => void;
  onLogMood: (mood: MoodTag, note: string, energy?: number) => void;
}

const MOODS: Array<{ tag: MoodTag; en: string; uz: string; color: string }> = [
  { tag: 'focused', en: 'Focused', uz: 'Diqqatli', color: 'border-indigo-400/50 bg-indigo-500/15 text-indigo-200' },
  { tag: 'motivated', en: 'Motivated', uz: 'G‘ayratli', color: 'border-amber-400/50 bg-amber-500/15 text-amber-200' },
  { tag: 'happy', en: 'Happy', uz: 'Xursand', color: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200' },
  { tag: 'tired', en: 'Tired', uz: 'Charchagan', color: 'border-slate-400/50 bg-slate-500/15 text-slate-200' },
  { tag: 'stressed', en: 'Stressed', uz: 'Bosimda', color: 'border-rose-400/50 bg-rose-500/15 text-rose-200' },
  { tag: 'sad', en: 'Low', uz: 'Xafa', color: 'border-sky-400/50 bg-sky-500/15 text-sky-200' },
];

export const HabitsView: React.FC<HabitsViewProps> = ({
  state,
  onAddHabit,
  onToggleHabitDay,
  onDeleteHabit,
  onLogMood,
}) => {
  const lang = state.profile.language;
  const today = todayInTashkent();
  const last7 = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)), [today]);

  const [habitTitle, setHabitTitle] = useState('');
  const [habitCat, setHabitCat] = useState<TaskCategory>('Personal');
  const [habitTarget, setHabitTarget] = useState(5);

  const [selectedMood, setSelectedMood] = useState<MoodTag>('focused');
  const [energy, setEnergy] = useState(4);
  const [moodNote, setMoodNote] = useState('');
  const [patternText, setPatternText] = useState('');
  const [patternBusy, setPatternBusy] = useState(false);

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!habitTitle.trim()) return;
    onAddHabit({
      id: `hab_${Date.now()}`,
      title: habitTitle.trim(),
      category: habitCat,
      targetPerWeek: habitTarget,
      streak: 0,
      history: {},
      createdAt: new Date().toISOString(),
    });
    setHabitTitle('');
  };

  const handleSaveMood = (e: React.FormEvent) => {
    e.preventDefault();
    onLogMood(selectedMood, moodNote.trim(), energy);
    setMoodNote('');
  };

  const handleAnalyzePatterns = async () => {
    setPatternBusy(true);
    try {
      const moodSummary = state.moods
        .slice(0, 14)
        .map((m: MoodEntry) => `${m.dateKey}: ${m.mood} (energy ${m.energy}/5) ${m.note}`)
        .join('\n');
      const habitSummary = state.habits
        .map((h) => `${h.title}: ${computeHabitStreak(h.history)}d streak`)
        .join(', ');
      const res = await askFocusMentor({
        message:
          lang === 'uz'
            ? 'Mening kayfiyat va odat yozuvlarimdan foydali, tibbiy bo‘lmagan kuzatuv va 2 ta kichik amaliy tavsiya bering.'
            : 'Provide a supportive, strictly non-medical observation of my recent mood & habit patterns and 2 small practical study-life adjustments.',
        language: lang,
        context: `Moods:\n${moodSummary || 'No entries yet'}\nHabits: ${habitSummary}`,
        history: [],
      });
      setPatternText(res.reply);
    } catch {
      setPatternText(
        tr(
          lang,
          'Log a few more days of mood and habit check-ins to spot clear energy patterns.',
          'Aniqroq naqshlarni ko‘rish uchun yana bir necha kun qayd qiling.'
        )
      );
    } finally {
      setPatternBusy(false);
    }
  };

  const monthPrefix = today.slice(0, 7);
  const monthlyConsistency = useMemo(() => {
    if (state.habits.length === 0) return 0;
    const daysElapsed = Math.max(1, Number(today.slice(8)));
    let checked = 0;
    state.habits.forEach((h) => {
      Object.entries(h.history).forEach(([dk, val]) => {
        if (val && dk.startsWith(monthPrefix)) checked += 1;
      });
    });
    return Math.min(100, Math.round((checked / (state.habits.length * daysElapsed)) * 100));
  }, [state.habits, today, monthPrefix]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{tr(lang, 'Habits & Mood Journal', 'Odatlar va Kayfiyat Kundaligi')}</h1>
          <p className="text-sm text-slate-400">
            {tr(lang, 'Build steady consistency without punishing rest or recovery days.', 'Dam olish kunlariga jazo bermasdan barqaror odatlar yarating.')}
          </p>
        </div>
        <div className="text-sm font-mono text-emerald-300">
          {tr(lang, 'Monthly consistency:', 'Oylik barqarorlik:')} {monthlyConsistency}%
        </div>
      </div>

      {/* Add Habit */}
      <form onSubmit={handleAddHabit} className="os-card p-4 flex flex-wrap gap-2.5 items-center">
        <input
          type="text"
          value={habitTitle}
          onChange={(e) => setHabitTitle(e.target.value)}
          placeholder={tr(lang, 'New habit (e.g., 20m English reading)', 'Yangi odat qo‘shish…')}
          className="flex-1 min-w-[200px] rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white"
        />
        <select
          value={habitCat}
          onChange={(e) => setHabitCat(e.target.value as TaskCategory)}
          className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-xs text-white"
        >
          {(['Personal', 'SAT', 'English', 'Health', 'Exercise', 'Reading', 'Education'] as TaskCategory[]).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="number"
          min={1}
          max={7}
          value={habitTarget}
          onChange={(e) => setHabitTarget(Number(e.target.value))}
          className="w-20 rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-xs text-white"
          title="Target days per week"
        />
        <button type="submit" className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium">
          <Plus className="w-4 h-4" /> {tr(lang, 'Add', 'Qo‘shish')}
        </button>
      </form>

      {/* 7-Day Grid */}
      <div className="os-card p-4 overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-[1fr_repeat(7,44px)_70px_36px] gap-2 items-center text-[11px] font-mono text-slate-400 pb-2 border-b border-[var(--border)]">
            <div>{tr(lang, 'Habit', 'Odat')}</div>
            {last7.map((d) => (
              <div key={d} className={`text-center ${d === today ? 'text-[var(--accent)] font-bold' : ''}`}>
                {d.slice(8)}
              </div>
            ))}
            <div className="text-center">{tr(lang, 'Streak', 'Seriya')}</div>
            <div />
          </div>

          <div className="divide-y divide-[var(--border)]">
            {state.habits.map((h) => {
              const streak = computeHabitStreak(h.history);
              return (
                <div key={h.id} className="grid grid-cols-[1fr_repeat(7,44px)_70px_36px] gap-2 items-center py-3">
                  <div>
                    <div className="text-sm font-medium text-white">{h.title}</div>
                    <div className="text-[11px] text-slate-400">{h.category} · {h.targetPerWeek}x/wk</div>
                  </div>
                  {last7.map((d) => {
                    const checked = Boolean(h.history[d]);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onToggleHabitDay(h.id, d)}
                        className={`w-8 h-8 mx-auto rounded-lg border flex items-center justify-center transition ${
                          checked
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                            : 'bg-slate-950/60 border-[var(--border)] text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {checked && <Check className="w-4 h-4" />}
                      </button>
                    );
                  })}
                  <div className="text-center text-xs font-mono text-amber-300 inline-flex items-center justify-center gap-1">
                    <Flame className="w-3.5 h-3.5" /> {streak}d
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteHabit(h.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 justify-self-center"
                    aria-label="Delete habit"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mood Journal + AI non-medical pattern insight */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <form onSubmit={handleSaveMood} className="os-card p-5 space-y-3">
          <h3 className="text-base font-semibold text-white">{tr(lang, 'Mood Check-In', 'Kayfiyatni qayd etish')}</h3>
          <div className="flex flex-wrap gap-2">
            {MOODS.map((m) => (
              <button
                key={m.tag}
                type="button"
                onClick={() => setSelectedMood(m.tag)}
                className={`px-3 py-1.5 rounded-lg text-xs border transition ${
                  selectedMood === m.tag ? m.color : 'border-[var(--border)] text-slate-400 hover:text-white'
                }`}
              >
                {lang === 'uz' ? m.uz : m.en}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 text-xs text-slate-300">
            <span>{tr(lang, 'Energy:', 'Energiya:')}</span>
            <input type="range" min={1} max={5} value={energy} onChange={(e) => setEnergy(Number(e.target.value))} className="flex-1" />
            <span className="font-mono text-white">{energy}/5</span>
          </label>
          <textarea
            value={moodNote}
            onChange={(e) => setMoodNote(e.target.value)}
            rows={2}
            placeholder={tr(lang, 'Short note on what shaped your mood today…', 'Bugungi kayfiyatingiz sababi…')}
            className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 p-2.5 text-sm text-white"
          />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium">
            {tr(lang, 'Save Mood Entry', 'Saqlash')}
          </button>
        </form>

        <div className="os-card p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-white">{tr(lang, 'Recent Mood Log & Pattern Insight', 'Kayfiyat tarixi va tahlil')}</h3>
              <p className="text-[11px] text-slate-400">{tr(lang, 'For productivity reflection only — not medical advice.', 'Faqat o‘z-o‘zini kuzatish uchun — tibbiy maslahat emas.')}</p>
            </div>
            <button
              type="button"
              onClick={handleAnalyzePatterns}
              disabled={patternBusy}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 text-xs text-slate-100"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
              {patternBusy ? '…' : tr(lang, 'Reflect', 'Tahlil')}
            </button>
          </div>
          {patternText && (
            <div className="rounded-lg border border-[var(--border)] bg-slate-950/70 p-3 text-xs text-slate-200 leading-relaxed">
              {patternText}
            </div>
          )}
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {state.moods.length === 0 ? (
              <p className="text-xs text-slate-500">{tr(lang, 'No mood entries logged yet.', 'Hali yozuvlar yo‘q.')}</p>
            ) : (
              state.moods.slice(0, 8).map((m) => (
                <div key={m.id} className="rounded-lg border border-[var(--border)] bg-slate-950/50 px-3 py-2 text-xs">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span className="capitalize">{m.mood} · {m.energy}/5</span>
                    <span className="text-slate-500">{m.dateKey}</span>
                  </div>
                  {m.note && <div className="text-slate-400 mt-1">{m.note}</div>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
