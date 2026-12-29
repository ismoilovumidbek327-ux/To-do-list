import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FocusState } from '../../types/focus';
import { addDays, BADGE_DEFS } from '../../lib/focusStore';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface AnalyticsViewProps {
  state: FocusState;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ state }) => {
  const lang = state.profile.language;
  const today = todayInTashkent();

  const last14 = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => {
      const dk = addDays(today, i - 13);
      const tasksDone = state.tasks.filter(
        (t) => t.status === 'done' && (t.completedAt?.slice(0, 10) === dk || t.deadline === dk)
      ).length;
      const focusMins = state.studySessions
        .filter((s) => s.dateKey === dk)
        .reduce((a, b) => a + b.actualMinutes, 0);
      return { day: dk.slice(5), tasks: tasksDone, focusHours: Number((focusMins / 60).toFixed(2)) };
    });
  }, [state.tasks, state.studySessions, today]);

  const satData = useMemo(
    () =>
      [...state.satResults].reverse().map((r) => ({
        date: r.dateKey.slice(5),
        RW: r.rwScoreEstimate,
        Math: r.mathScoreEstimate,
        Total: r.totalEstimate,
      })),
    [state.satResults]
  );

  const habitData = useMemo(
    () =>
      state.habits.map((h) => ({
        name: h.title.slice(0, 16),
        days: Object.values(h.history).filter(Boolean).length,
      })),
    [state.habits]
  );

  const totalDone = state.tasks.filter((t) => t.status === 'done').length;
  const totalFocusHours = (
    state.studySessions.reduce((a, b) => a + b.actualMinutes, 0) / 60
  ).toFixed(1);
  const vocabPracticed = Object.keys(state.vocabProgress).length;
  const vocabMastered = Object.values(state.vocabProgress).filter((v) => v.mastered).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{tr(lang, 'Analytics & Progress', 'Tahlil va Natijalar')}</h1>
        <p className="text-sm text-slate-400">
          {tr(lang, 'Honest metrics computed strictly from your recorded tasks, study sessions, and drills.', 'Faqat haqiqiy qayd etilgan ma’lumotlar asosida.')}
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="os-card p-5">
          <div className="text-xs text-slate-400">{tr(lang, 'Tasks Completed', 'Bajarilgan vazifalar')}</div>
          <div className="text-3xl font-bold text-white mt-1">{totalDone}</div>
          <div className="text-xs text-slate-500 mt-0.5">/ {state.tasks.length} total</div>
        </div>
        <div className="os-card p-5">
          <div className="text-xs text-slate-400">{tr(lang, 'Focus Hours', 'Fokus soatlari')}</div>
          <div className="text-3xl font-bold text-[var(--accent)] mt-1">{totalFocusHours}h</div>
          <div className="text-xs text-slate-500 mt-0.5">{state.studySessions.length} sessions</div>
        </div>
        <div className="os-card p-5">
          <div className="text-xs text-slate-400">{tr(lang, 'Vocab Practiced', 'Mashq qilingan so‘zlar')}</div>
          <div className="text-3xl font-bold text-emerald-400 mt-1">{vocabPracticed}</div>
          <div className="text-xs text-slate-500 mt-0.5">{vocabMastered} mastered</div>
        </div>
        <div className="os-card p-5">
          <div className="text-xs text-slate-400">{tr(lang, 'Current Streak', 'Joriy seriya')}</div>
          <div className="text-3xl font-bold text-amber-400 mt-1">{state.profile.streakDays}d</div>
          <div className="text-xs text-slate-500 mt-0.5">Lvl {state.profile.level} · {state.profile.xp} XP</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="os-card p-5">
          <h3 className="text-sm font-semibold text-white mb-3">{tr(lang, '14-Day Task Completion', '14 kunlik bajarilgan vazifalar')}</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last14}>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(148,163,184,0.2)', borderRadius: 8 }} />
                <Bar dataKey="tasks" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="os-card p-5">
          <h3 className="text-sm font-semibold text-white mb-3">{tr(lang, '14-Day Focus Hours', '14 kunlik fokus soatlari')}</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={last14}>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(148,163,184,0.2)', borderRadius: 8 }} />
                <Line type="monotone" dataKey="focusHours" stroke="#34d399" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="os-card p-5">
          <h3 className="text-sm font-semibold text-white mb-3">{tr(lang, 'SAT Math vs RW (Practice Estimates)', 'SAT Math va RW')}</h3>
          {satData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-400">
              {tr(lang, 'Take your SAT diagnostic in SAT Center to populate this chart.', 'Grafik uchun SAT diagnostika topshiring.')}
            </div>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={satData}>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis domain={[200, 800]} stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(148,163,184,0.2)', borderRadius: 8 }} />
                  <Bar dataKey="RW" fill="#818cf8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Math" fill="#34d399" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="os-card p-5">
          <h3 className="text-sm font-semibold text-white mb-3">{tr(lang, 'Habit Check-ins Count', 'Odatlar bajarilish soni')}</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={habitData} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={11} allowDecimals={false} />
                <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={10} width={110} />
                <Tooltip contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(148,163,184,0.2)', borderRadius: 8 }} />
                <Bar dataKey="days" fill="#fbbf24" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Achievements / Badges */}
      <div className="os-card p-5 space-y-3">
        <h3 className="text-base font-semibold text-white">{tr(lang, 'Life RPG Badges & Achievements', 'Nishonlar va Yutuqlar')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BADGE_DEFS.map((b) => {
            const earned = state.profile.badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-lg border p-3.5 ${
                  earned ? 'border-amber-400/50 bg-amber-500/10' : 'border-[var(--border)] bg-slate-950/50 opacity-55'
                }`}
              >
                <div className={`text-sm font-semibold ${earned ? 'text-amber-300' : 'text-slate-400'}`}>
                  {lang === 'uz' ? b.labelUz : b.labelEn}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{lang === 'uz' ? b.descUz : b.descEn}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
