import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { GoalItem, Language } from '../types';
import { t } from '../lib/i18n';

interface GoalsPageProps {
  lang: Language;
  goals: GoalItem[];
  onAddGoal: (input: {
    title: string;
    horizon: 'daily' | 'weekly' | 'monthly';
    category: string;
    notes: string;
  }) => Promise<void>;
  onToggleGoal: (goal: GoalItem) => Promise<void>;
  onDeleteGoal: (goalId: string) => Promise<void>;
}

export const GoalsPage: React.FC<GoalsPageProps> = ({
  lang,
  goals,
  onAddGoal,
  onToggleGoal,
  onDeleteGoal,
}) => {
  const copy = t(lang).goals;
  const [horizon, setHorizon] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Growth');
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onAddGoal({ title: title.trim(), horizon, category, notes });
    setTitle('');
    setNotes('');
  };

  const filtered = goals.filter((g) => g.horizon === horizon);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
      </div>

      {/* Horizon Filter */}
      <div className="flex gap-2">
        {(['daily', 'weekly', 'monthly'] as const).map((h) => (
          <button
            key={h}
            onClick={() => setHorizon(h)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              horizon === h
                ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {copy[h]} ({goals.filter((g) => g.horizon === h).length})
          </button>
        ))}
      </div>

      {/* Add Goal Form */}
      <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-5 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder={
              lang === 'uz'
                ? 'Yangi maqsad yozing…'
                : 'Write a concrete, measurable goal…'
            }
            className="md:col-span-2 bg-[#070A12] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-[#070A12] border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="Growth">Growth</option>
            <option value="Business">Business</option>
            <option value="English">English</option>
            <option value="Health">Health</option>
            <option value="Finance">Finance</option>
            <option value="Learning">Learning</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {copy.addGoal}
          </button>
        </div>
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={lang === 'uz' ? 'Ixtiyoriy izoh…' : 'Optional next step or deadline note…'}
          className="w-full bg-[#070A12] border border-white/10 rounded-lg px-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-[#D4AF37]"
        />
      </form>

      {/* Goals List */}
      <div className="glass-panel rounded-2xl divide-y divide-white/8">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">{copy.empty}</p>
        ) : (
          filtered.map((goal) => (
            <div key={goal.id} className="p-4 flex items-start justify-between gap-4">
              <button
                onClick={() => onToggleGoal(goal)}
                className="flex items-start gap-3 text-left flex-1 cursor-pointer"
              >
                <span
                  className={`w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    goal.completed
                      ? 'bg-emerald-500 border-emerald-400 text-[#070A12]'
                      : 'border-white/25 hover:border-[#D4AF37]'
                  }`}
                >
                  {goal.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <div className="space-y-1">
                  <p
                    className={`text-sm font-medium ${
                      goal.completed ? 'line-through text-slate-400' : 'text-white'
                    }`}
                  >
                    {goal.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {goal.category}
                    {goal.notes ? ` · ${goal.notes}` : ''}
                  </p>
                </div>
              </button>
              <button
                onClick={() => onDeleteGoal(goal.id)}
                className="text-slate-500 hover:text-red-400 p-1 cursor-pointer"
                aria-label="Delete goal"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
