import React, { useMemo, useState } from 'react';
import { Bell, BellOff, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language, TaskCategory, TaskItem } from '../../types/focus';
import { addDays } from '../../lib/focusStore';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface CalendarViewProps {
  tasks: TaskItem[];
  lang: Language;
  notificationsEnabled: boolean;
  onRescheduleTask: (taskId: string, newDate: string) => void;
  onToggleNotifications: (enabled: boolean) => void;
  onToggleTaskDone: (taskId: string) => void;
}

const CAT_COLORS: Record<TaskCategory, string> = {
  SAT: 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200',
  English: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200',
  Education: 'bg-sky-500/20 border-sky-400/50 text-sky-200',
  Health: 'bg-teal-500/20 border-teal-400/50 text-teal-200',
  Personal: 'bg-violet-500/20 border-violet-400/50 text-violet-200',
  Business: 'bg-amber-500/20 border-amber-400/50 text-amber-200',
  Reading: 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200',
  Exercise: 'bg-rose-500/20 border-rose-400/50 text-rose-200',
  Other: 'bg-slate-500/20 border-slate-400/50 text-slate-200',
};

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  lang,
  notificationsEnabled,
  onRescheduleTask,
  onToggleNotifications,
  onToggleTaskDone,
}) => {
  const [mode, setMode] = useState<'day' | 'week' | 'month' | 'year'>('month');
  const today = todayInTashkent();
  const [cursor, setCursor] = useState(today);
  const [dragTaskId, setDragTaskId] = useState<string | null>(null);
  const [notifMsg, setNotifMsg] = useState('');

  const handleToggleNotif = async () => {
    if (notificationsEnabled) {
      onToggleNotifications(false);
      setNotifMsg(tr(lang, 'Browser reminders paused.', 'Eslatmalar to‘xtatildi.'));
      return;
    }
    if (typeof Notification === 'undefined') {
      setNotifMsg(tr(lang, 'Notifications not supported in this browser.', 'Brauzer bildirishnomalarni qo‘llab-quvvatlamaydi.'));
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      onToggleNotifications(true);
      setNotifMsg(tr(lang, 'Reminders enabled for Asia/Tashkent schedule!', 'Eslatmalar yoqildi!'));
    } else {
      setNotifMsg(tr(lang, 'Permission declined. Enable notifications in browser settings.', 'Ruxsat berilmadi.'));
    }
  };

  const monthMatrix = useMemo(() => {
    const [y, m] = cursor.split('-').map(Number);
    const first = new Date(Date.UTC(y, m - 1, 1));
    const startDow = (first.getUTCDay() + 6) % 7; // Mon=0
    const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const cells: Array<{ dateKey: string; inMonth: boolean }> = [];
    for (let i = -startDow; i < 42 - startDow; i++) {
      const d = new Date(Date.UTC(y, m - 1, 1 + i));
      cells.push({
        dateKey: d.toISOString().slice(0, 10),
        inMonth: i >= 0 && i < daysInMonth,
      });
    }
    return cells;
  }, [cursor]);

  const weekDates = useMemo(() => {
    const d = new Date(cursor + 'T00:00:00Z');
    const dow = (d.getUTCDay() + 6) % 7;
    const mon = addDays(cursor, -dow);
    return Array.from({ length: 7 }, (_, i) => addDays(mon, i));
  }, [cursor]);

  const shiftCursor = (dir: -1 | 1) => {
    if (mode === 'day') setCursor(addDays(cursor, dir));
    else if (mode === 'week') setCursor(addDays(cursor, dir * 7));
    else if (mode === 'month') {
      const [y, m] = cursor.split('-').map(Number);
      const next = new Date(Date.UTC(y, m - 1 + dir, 1));
      setCursor(next.toISOString().slice(0, 10));
    } else {
      const [y, m] = cursor.split('-').map(Number);
      setCursor(`${y + dir}-${String(m).padStart(2, '0')}-01`);
    }
  };

  const tasksByDate = useMemo(() => {
    const map: Record<string, TaskItem[]> = {};
    tasks.forEach((t) => {
      if (!map[t.deadline]) map[t.deadline] = [];
      map[t.deadline].push(t);
    });
    return map;
  }, [tasks]);

  const yearMonths = useMemo(() => {
    const y = Number(cursor.slice(0, 4));
    return Array.from({ length: 12 }, (_, idx) => {
      const prefix = `${y}-${String(idx + 1).padStart(2, '0')}`;
      const monthTasks = tasks.filter((t) => t.deadline.startsWith(prefix));
      return {
        label: new Date(Date.UTC(y, idx, 1)).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
        prefix,
        total: monthTasks.length,
        done: monthTasks.filter((t) => t.status === 'done').length,
      };
    });
  }, [cursor, tasks]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{tr(lang, 'Calendar & Reminders', 'Taqvim va Eslatmalar')}</h1>
          <p className="text-sm text-slate-400">
            {tr(lang, 'Asia/Tashkent · Drag any task onto another day to reschedule.', 'Asia/Tashkent · Muddatni o‘zgartirish uchun vazifani boshqa kunga suring.')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleNotif}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 hover:bg-white/10 text-xs text-slate-200"
          >
            {notificationsEnabled ? <Bell className="w-3.5 h-3.5 text-emerald-400" /> : <BellOff className="w-3.5 h-3.5" />}
            {notificationsEnabled ? tr(lang, 'Reminders On', 'Eslatma yoqilgan') : tr(lang, 'Enable Reminders', 'Eslatma yoqish')}
          </button>

          <div className="flex rounded-lg border border-[var(--border)] overflow-hidden text-xs">
            {(['day', 'week', 'month', 'year'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 capitalize ${mode === m ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {notifMsg && <div className="text-xs text-emerald-300">{notifMsg}</div>}

      {/* Navigation */}
      <div className="os-card p-3 flex items-center justify-between">
        <button type="button" onClick={() => shiftCursor(-1)} className="p-1.5 rounded hover:bg-white/10 text-slate-300">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <span className="font-semibold text-white font-mono">
            {mode === 'year' ? cursor.slice(0, 4) : mode === 'month' ? cursor.slice(0, 7) : cursor}
          </span>
          <button type="button" onClick={() => setCursor(today)} className="text-xs text-[var(--accent)] hover:underline">
            {tr(lang, 'Today', 'Bugun')}
          </button>
        </div>
        <button type="button" onClick={() => shiftCursor(1)} className="p-1.5 rounded hover:bg-white/10 text-slate-300">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {mode === 'month' && (
        <div className="os-card p-3 overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-7 gap-1 mb-2 text-[11px] font-mono text-slate-400 text-center">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <div key={d}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {monthMatrix.map((cell) => {
                const dayTasks = tasksByDate[cell.dateKey] || [];
                const isToday = cell.dateKey === today;
                return (
                  <div
                    key={cell.dateKey}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragTaskId) {
                        onRescheduleTask(dragTaskId, cell.dateKey);
                        setDragTaskId(null);
                      }
                    }}
                    className={`min-h-[96px] rounded-lg border p-1.5 space-y-1 ${
                      isToday
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : cell.inMonth
                        ? 'border-[var(--border)] bg-slate-950/50'
                        : 'border-[var(--border)]/40 bg-slate-950/20 opacity-45'
                    }`}
                  >
                    <div className="text-[11px] font-mono text-slate-300">{cell.dateKey.slice(8)}</div>
                    {dayTasks.slice(0, 3).map((t) => (
                      <div
                        key={t.id}
                        draggable
                        onDragStart={() => setDragTaskId(t.id)}
                        onClick={() => onToggleTaskDone(t.id)}
                        title={t.title}
                        className={`cursor-grab text-[11px] px-1.5 py-0.5 rounded border truncate ${CAT_COLORS[t.category]} ${
                          t.status === 'done' ? 'line-through opacity-50' : ''
                        }`}
                      >
                        {t.startTime ? `${t.startTime} ` : ''}{t.title}
                      </div>
                    ))}
                    {dayTasks.length > 3 && (
                      <div className="text-[10px] text-slate-400">+{dayTasks.length - 3} more</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mode === 'week' && (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-2.5">
          {weekDates.map((dk) => {
            const list = (tasksByDate[dk] || []).sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
            return (
              <div
                key={dk}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragTaskId) {
                    onRescheduleTask(dragTaskId, dk);
                    setDragTaskId(null);
                  }
                }}
                className={`os-card p-3 space-y-2 min-h-[220px] ${dk === today ? 'border-[var(--accent)]' : ''}`}
              >
                <div className="text-xs font-mono text-slate-300 font-semibold">{dk.slice(5)}</div>
                {list.map((t) => (
                  <div
                    key={t.id}
                    draggable
                    onDragStart={() => setDragTaskId(t.id)}
                    onClick={() => onToggleTaskDone(t.id)}
                    className={`cursor-grab rounded-md border p-2 text-xs ${CAT_COLORS[t.category]} ${
                      t.status === 'done' ? 'line-through opacity-50' : ''
                    }`}
                  >
                    <div className="font-mono text-[10px] opacity-80">{t.startTime || 'Flexible'}</div>
                    <div className="font-medium mt-0.5">{t.title}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {mode === 'day' && (
        <div className="os-card p-5 space-y-3">
          <h3 className="text-base font-semibold text-white font-mono">{cursor}</h3>
          {(tasksByDate[cursor] || []).length === 0 ? (
            <p className="text-sm text-slate-400">{tr(lang, 'No tasks scheduled for this date.', 'Bu sanaga vazifa belgilanmagan.')}</p>
          ) : (
            (tasksByDate[cursor] || [])
              .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''))
              .map((t) => (
                <div
                  key={t.id}
                  onClick={() => onToggleTaskDone(t.id)}
                  className={`cursor-pointer rounded-lg border p-3.5 flex items-center justify-between ${CAT_COLORS[t.category]}`}
                >
                  <div>
                    <div className={`font-semibold text-sm ${t.status === 'done' ? 'line-through opacity-60' : ''}`}>
                      {t.title}
                    </div>
                    <div className="text-xs opacity-80 font-mono mt-0.5">
                      {t.startTime || '--:--'} · {t.estimatedMinutes} min · {t.priority}
                    </div>
                  </div>
                  <span className="text-xs font-mono">{t.status}</span>
                </div>
              ))
          )}
        </div>
      )}

      {mode === 'year' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {yearMonths.map((ym) => (
            <button
              key={ym.prefix}
              type="button"
              onClick={() => {
                setCursor(`${ym.prefix}-01`);
                setMode('month');
              }}
              className="os-card p-4 text-left hover:border-[var(--accent)] transition"
            >
              <div className="text-base font-semibold text-white">{ym.label}</div>
              <div className="text-xs text-slate-400 font-mono mt-1">
                {ym.done}/{ym.total} {tr(lang, 'completed', 'bajarilgan')}
              </div>
              <div className="h-1.5 rounded-full bg-slate-900 mt-3 overflow-hidden">
                <div
                  className="h-full bg-[var(--accent)]"
                  style={{ width: `${ym.total > 0 ? Math.round((ym.done / ym.total) * 100) : 0}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
