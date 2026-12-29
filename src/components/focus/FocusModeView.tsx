import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { FocusState, StudySession, TaskItem } from '../../types/focus';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface FocusModeViewProps {
  state: FocusState;
  initialTaskId?: string | null;
  onCompleteSession: (session: StudySession, markTaskDone: boolean) => void;
}

export const FocusModeView: React.FC<FocusModeViewProps> = ({
  state,
  initialTaskId,
  onCompleteSession,
}) => {
  const lang = state.profile.language;
  const openTasks = state.tasks.filter((t) => t.status !== 'done');
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    initialTaskId || openTasks[0]?.id || ''
  );
  const [workMinutes, setWorkMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [phase, setPhase] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [zen, setZen] = useState(false);
  const [customMin, setCustomMin] = useState(40);

  useEffect(() => {
    if (initialTaskId) setSelectedTaskId(initialTaskId);
  }, [initialTaskId]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (phase === 'focus') {
            const task = state.tasks.find((t) => t.id === selectedTaskId);
            onCompleteSession(
              {
                id: `ses_${Date.now()}`,
                taskId: task?.id,
                taskTitle: task?.title || 'Deep Focus Session',
                category: task?.category || 'Personal',
                plannedMinutes: workMinutes,
                actualMinutes: workMinutes,
                dateKey: todayInTashkent(),
                completedAt: new Date().toISOString(),
              },
              false
            );
            setPhase('break');
            return breakMinutes * 60;
          } else {
            setPhase('focus');
            return workMinutes * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase, workMinutes, breakMinutes, selectedTaskId, state.tasks, onCompleteSession]);

  const applyPreset = (w: number, b: number) => {
    setRunning(false);
    setPhase('focus');
    setWorkMinutes(w);
    setBreakMinutes(b);
    setSecondsLeft(w * 60);
  };

  const totalDuration = (phase === 'focus' ? workMinutes : breakMinutes) * 60;
  const pct = totalDuration > 0 ? ((totalDuration - secondsLeft) / totalDuration) * 100 : 0;
  const activeTask: TaskItem | undefined = state.tasks.find((t) => t.id === selectedTaskId);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const handleFinishEarly = (markDone: boolean) => {
    setRunning(false);
    const elapsedMins = Math.max(1, Math.round((totalDuration - secondsLeft) / 60));
    onCompleteSession(
      {
        id: `ses_${Date.now()}`,
        taskId: activeTask?.id,
        taskTitle: activeTask?.title || 'Focus Session',
        category: activeTask?.category || 'Personal',
        plannedMinutes: workMinutes,
        actualMinutes: elapsedMins,
        dateKey: todayInTashkent(),
        completedAt: new Date().toISOString(),
      },
      markDone
    );
    setSecondsLeft(workMinutes * 60);
    setPhase('focus');
  };

  const totalFocusMins = state.studySessions.reduce((a, b) => a + b.actualMinutes, 0);

  return (
    <div className={zen ? 'fixed inset-0 z-50 bg-[#050810] flex flex-col items-center justify-center p-6' : 'space-y-6'}>
      {!zen && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">{tr(lang, 'Pomodoro & Deep Focus Mode', 'Pomodoro va Chuqur Fokus')}</h1>
            <p className="text-sm text-slate-400">
              {state.studySessions.length} {tr(lang, 'sessions logged', 'sessiya')} · {(totalFocusMins / 60).toFixed(1)} {tr(lang, 'total hours', 'jami soat')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setZen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 text-xs text-slate-200 hover:bg-white/10"
          >
            <Maximize2 className="w-3.5 h-3.5" /> {tr(lang, 'Distraction-Free Mode', 'To‘liq ekran rejimi')}
          </button>
        </div>
      )}

      <div className={`${zen ? 'w-full max-w-xl' : 'os-card p-6 sm:p-8'} flex flex-col items-center text-center space-y-6`}>
        {zen && (
          <button
            type="button"
            onClick={() => setZen(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs text-slate-300 hover:text-white self-end"
          >
            <Minimize2 className="w-3.5 h-3.5" /> {tr(lang, 'Exit Focus', 'Chiqish')}
          </button>
        )}

        {/* Presets */}
        <div className="flex flex-wrap justify-center gap-2 text-xs">
          <button type="button" onClick={() => applyPreset(25, 5)} className={`px-3 py-1.5 rounded-lg border ${workMinutes === 25 ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] text-slate-300'}`}>
            25 / 5
          </button>
          <button type="button" onClick={() => applyPreset(50, 10)} className={`px-3 py-1.5 rounded-lg border ${workMinutes === 50 ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] text-slate-300'}`}>
            50 / 10
          </button>
          <div className="flex items-center gap-1">
            <input
              type="number"
              min={5}
              max={120}
              value={customMin}
              onChange={(e) => setCustomMin(Number(e.target.value))}
              className="w-14 rounded-lg border border-[var(--border)] bg-slate-950/70 px-2 py-1 text-center text-white"
            />
            <button type="button" onClick={() => applyPreset(Math.max(5, customMin), 5)} className="px-2.5 py-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-white">
              Set
            </button>
          </div>
        </div>

        {/* Active Task selector */}
        <select
          value={selectedTaskId}
          onChange={(e) => setSelectedTaskId(e.target.value)}
          className="max-w-md w-full rounded-lg border border-[var(--border)] bg-slate-950/80 px-3 py-2 text-sm text-white text-center"
        >
          <option value="">{tr(lang, 'Open Study Session (no linked task)', 'Umumiy fokus sessiyasi')}</option>
          {openTasks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title} ({t.estimatedMinutes}m)
            </option>
          ))}
        </select>

        {/* Progress Ring */}
        <div className="relative w-60 h-60 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" stroke="rgba(148,163,184,0.14)" strokeWidth="6" fill="none" />
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke={phase === 'break' ? '#34d399' : 'var(--accent)'}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={2 * Math.PI * 52 * (1 - pct / 100)}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
              {phase === 'break' ? tr(lang, 'Break', 'Tanaffus') : tr(lang, 'Focus', 'Fokus')}
            </div>
            <div className="text-5xl font-bold font-mono text-white mt-1">
              {mm}:{ss}
            </div>
            {activeTask && <div className="text-xs text-slate-400 mt-2 max-w-[160px] truncate">{activeTask.title}</div>}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--accent)] hover:opacity-90 text-white font-semibold"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? tr(lang, 'Pause', 'Pauza') : tr(lang, 'Start', 'Boshlash')}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft((phase === 'focus' ? workMinutes : breakMinutes) * 60);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border)] text-slate-200 hover:bg-white/5"
          >
            <RotateCcw className="w-4 h-4" /> {tr(lang, 'Reset', 'Qayta')}
          </button>
          <button
            type="button"
            onClick={() => handleFinishEarly(Boolean(activeTask))}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 text-sm"
          >
            <CheckCircle2 className="w-4 h-4" /> {tr(lang, 'Complete & Log', 'Yakunlash')}
          </button>
        </div>
      </div>

      {!zen && (
        <div className="os-card p-5 space-y-3">
          <h3 className="text-base font-semibold text-white">{tr(lang, 'Session History', 'Sessiyalar tarixi')}</h3>
          {state.studySessions.length === 0 ? (
            <p className="text-xs text-slate-400">{tr(lang, 'Complete your first focus block to record progress.', 'Birinchi fokus blokini yakunlang.')}</p>
          ) : (
            <div className="space-y-2">
              {state.studySessions.slice(0, 10).map((s) => (
                <div key={s.id} className="flex items-center justify-between text-xs rounded-lg border border-[var(--border)] bg-slate-950/60 px-3 py-2">
                  <div>
                    <div className="text-slate-100 font-medium">{s.taskTitle}</div>
                    <div className="text-slate-500 font-mono">{s.dateKey} · {s.category}</div>
                  </div>
                  <div className="font-mono text-emerald-300">{s.actualMinutes} min</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
