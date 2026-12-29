import React, { useEffect, useState } from 'react';
import { Check, Plus, Trash2, Pause, Play, RotateCcw } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { HabitItem, JournalEntry, Language } from '../types';
import { t } from '../lib/i18n';
import { todayDateKey } from '../lib/store';
import { analyzeReflection } from '../lib/api';

interface GrowthPageProps {
  lang: Language;
  habits: HabitItem[];
  journals: JournalEntry[];
  onAddHabit: (title: string) => Promise<void>;
  onToggleHabit: (habit: HabitItem) => Promise<void>;
  onDeleteHabit: (habitId: string) => Promise<void>;
  onSaveJournal: (entry: Omit<JournalEntry, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onActivityCompleted: () => void;
}

export const GrowthPage: React.FC<GrowthPageProps> = ({
  lang,
  habits,
  journals,
  onAddHabit,
  onToggleHabit,
  onDeleteHabit,
  onSaveJournal,
  onActivityCompleted,
}) => {
  const copy = t(lang).growth;
  const today = todayDateKey();

  const [newHabit, setNewHabit] = useState('');

  // 5-question reflection
  const [accomplished, setAccomplished] = useState('');
  const [learned, setLearned] = useState('');
  const [mistakes, setMistakes] = useState('');
  const [improve, setImprove] = useState('');
  const [tomorrow, setTomorrow] = useState('');
  const [savingJournal, setSavingJournal] = useState(false);
  const [latestFeedback, setLatestFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Focus timer (25 min default)
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          onActivityCompleted();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, onActivityCompleted]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const handleAddHabitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabit.trim()) return;
    await onAddHabit(newHabit.trim());
    setNewHabit('');
  };

  const handleSaveReflection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accomplished.trim() && !learned.trim() && !tomorrow.trim()) return;
    setErrorMsg('');
    setSavingJournal(true);
    try {
      const { feedback } = await analyzeReflection({
        accomplished,
        learned,
        mistakes,
        improve,
        tomorrow,
        language: lang,
      });
      await onSaveJournal({
        dateKey: today,
        accomplished,
        learned,
        mistakes,
        improve,
        tomorrow,
        aiFeedback: feedback,
      });
      setLatestFeedback(feedback);
      setAccomplished('');
      setLearned('');
      setMistakes('');
      setImprove('');
      setTomorrow('');
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not save reflection.');
    } finally {
      setSavingJournal(false);
    }
  };

  const chartData = habits.slice(0, 7).map((h) => ({
    name: h.title.slice(0, 12),
    streak: h.streak,
  }));

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {errorMsg}
        </div>
      )}

      {/* Top Row: Habit Tracker + Deep Focus Session */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Habit Tracker */}
        <section className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg text-white">{copy.habits}</h2>
          <form onSubmit={handleAddHabitSubmit} className="flex gap-2">
            <input
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              placeholder={
                lang === 'uz'
                  ? 'Yangi kunlik odat (masalan: 30 daqiqa kitob o‘qish)'
                  : 'New daily habit (e.g., Read 20 pages)'
              }
              className="flex-1 bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              {copy.addHabit}
            </button>
          </form>

          <div className="divide-y divide-white/8">
            {habits.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">
                {lang === 'uz'
                  ? 'Hozircha odatlar qo‘shilmagan.'
                  : 'Add your first keystone habit above to start building your streak.'}
              </p>
            ) : (
              habits.map((h) => {
                const doneToday = h.lastCompletedDate === today;
                return (
                  <div key={h.id} className="py-3 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onToggleHabit(h)}
                      className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                    >
                      <span
                        className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                          doneToday
                            ? 'bg-emerald-500 border-emerald-400 text-[#070A12]'
                            : 'border-white/25 hover:border-[#D4AF37]'
                        }`}
                      >
                        {doneToday && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>
                      <span
                        className={`text-sm ${doneToday ? 'text-slate-400 line-through' : 'text-slate-100'}`}
                      >
                        {h.title}
                      </span>
                    </button>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#D4AF37] tabular-nums">
                        {h.streak}d
                      </span>
                      <button
                        onClick={() => onDeleteHabit(h.id)}
                        className="text-slate-500 hover:text-red-400 cursor-pointer"
                        aria-label="Delete habit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Deep Focus Timer */}
        <section className="lg:col-span-5 glass-panel rounded-2xl p-6 flex flex-col items-center justify-between gap-6">
          <h2 className="font-display text-lg text-white self-start">{copy.focusTimer}</h2>

          <div className="text-center space-y-2">
            <p className="font-mono tabular-nums text-6xl font-semibold text-[#D4AF37]">
              {mm}:{ss}
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              {[25, 50, 90].map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setRunning(false);
                    setFocusMinutes(m);
                    setSecondsLeft(m * 60);
                  }}
                  className={`px-3 py-1 text-xs font-mono rounded-md cursor-pointer ${
                    focusMinutes === m
                      ? 'bg-white/15 text-white border border-[#D4AF37]/50'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? copy.pause : copy.start}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(focusMinutes * 60);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 text-white text-sm rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {copy.reset}
            </button>
          </div>
        </section>
      </div>

      {/* Habit Streak Chart */}
      {chartData.length > 0 && (
        <section className="glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg text-white">{copy.analytics}</h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D1220',
                    border: '1px solid rgba(212,175,55,0.3)',
                    borderRadius: '8px',
                    color: '#F1F5F9',
                  }}
                />
                <Bar dataKey="streak" fill="#D4AF37" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* 5-Question Daily Reflection */}
      <section className="glass-panel rounded-2xl p-6 md:p-8 space-y-5">
        <h2 className="font-display text-xl text-white">{copy.reflectionTitle}</h2>
        <form onSubmit={handleSaveReflection} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <JournalField label={copy.q1} value={accomplished} onChange={setAccomplished} />
            <JournalField label={copy.q2} value={learned} onChange={setLearned} />
            <JournalField label={copy.q3} value={mistakes} onChange={setMistakes} />
            <JournalField label={copy.q4} value={improve} onChange={setImprove} />
          </div>
          <JournalField label={copy.q5} value={tomorrow} onChange={setTomorrow} />
          <button
            type="submit"
            disabled={savingJournal}
            className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
          >
            {savingJournal ? 'Analyzing…' : copy.saveAnalyze}
          </button>
        </form>

        {latestFeedback && (
          <div className="pt-5 mt-5 border-t border-[#D4AF37]/25 space-y-2">
            <p className="text-xs text-[#D4AF37]">AI Mentor Feedback</p>
            <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
              {latestFeedback}
            </div>
          </div>
        )}
      </section>

      {/* Past Journal Entries */}
      {journals.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-lg text-white">
            {lang === 'uz' ? 'Oldingi sarhisoblar' : 'Recent Reflections'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {journals.slice(0, 4).map((j) => (
              <div key={j.id} className="glass-panel rounded-xl p-5 space-y-2 text-xs">
                <p className="font-mono text-[#D4AF37]">{j.dateKey}</p>
                {j.accomplished && (
                  <p className="text-slate-200">
                    <span className="text-slate-400">Done:</span> {j.accomplished}
                  </p>
                )}
                {j.tomorrow && (
                  <p className="text-slate-200">
                    <span className="text-slate-400">Next:</span> {j.tomorrow}
                  </p>
                )}
                {j.aiFeedback && (
                  <p className="text-slate-300 pt-2 border-t border-white/10 line-clamp-4">
                    {j.aiFeedback}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const JournalField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
}> = ({ label, value, onChange }) => (
  <label className="block space-y-1.5 text-xs text-slate-300">
    <span>{label}</span>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={2}
      className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
    />
  </label>
);
