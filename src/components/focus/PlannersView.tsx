import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Plus,
  RefreshCw,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import {
  DailyReviewEntry,
  FocusState,
  GoalHorizon,
  GoalItem,
  PriorityLevel,
  StudyBlock,
  TaskCategory,
  TaskItem,
} from '../../types/focus';
import { ResourceLinksEditor } from '../ResourceLinksEditor';
import { addDays, xpForPriority } from '../../lib/focusStore';
import {
  breakdownGoalWithAI,
  generateDailyPlan,
  generateReviewReportAI,
} from '../../lib/focusApi';
import { sanitizeExternalUrl } from '../../lib/resources';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface PlannersViewProps {
  view: 'daily' | 'weekly' | 'monthly' | 'yearly';
  state: FocusState;
  onAddTask: (task: TaskItem) => void;
  onUpdateTask: (task: TaskItem) => void;
  onToggleTaskDone: (taskId: string) => void;
  onAddGoal: (goal: GoalItem) => void;
  onUpdateGoal: (goal: GoalItem) => void;
  onDeleteGoal: (id: string) => void;
  onSaveReview: (entry: DailyReviewEntry) => void;
  onUpdateStudyBlocks: (blocks: StudyBlock[]) => void;
}

export const PlannersView: React.FC<PlannersViewProps> = ({
  view,
  state,
  onAddTask,
  onUpdateTask,
  onToggleTaskDone,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
  onSaveReview,
  onUpdateStudyBlocks,
}) => {
  const lang = state.profile.language;
  const today = todayInTashkent();

  // AI daily plan generator state
  const [planBusy, setPlanBusy] = useState(false);
  const [planPreview, setPlanPreview] = useState<{
    summary: string;
    overloadWarning: string;
    procrastinationTip: string;
    tasks: Array<{
      title: string;
      description: string;
      whyNow: string;
      category: string;
      priority: string;
      startTime: string;
      estimatedMinutes: number;
      resourceTitle?: string;
      resourceUrl?: string;
    }>;
  } | null>(null);

  // Weekly reschedule confirm state
  const [showRescheduleConfirm, setShowRescheduleConfirm] = useState(false);
  const unfinishedPast = useMemo(
    () => state.tasks.filter((t) => t.status !== 'done' && t.deadline < today),
    [state.tasks, today]
  );

  // Daily/Weekly 6-question review state
  const [accomplished, setAccomplished] = useState('');
  const [unfinished, setUnfinished] = useState('');
  const [difficult, setDifficult] = useState('');
  const [learned, setLearned] = useState('');
  const [rating, setRating] = useState(7);
  const [improve, setImprove] = useState('');
  const [reviewBusy, setReviewBusy] = useState(false);
  const [latestReport, setLatestReport] = useState('');

  // Goal creation state
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalHorizon, setGoalHorizon] = useState<GoalHorizon>('yearly');
  const [goalCat, setGoalCat] = useState<TaskCategory>('SAT');
  const [goalPrio, setGoalPrio] = useState<PriorityLevel>('high');
  const [goalDeadline, setGoalDeadline] = useState('2027-03-06');
  const [breakingGoalId, setBreakingGoalId] = useState<string | null>(null);

  // Study block edit state
  const [editingBlocks, setEditingBlocks] = useState(false);

  const handleGenerateDailyPlan = async () => {
    setPlanBusy(true);
    try {
      const weak = state.satResults[0]?.weakSkills?.join(', ') || 'Unassessed (needs diagnostic)';
      const unfinishedStr = state.tasks
        .filter((t) => t.status !== 'done' && t.deadline <= today)
        .map((t) => t.title)
        .slice(0, 6)
        .join('; ');
      const goalsStr = state.goals.map((g) => `${g.horizon}: ${g.title}`).slice(0, 5).join('; ');
      const res = await generateDailyPlan({
        language: lang,
        availableHours: state.profile.availableStudyHours,
        weakAreas: weak,
        unfinishedTasks: unfinishedStr || 'None',
        goals: goalsStr,
        startTime: state.profile.studyBlocks[0]?.start || '07:00',
      });
      setPlanPreview(res);
    } catch {
      setPlanPreview({
        summary: tr(lang, 'Could not reach AI right now. Try again shortly.', 'Hozir AI bilan bog‘lanib bo‘lmadi.'),
        overloadWarning: '',
        procrastinationTip: '',
        tasks: [],
      });
    } finally {
      setPlanBusy(false);
    }
  };

  const acceptPlanTasks = () => {
    if (!planPreview) return;
    const now = new Date().toISOString();
    planPreview.tasks.forEach((pt, idx) => {
      const safeUrl = pt.resourceUrl ? sanitizeExternalUrl(pt.resourceUrl) : null;
      const prio: PriorityLevel = ['critical', 'high', 'medium', 'low'].includes(pt.priority)
        ? (pt.priority as PriorityLevel)
        : 'medium';
      const cat: TaskCategory = ['SAT', 'English', 'Education', 'Health', 'Personal', 'Business', 'Reading', 'Exercise', 'Other'].includes(pt.category)
        ? (pt.category as TaskCategory)
        : 'SAT';
      onAddTask({
        id: `task_ai_${Date.now()}_${idx}`,
        title: pt.title,
        description: `${pt.description}${pt.whyNow ? ` — ${pt.whyNow}` : ''}`,
        category: cat,
        priority: prio,
        deadline: today,
        startTime: pt.startTime || '09:00',
        estimatedMinutes: pt.estimatedMinutes || 30,
        actualMinutes: 0,
        status: 'todo',
        recurring: 'none',
        subtasks: [],
        attachments: [],
        notes: pt.whyNow || '',
        resources: safeUrl
          ? [
              {
                id: `res_plan_${Date.now()}_${idx}`,
                title: pt.resourceTitle || 'Recommended Resource',
                url: safeUrl,
                type: 'website',
                description: pt.whyNow || '',
                completed: false,
                aiRecommended: true,
                createdAt: now,
              },
            ]
          : [],
        xpReward: xpForPriority(prio),
        order: state.tasks.length + idx,
        createdAt: now,
        updatedAt: now,
      });
    });
    setPlanPreview(null);
  };

  const handleReschedulePast = () => {
    unfinishedPast.forEach((t) =>
      onUpdateTask({
        ...t,
        deadline: today,
        status: 'todo',
        updatedAt: new Date().toISOString(),
      })
    );
    setShowRescheduleConfirm(false);
  };

  const handleSubmitReview = async (kind: 'daily' | 'weekly') => {
    setReviewBusy(true);
    try {
      const done = state.tasks.filter((t) => t.status === 'done').length;
      const stats = `Completed total tasks: ${done}/${state.tasks.length}. Streak: ${state.profile.streakDays}d. Focus sessions: ${state.studySessions.length}. Recent moods: ${state.moods.slice(0, 5).map((m) => m.mood).join(', ') || 'none'}.`;
      const reflection = `1. Accomplished: ${accomplished}\n2. Unfinished: ${unfinished}\n3. Difficult: ${difficult}\n4. Learned: ${learned}\n5. Rating: ${rating}/10\n6. Improve tomorrow: ${improve}`;
      const res = await generateReviewReportAI({ kind, language: lang, stats, reflection });
      setLatestReport(res.report);
      onSaveReview({
        id: `rev_${Date.now()}`,
        kind,
        dateKey: today,
        accomplished,
        unfinished,
        difficult,
        learned,
        productivityRating: rating,
        improveTomorrow: improve,
        aiReport: res.report,
        createdAt: new Date().toISOString(),
      });
    } catch {
      setLatestReport(tr(lang, 'Review saved locally. AI summary unavailable right now.', 'Sharh saqlandi.'));
    } finally {
      setReviewBusy(false);
    }
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    const now = new Date().toISOString();
    onAddGoal({
      id: `goal_${Date.now()}`,
      title: goalTitle.trim(),
      description: goalDesc.trim(),
      horizon: goalHorizon,
      category: goalCat,
      priority: goalPrio,
      deadline: goalDeadline,
      progress: 0,
      milestones: [],
      subtasks: [],
      notes: '',
      status: 'active',
      resources: [],
      createdAt: now,
      updatedAt: now,
    });
    setGoalTitle('');
    setGoalDesc('');
  };

  const handleBreakdownGoal = async (g: GoalItem) => {
    setBreakingGoalId(g.id);
    try {
      const res = await breakdownGoalWithAI({
        title: g.title,
        description: g.description,
        horizon: g.horizon,
        deadline: g.deadline,
        language: lang,
      });
      const newMilestones = (res.milestones || []).map((m, i) => ({
        id: `ms_ai_${Date.now()}_${i}`,
        title: `${m.title} (${m.horizon})`,
        done: false,
      }));
      onUpdateGoal({
        ...g,
        milestones: [...g.milestones, ...newMilestones],
        notes: res.rationale ? `${g.notes}\n${res.rationale}`.trim() : g.notes,
        updatedAt: new Date().toISOString(),
      });
      const now = new Date().toISOString();
      (res.dailyTasks || []).slice(0, 3).forEach((dt, i) => {
        const prio: PriorityLevel = ['critical', 'high', 'medium', 'low'].includes(dt.priority)
          ? (dt.priority as PriorityLevel)
          : 'medium';
        onAddTask({
          id: `task_gb_${Date.now()}_${i}`,
          title: dt.title,
          description: `Generated from goal: ${g.title}`,
          category: g.category,
          priority: prio,
          deadline: today,
          estimatedMinutes: dt.estimatedMinutes || 30,
          actualMinutes: 0,
          status: 'todo',
          recurring: 'none',
          subtasks: [],
          attachments: [],
          notes: '',
          resources: [],
          goalId: g.id,
          xpReward: xpForPriority(prio),
          order: state.tasks.length + i,
          createdAt: now,
          updatedAt: now,
        });
      });
    } finally {
      setBreakingGoalId(null);
    }
  };

  const reviewForm = (kind: 'daily' | 'weekly') => (
    <div className="os-card p-5 space-y-3">
      <h3 className="text-base font-semibold text-white">
        {kind === 'daily'
          ? tr(lang, 'AI Daily Review (6 Questions)', 'AI Kunlik Tahlil (6 savol)')
          : tr(lang, 'AI Weekly Review (6 Questions)', 'AI Haftalik Tahlil (6 savol)')}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <input value={accomplished} onChange={(e) => setAccomplished(e.target.value)} placeholder={tr(lang, '1. What did I accomplish?', '1. Nimalarga erishdim?')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
        <input value={unfinished} onChange={(e) => setUnfinished(e.target.value)} placeholder={tr(lang, '2. What stayed unfinished?', '2. Nimalar tugallanmay qoldi?')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
        <input value={difficult} onChange={(e) => setDifficult(e.target.value)} placeholder={tr(lang, '3. What was difficult?', '3. Nima qiyin bo‘ldi?')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
        <input value={learned} onChange={(e) => setLearned(e.target.value)} placeholder={tr(lang, '4. What did I learn?', '4. Nima o‘rgandim?')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
        <label className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-slate-200">
          <span className="shrink-0 text-xs">{tr(lang, '5. Productivity (1–10)', '5. Samaradorlik')}</span>
          <input type="range" min={1} max={10} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="flex-1" />
          <span className="font-mono font-bold text-[var(--accent)]">{rating}</span>
        </label>
        <input value={improve} onChange={(e) => setImprove(e.target.value)} placeholder={tr(lang, '6. What will I improve next?', '6. Ertaga nimani yaxshilayman?')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
      </div>
      <button
        type="button"
        onClick={() => handleSubmitReview(kind)}
        disabled={reviewBusy}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50"
      >
        <Sparkles className="w-4 h-4" />
        {reviewBusy ? tr(lang, 'Generating report…', 'Hisobot tayyorlanmoqda…') : tr(lang, 'Generate AI Review Report', 'AI Hisobot yaratish')}
      </button>
      {latestReport && (
        <div className="rounded-lg border border-[var(--border)] bg-slate-950/70 p-4 text-sm text-slate-200 whitespace-pre-line leading-relaxed">
          {latestReport}
        </div>
      )}
    </div>
  );

  if (view === 'daily') {
    const todayTasks = state.tasks.filter((t) => t.deadline === today);
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">{tr(lang, 'Daily Planner & Study Rhythm', 'Kunlik Reja va Dars Jadvali')}</h1>
            <p className="text-sm text-slate-400">
              {today} · {tr(lang, 'Default 07:00–10:30 Digital SAT & English routine (editable)', 'Standart 07:00–10:30 SAT & Ingliz tili jadvali')}
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerateDailyPlan}
            disabled={planBusy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {planBusy ? tr(lang, 'Planning…', 'Rejalashtirilmoqda…') : tr(lang, 'AI Generate Daily Plan', 'AI Kunlik Reja tuzish')}
          </button>
        </div>

        {/* AI Plan preview (asks confirmation before adding) */}
        {planPreview && (
          <div className="os-card p-5 space-y-3 border border-[var(--accent)]/50">
            <div className="text-sm font-semibold text-white">{planPreview.summary}</div>
            {planPreview.overloadWarning && <div className="text-xs text-amber-300">Warning: {planPreview.overloadWarning}</div>}
            {planPreview.procrastinationTip && <div className="text-xs text-slate-300">{planPreview.procrastinationTip}</div>}
            <div className="space-y-2">
              {planPreview.tasks.map((pt, i) => (
                <div key={i} className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3 text-sm">
                  <div className="flex justify-between font-medium text-white">
                    <span>{pt.title}</span>
                    <span className="font-mono text-xs text-slate-400">{pt.startTime} · {pt.estimatedMinutes}m</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{pt.whyNow || pt.description}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPlanPreview(null)} className="px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5 rounded-md">
                {tr(lang, 'Dismiss', 'Yopish')}
              </button>
              {planPreview.tasks.length > 0 && (
                <button type="button" onClick={acceptPlanTasks} className="px-4 py-1.5 text-xs font-medium bg-[var(--accent)] text-white rounded-md">
                  {tr(lang, `Add ${planPreview.tasks.length} Tasks to Today`, `${planPreview.tasks.length} ta vazifani qo‘shish`)}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Default editable 07:00–10:30 SAT Schedule */}
        <div className="os-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[var(--accent)]" />
              <h2 className="text-base font-semibold text-white">
                {tr(lang, 'Structured Morning Study Blocks (3h 30m)', 'Ertalabki dars bloklari (3 soat 30 daqiqa)')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setEditingBlocks((e) => !e)}
              className="text-xs text-[var(--accent)] hover:underline"
            >
              {editingBlocks ? tr(lang, 'Done Editing', 'Tayyor') : tr(lang, 'Edit Times', 'Vaqtlarni tahrirlash')}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {state.profile.studyBlocks.map((b, idx) => (
              <div
                key={b.id}
                className={`rounded-lg border p-3 ${
                  b.kind === 'break'
                    ? 'border-emerald-500/30 bg-emerald-500/10'
                    : 'border-[var(--border)] bg-slate-950/60'
                }`}
              >
                {editingBlocks ? (
                  <div className="flex flex-wrap gap-2 items-center">
                    <input
                      type="time"
                      value={b.start}
                      onChange={(e) => {
                        const copy = [...state.profile.studyBlocks];
                        copy[idx] = { ...b, start: e.target.value };
                        onUpdateStudyBlocks(copy);
                      }}
                      className="rounded border border-[var(--border)] bg-slate-900 px-2 py-1 text-xs text-white"
                    />
                    <input
                      type="time"
                      value={b.end}
                      onChange={(e) => {
                        const copy = [...state.profile.studyBlocks];
                        copy[idx] = { ...b, end: e.target.value };
                        onUpdateStudyBlocks(copy);
                      }}
                      className="rounded border border-[var(--border)] bg-slate-900 px-2 py-1 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) => {
                        const copy = [...state.profile.studyBlocks];
                        copy[idx] = { ...b, title: e.target.value };
                        onUpdateStudyBlocks(copy);
                      }}
                      className="flex-1 min-w-[140px] rounded border border-[var(--border)] bg-slate-900 px-2 py-1 text-xs text-white"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-medium text-white">{b.title}</div>
                      <div className="text-xs font-mono text-slate-400">{b.start} – {b.end} · {b.category}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Today's checklist */}
        <div className="os-card p-5 space-y-2.5">
          <h3 className="text-base font-semibold text-white">{tr(lang, "Today's Checklist", 'Bugungi vazifalar')}</h3>
          {todayTasks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onToggleTaskDone(t.id)}
              className="w-full text-left flex items-center gap-3 rounded-lg border border-[var(--border)] bg-slate-950/55 px-3 py-2.5 hover:border-[var(--accent)]"
            >
              {t.status === 'done' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-500" />}
              <span className={`text-sm flex-1 ${t.status === 'done' ? 'line-through text-slate-500' : 'text-slate-100'}`}>{t.title}</span>
              <span className="text-xs font-mono text-slate-400">{t.startTime || '--:--'} · {t.estimatedMinutes}m</span>
            </button>
          ))}
        </div>

        {reviewForm('daily')}
      </div>
    );
  }

  if (view === 'weekly') {
    const days = Array.from({ length: 7 }, (_, i) => addDays(today, i));
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">{tr(lang, 'Weekly Planner', 'Haftalik Reja')}</h1>
            <p className="text-sm text-slate-400">{tr(lang, 'Distribute priorities and review unfinished tasks safely.', 'Haftalik vazifalarni taqsimlang va tahlil qiling.')}</p>
          </div>
          {unfinishedPast.length > 0 && (
            <button
              type="button"
              onClick={() => setShowRescheduleConfirm(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-400/50 bg-amber-500/10 text-amber-200 text-xs font-medium"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {tr(lang, `Reschedule ${unfinishedPast.length} Overdue`, `${unfinishedPast.length} ta kechikkan vazifani ko‘chirish`)}
            </button>
          )}
        </div>

        {showRescheduleConfirm && (
          <div className="os-card p-4 border border-amber-400/40 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-amber-100">
              {tr(
                lang,
                `Move ${unfinishedPast.length} unfinished task(s) to today? No tasks will ever be deleted.`,
                `${unfinishedPast.length} ta tugallanmagan vazifani bugunga ko‘chirasizmi? Hech qaysi vazifa o‘chirilmaydi.`
              )}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowRescheduleConfirm(false)} className="px-3 py-1 text-xs text-slate-300">Cancel</button>
              <button type="button" onClick={handleReschedulePast} className="px-3 py-1 text-xs rounded bg-amber-500 text-slate-950 font-semibold">Confirm</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {days.map((dk) => {
            const list = state.tasks.filter((t) => t.deadline === dk);
            return (
              <div key={dk} className={`os-card p-4 space-y-2 ${dk === today ? 'border-[var(--accent)]' : ''}`}>
                <div className="text-xs font-mono text-slate-300 font-semibold">{dk === today ? `${dk} · Today` : dk}</div>
                {list.length === 0 ? (
                  <div className="text-xs text-slate-500">{tr(lang, 'Open day', 'Bo‘sh kun')}</div>
                ) : (
                  list.map((t) => (
                    <div key={t.id} className="text-xs rounded border border-[var(--border)] bg-slate-950/60 p-2">
                      <div className={t.status === 'done' ? 'line-through text-slate-500' : 'text-slate-100'}>{t.title}</div>
                      <div className="font-mono text-[10px] text-slate-400 mt-0.5">{t.estimatedMinutes}m · {t.category}</div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>

        <div className="os-card p-5 space-y-3">
          <h3 className="text-base font-semibold text-white">{tr(lang, 'Weekly Objectives', 'Haftalik maqsadlar')}</h3>
          {state.goals.filter((g) => g.horizon === 'weekly').map((g) => (
            <div key={g.id} className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3 flex justify-between items-center">
              <div>
                <div className="text-sm font-medium text-white">{g.title}</div>
                <div className="text-xs text-slate-400">{g.deadline} · {g.progress}%</div>
              </div>
            </div>
          ))}
        </div>

        {reviewForm('weekly')}
      </div>
    );
  }

  if (view === 'monthly') {
    const monthlyGoals = state.goals.filter((g) => g.horizon === 'monthly');
    const monthPrefix = today.slice(0, 7);
    const monthTasks = state.tasks.filter((t) => t.deadline.startsWith(monthPrefix));
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">{tr(lang, 'Monthly Planner', 'Oylik Reja')}</h1>
          <p className="text-sm text-slate-400">{monthPrefix} · {monthTasks.filter((t) => t.status === 'done').length}/{monthTasks.length} {tr(lang, 'tasks completed', 'vazifa bajarilgan')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {monthlyGoals.map((g) => (
            <div key={g.id} className="os-card p-5 space-y-3">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h3 className="text-base font-semibold text-white">{g.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{g.description}</p>
                </div>
                <span className="font-mono text-sm text-[var(--accent)]">{g.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-[var(--accent)]" style={{ width: `${g.progress}%` }} />
              </div>
              {g.milestones.map((ms) => (
                <label key={ms.id} className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ms.done}
                    onChange={() =>
                      onUpdateGoal({
                        ...g,
                        milestones: g.milestones.map((m) => (m.id === ms.id ? { ...m, done: !m.done } : m)),
                      })
                    }
                  />
                  <span className={ms.done ? 'line-through text-slate-500' : ''}>{ms.title}</span>
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Yearly & Life Goals view
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{tr(lang, 'Yearly & Life Goals', 'Yillik va Hayotiy Maqsadlar')}</h1>
        <p className="text-sm text-slate-400">
          {tr(
            lang,
            'Yearly → Monthly → Weekly → Daily connected hierarchy with AI goal breakdown.',
            'Yillik → Oylik → Haftalik → Kunlik bog‘langan maqsadlar tizimi.'
          )}
        </p>
      </div>

      {/* Add goal form */}
      <form onSubmit={handleCreateGoal} className="os-card p-5 space-y-3">
        <div className="text-sm font-semibold text-white flex items-center gap-2">
          <Target className="w-4 h-4 text-[var(--accent)]" /> {tr(lang, 'Create Long-Term Goal', 'Yangi maqsad qo‘shish')}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          <input required value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} placeholder={tr(lang, 'Goal title', 'Maqsad nomi')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white" />
          <select value={goalHorizon} onChange={(e) => setGoalHorizon(e.target.value as GoalHorizon)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white">
            <option value="yearly">Yearly</option>
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
            <option value="life">Life Goal</option>
          </select>
          <select value={goalCat} onChange={(e) => setGoalCat(e.target.value as TaskCategory)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white">
            {(['SAT', 'English', 'Education', 'Health', 'Personal', 'Business', 'Reading', 'Exercise', 'Other'] as TaskCategory[]).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input value={goalDesc} onChange={(e) => setGoalDesc(e.target.value)} placeholder={tr(lang, 'Description', 'Tavsif')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white md:col-span-2 lg:col-span-1" />
          <select value={goalPrio} onChange={(e) => setGoalPrio(e.target.value as PriorityLevel)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white">
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <input type="date" value={goalDeadline} onChange={(e) => setGoalDeadline(e.target.value)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white" />
        </div>
        <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium">
          <Plus className="w-4 h-4" /> {tr(lang, 'Add Goal', 'Maqsad qo‘shish')}
        </button>
      </form>

      {/* Goals list */}
      <div className="space-y-4">
        {state.goals.map((g) => (
          <div key={g.id} className="os-card p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono text-[var(--accent)] uppercase">
                  {g.horizon} · {g.category} · {g.priority} · due {g.deadline}
                </div>
                <h3 className="text-lg font-bold text-white mt-0.5">{g.title}</h3>
                {g.description && <p className="text-sm text-slate-400 mt-1">{g.description}</p>}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white font-mono">{g.progress}%</span>
                <button
                  type="button"
                  disabled={breakingGoalId === g.id}
                  onClick={() => handleBreakdownGoal(g)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 hover:bg-white/10 text-xs text-slate-100 disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {breakingGoalId === g.id ? tr(lang, 'Breaking down…', 'Bo‘linmoqda…') : tr(lang, 'AI Break Down', 'AI bo‘lish')}
                </button>
                <button type="button" onClick={() => onDeleteGoal(g.id)} className="p-1.5 rounded text-slate-400 hover:text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
              <div className="h-full bg-[var(--accent)] transition-all" style={{ width: `${g.progress}%` }} />
            </div>

            {g.milestones.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-slate-300">{tr(lang, 'Milestones', 'Bosqichlar')}</div>
                {g.milestones.map((ms) => (
                  <label key={ms.id} className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ms.done}
                      onChange={() =>
                        onUpdateGoal({
                          ...g,
                          milestones: g.milestones.map((m) => (m.id === ms.id ? { ...m, done: !m.done } : m)),
                        })
                      }
                    />
                    <span className={ms.done ? 'line-through text-slate-500' : ''}>{ms.title}</span>
                  </label>
                ))}
              </div>
            )}

            <ResourceLinksEditor
              resources={g.resources}
              onChange={(res) => onUpdateGoal({ ...g, resources: res, updatedAt: new Date().toISOString() })}
              contextTitle={g.title}
              contextCategory={g.category}
              lang={lang}
              compact
            />
          </div>
        ))}
      </div>
    </div>
  );
};
