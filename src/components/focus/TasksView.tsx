import React, { useMemo, useState } from 'react';
import {
  CalendarPlus,
  CheckCircle2,
  Copy,
  ExternalLink,
  GripVertical,
  Pause,
  Pencil,
  Play,
  Plus,
  Repeat,
  Search,
  Trash2,
} from 'lucide-react';
import {
  Language,
  MissionDifficulty,
  PriorityLevel,
  RecurringTemplate,
  ResourceLink,
  TaskCategory,
  TaskItem,
  TaskStatus,
} from '../../types/focus';
import { ResourceLinksEditor } from '../ResourceLinksEditor';
import { addDays, difficultyFromPriority, xpForPriority } from '../../lib/focusStore';
import { sanitizeExternalUrl } from '../../lib/resources';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface TasksViewProps {
  tasks: TaskItem[];
  recurringTemplates: RecurringTemplate[];
  lang: Language;
  onAddTask: (task: TaskItem) => void;
  onUpdateTask: (task: TaskItem) => void;
  onDeleteTask: (id: string) => void;
  onToggleDone: (id: string) => void;
  onTogglePause: (id: string) => void;
  onReorderTasks: (next: TaskItem[]) => void;
  onStartFocus: (id: string) => void;
  onAddTemplate: (tpl: RecurringTemplate) => void;
  onUpdateTemplate: (tpl: RecurringTemplate) => void;
  onDeleteTemplate: (id: string) => void;
}

const CATEGORIES: TaskCategory[] = [
  'SAT', 'English', 'Education', 'Health', 'Personal', 'Business', 'Reading', 'Exercise', 'Other',
];
const PRIORITIES: PriorityLevel[] = ['critical', 'high', 'medium', 'low'];
const WEEKDAYS = [
  { d: 1, en: 'Mon', uz: 'Du' },
  { d: 2, en: 'Tue', uz: 'Se' },
  { d: 3, en: 'Wed', uz: 'Ch' },
  { d: 4, en: 'Thu', uz: 'Pa' },
  { d: 5, en: 'Fri', uz: 'Ju' },
  { d: 6, en: 'Sat', uz: 'Sh' },
  { d: 0, en: 'Sun', uz: 'Ya' },
];

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  recurringTemplates,
  lang,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleDone,
  onTogglePause,
  onReorderTasks,
  onStartFocus,
  onAddTemplate,
  onUpdateTemplate,
  onDeleteTemplate,
}) => {
  const today = todayInTashkent();
  const [tab, setTab] = useState<'today' | 'overdue' | 'all' | 'recurring'>('today');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<TaskItem | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [newSubtask, setNewSubtask] = useState('');
  const [confirmDeleteTpl, setConfirmDeleteTpl] = useState<string | null>(null);

  // Mission form
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState<TaskCategory>('SAT');
  const [priority, setPriority] = useState<PriorityLevel>('high');
  const [difficulty, setDifficulty] = useState<MissionDifficulty>('medium');
  const [deadline, setDeadline] = useState(today);
  const [startTime, setStartTime] = useState('09:00');
  const [estMin, setEstMin] = useState(45);
  const [notes, setNotes] = useState('');
  const [formResources, setFormResources] = useState<ResourceLink[]>([]);

  // Recurring Template form
  const [tplTitle, setTplTitle] = useState('');
  const [tplCat, setTplCat] = useState<TaskCategory>('SAT');
  const [tplPrio, setTplPrio] = useState<PriorityLevel>('high');
  const [tplDiff, setTplDiff] = useState<MissionDifficulty>('medium');
  const [tplRule, setTplRule] = useState<RecurringTemplate['rule']>('daily');
  const [tplDays, setTplDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [tplTime, setTplTime] = useState('07:30');
  const [tplMin, setTplMin] = useState(45);
  const [tplStartDate, setTplStartDate] = useState(today);
  const [tplEndDate, setTplEndDate] = useState('');
  const [tplResources, setTplResources] = useState<ResourceLink[]>([]);

  const overdueCount = useMemo(
    () => tasks.filter((t) => t.status !== 'done' && t.deadline < today).length,
    [tasks, today]
  );

  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...tasks]
      .sort((a, b) => a.order - b.order)
      .filter((t) => {
        if (tab === 'today' && t.deadline !== today) return false;
        if (tab === 'overdue' && !(t.status !== 'done' && t.deadline < today)) return false;
        if (catFilter !== 'ALL' && t.category !== catFilter) return false;
        if (q && !`${t.title} ${t.description} ${t.notes}`.toLowerCase().includes(q)) return false;
        return true;
      });
  }, [tasks, tab, today, catFilter, query]);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setDesc('');
    setCategory('SAT');
    setPriority('high');
    setDifficulty('medium');
    setDeadline(today);
    setStartTime('09:00');
    setEstMin(45);
    setNotes('');
    setFormResources([]);
    setShowForm(true);
  };

  const openEdit = (t: TaskItem) => {
    setEditing(t);
    setTitle(t.title);
    setDesc(t.description);
    setCategory(t.category);
    setPriority(t.priority);
    setDifficulty(t.difficulty || difficultyFromPriority(t.priority));
    setDeadline(t.deadline);
    setStartTime(t.startTime || '');
    setEstMin(t.estimatedMinutes);
    setNotes(t.notes);
    setFormResources(t.resources);
    setShowForm(true);
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const now = new Date().toISOString();
    if (editing) {
      onUpdateTask({
        ...editing,
        title: title.trim(),
        description: desc.trim(),
        category,
        priority,
        difficulty,
        deadline,
        startTime: startTime || undefined,
        estimatedMinutes: Math.max(5, Number(estMin) || 30),
        notes: notes.trim(),
        resources: formResources,
        xpReward: xpForPriority(priority),
        updatedAt: now,
      });
    } else {
      onAddTask({
        id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: title.trim(),
        description: desc.trim(),
        category,
        priority,
        difficulty,
        deadline,
        startTime: startTime || undefined,
        estimatedMinutes: Math.max(5, Number(estMin) || 30),
        actualMinutes: 0,
        status: 'todo',
        recurring: 'none',
        subtasks: [],
        attachments: [],
        notes: notes.trim(),
        resources: formResources,
        xpReward: xpForPriority(priority),
        order: tasks.length,
        createdAt: now,
        updatedAt: now,
      });
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplTitle.trim()) return;
    onAddTemplate({
      id: `tpl_${Date.now()}`,
      title: tplTitle.trim(),
      description: '',
      category: tplCat,
      priority: tplPrio,
      difficulty: tplDiff,
      rule: tplRule,
      weekdays: tplRule === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : tplRule === 'weekdays' ? [1, 2, 3, 4, 5] : tplDays,
      startDate: tplStartDate,
      endDate: tplEndDate || undefined,
      startTime: tplTime,
      estimatedMinutes: Math.max(5, Number(tplMin) || 30),
      xpReward: xpForPriority(tplPrio),
      active: true,
      resources: tplResources,
      createdAt: new Date().toISOString(),
    });
    setTplTitle('');
    setTplResources([]);
  };

  const handleDropOn = (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const ordered = [...tasks].sort((a, b) => a.order - b.order);
    const fromIdx = ordered.findIndex((t) => t.id === dragId);
    const toIdx = ordered.findIndex((t) => t.id === targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const [moved] = ordered.splice(fromIdx, 1);
    ordered.splice(toIdx, 0, moved);
    onReorderTasks(ordered.map((t, idx) => ({ ...t, order: idx })));
    setDragId(null);
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {tr(lang, 'Missions & Daily Recurrence', 'Missiyalar va Takroriy jadval')}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {tr(
              lang,
              'Manage today’s interactive missions, review overdue items separately, or edit automatic daily schedules.',
              'Bugungi missiyalarni bajaring, kechikkanlarini alohida ko‘ring va avtomatik takroriy jadvalni boshqaring.'
            )}
          </p>
        </div>

        {tab !== 'recurring' && (
          <button
            type="button"
            onClick={openCreate}
            className="btn-cosmic inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {tr(lang, 'New Mission', 'Yangi missiya')}
          </button>
        )}
      </div>

      {/* Clear segmented tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-[var(--border)] pb-2 text-xs">
        <button
          type="button"
          onClick={() => setTab('today')}
          className={`px-3.5 py-2 rounded-lg font-medium transition ${tab === 'today' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          {tr(lang, 'Today', 'Bugun')} ({tasks.filter((t) => t.deadline === today).length})
        </button>
        <button
          type="button"
          onClick={() => setTab('overdue')}
          className={`px-3.5 py-2 rounded-lg font-medium transition ${tab === 'overdue' ? 'bg-amber-600 text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          {tr(lang, 'Overdue', 'Kechikkan')} ({overdueCount})
        </button>
        <button
          type="button"
          onClick={() => setTab('all')}
          className={`px-3.5 py-2 rounded-lg font-medium transition ${tab === 'all' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          {tr(lang, 'History & All', 'Tarix va Barchasi')} ({tasks.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('recurring')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium transition ${tab === 'recurring' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          <Repeat className="w-3.5 h-3.5" /> {tr(lang, 'Recurring Templates', 'Avto-takroriy')} ({recurringTemplates.length})
        </button>
      </div>

      {tab === 'recurring' ? (
        <div className="space-y-5">
          {/* Add recurring template */}
          <form onSubmit={handleCreateTemplate} className="os-card p-5 space-y-4">
            <h2 className="text-base font-bold text-white">
              {tr(lang, 'Add Automatic Recurring Mission', 'Avtomatik takroriy missiya qo‘shish')}
            </h2>
            <p className="text-xs text-slate-400">
              {tr(
                lang,
                'Generates once per matching date in Asia/Tashkent. Never duplicates when you refresh.',
                'Asia/Tashkent vaqti bo‘yicha har kuni bir marta avtomatik yaratiladi. Sahifani yangilaganda takrorlanmaydi.'
              )}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
              <input required value={tplTitle} onChange={(e) => setTplTitle(e.target.value)} placeholder={tr(lang, 'Mission title (e.g., SAT Vocabulary)', 'Missiya nomi')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white lg:col-span-2" />
              <select value={tplCat} onChange={(e) => setTplCat(e.target.value as TaskCategory)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={tplPrio} onChange={(e) => setTplPrio(e.target.value as PriorityLevel)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white">
                {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <select value={tplRule} onChange={(e) => setTplRule(e.target.value as RecurringTemplate['rule'])} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white">
                <option value="daily">Daily</option>
                <option value="weekdays">Weekdays (Mon–Fri)</option>
                <option value="weekly">Selected Weekdays</option>
                <option value="monthly">Monthly</option>
                <option value="custom">Custom Days</option>
              </select>
              <select value={tplDiff} onChange={(e) => setTplDiff(e.target.value as MissionDifficulty)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white">
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard (+5 mood bonus)</option>
              </select>
              <input type="time" value={tplTime} onChange={(e) => setTplTime(e.target.value)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white" />
              <input type="number" min={5} max={240} value={tplMin} onChange={(e) => setTplMin(Number(e.target.value))} placeholder="min" className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white" />
              <input type="date" value={tplStartDate} onChange={(e) => setTplStartDate(e.target.value)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white" />
              <input type="date" value={tplEndDate} onChange={(e) => setTplEndDate(e.target.value)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white" title="Optional end date" />
            </div>

            {(tplRule === 'weekly' || tplRule === 'custom') && (
              <div className="flex flex-wrap gap-1.5">
                {WEEKDAYS.map((wd) => {
                  const on = tplDays.includes(wd.d);
                  return (
                    <button
                      key={wd.d}
                      type="button"
                      onClick={() =>
                        setTplDays((prev) => (prev.includes(wd.d) ? prev.filter((x) => x !== wd.d) : [...prev, wd.d]))
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs border transition ${
                        on ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] text-slate-400'
                      }`}
                    >
                      {lang === 'uz' ? wd.uz : wd.en}
                    </button>
                  );
                })}
              </div>
            )}

            <ResourceLinksEditor
              resources={tplResources}
              onChange={setTplResources}
              contextTitle={tplTitle}
              contextCategory={tplCat}
              lang={lang}
              compact
            />

            <button type="submit" className="btn-cosmic inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold">
              <Plus className="w-4 h-4" /> {tr(lang, 'Save Recurring Rule', 'Jadvalni saqlash')}
            </button>
          </form>

          {/* Existing recurring templates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {recurringTemplates.map((tpl) => (
              <div key={tpl.id} className="os-card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono text-cyan-300">
                      {tpl.rule} · {tpl.startTime} · {tpl.estimatedMinutes}m · {tpl.difficulty}
                    </div>
                    <h3 className={`text-base font-semibold mt-0.5 ${tpl.active ? 'text-white' : 'text-slate-500 line-through'}`}>
                      {tpl.title}
                    </h3>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {tpl.category} · +{tpl.xpReward} XP · {tpl.resources.length} {tr(lang, 'links', 'havola')}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateTemplate({ ...tpl, active: !tpl.active })}
                      className={`px-2.5 py-1 rounded-lg text-xs border ${
                        tpl.active ? 'border-emerald-400/40 text-emerald-300 bg-emerald-500/10' : 'border-[var(--border)] text-slate-400'
                      }`}
                    >
                      {tpl.active ? tr(lang, 'Active', 'Faol') : tr(lang, 'Paused', 'To‘xtagan')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteTpl(confirmDeleteTpl === tpl.id ? null : tpl.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {confirmDeleteTpl === tpl.id && (
                  <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 flex items-center justify-between gap-2 text-xs text-rose-200">
                    <span>{tr(lang, 'Remove recurring rule? Past completed missions remain safe.', 'Qoidani o‘chirasizmi? Eski tarix saqlanadi.')}</span>
                    <div className="flex gap-1.5 shrink-0">
                      <button type="button" onClick={() => setConfirmDeleteTpl(null)} className="px-2 py-1 text-slate-200">No</button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteTemplate(tpl.id);
                          setConfirmDeleteTpl(null);
                        }}
                        className="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold"
                      >
                        Yes
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Filter bar */}
          <div className="os-card p-3 flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr(lang, 'Search missions…', 'Missiya qidirish…')}
                className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 pl-9 pr-3 py-1.5 text-sm text-white"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-1.5 text-xs text-slate-200"
            >
              <option value="ALL">{tr(lang, 'All Categories', 'Barcha toifalar')}</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {showForm && (
            <form onSubmit={handleSaveTask} className="os-card p-5 space-y-4 border-[var(--accent)]/40">
              <h3 className="text-base font-bold text-white">
                {editing ? tr(lang, 'Edit Mission', 'Missiyani tahrirlash') : tr(lang, 'Create One-Time Mission', 'Yangi missiya yaratish')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={tr(lang, 'Mission title', 'Missiya nomi')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
                <select value={category} onChange={(e) => setCategory(e.target.value as TaskCategory)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-2 text-white">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <select value={priority} onChange={(e) => setPriority(e.target.value as PriorityLevel)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2 py-2 text-white">
                    {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as MissionDifficulty)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2 py-2 text-white">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={tr(lang, 'Description', 'Tavsif')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
                <div className="grid grid-cols-3 gap-2">
                  <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2 py-2 text-xs text-white" />
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2 py-2 text-xs text-white" />
                  <input type="number" min={5} max={480} value={estMin} onChange={(e) => setEstMin(Number(e.target.value))} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-2 py-2 text-xs text-white" />
                </div>
                <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={tr(lang, 'Notes', 'Izoh')} className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-white" />
              </div>

              <ResourceLinksEditor
                resources={formResources}
                onChange={setFormResources}
                contextTitle={title}
                contextCategory={category}
                lang={lang}
                compact
              />

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-3.5 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5">
                  {tr(lang, 'Cancel', 'Bekor qilish')}
                </button>
                <button type="submit" className="btn-cosmic px-4 py-2 rounded-lg text-sm font-semibold">
                  {editing ? tr(lang, 'Save Changes', 'Saqlash') : tr(lang, 'Create Mission', 'Yaratish')}
                </button>
              </div>
            </form>
          )}

          {/* Mission list */}
          <div className="space-y-3">
            {visibleTasks.length === 0 ? (
              <div className="os-card p-8 text-center text-sm text-slate-400">
                {tr(lang, 'No missions found in this view.', 'Bu bo‘limda missiyalar yo‘q.')}
              </div>
            ) : (
              visibleTasks.map((t) => {
                const isExpanded = expandedId === t.id;
                const done = t.status === 'done';
                const firstUrl = t.resources.map((r) => sanitizeExternalUrl(r.url)).find(Boolean);
                return (
                  <div
                    key={t.id}
                    draggable
                    onDragStart={() => setDragId(t.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropOn(t.id)}
                    className={`os-card os-card-hover p-4 ${dragId === t.id ? 'opacity-55' : ''}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <GripVertical className="w-4 h-4 text-slate-600 mt-1 cursor-grab shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-mono text-slate-400">
                            {t.category} · {t.deadline}{t.startTime ? ` ${t.startTime}` : ''} · {t.estimatedMinutes}m · +{t.xpReward} XP
                            {t.isRecurringInstance ? ' · auto-daily' : ''}
                          </div>
                          <button type="button" onClick={() => setExpandedId(isExpanded ? null : t.id)} className="text-left w-full">
                            <h3 className={`text-base font-semibold mt-0.5 ${done ? 'line-through text-slate-500' : 'text-white'}`}>
                              {t.title}
                            </h3>
                          </button>
                          {t.resources.length > 0 && (
                            <div className="text-[11px] text-cyan-300/90 mt-0.5">
                              {t.resources.filter((r) => r.completed).length}/{t.resources.length} {tr(lang, 'resources reviewed', 'manba ko‘rilgan')}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {!done && (
                          <>
                            <button
                              type="button"
                              onClick={() => onStartFocus(t.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--accent-soft)] hover:bg-[var(--accent)] text-slate-100 text-xs font-medium transition"
                            >
                              <Play className="w-3 h-3" /> {tr(lang, 'Start', 'Boshlash')}
                            </button>
                            <button
                              type="button"
                              onClick={() => onTogglePause(t.id)}
                              className="p-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-white"
                              title="Pause"
                            >
                              <Pause className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {firstUrl && (
                          <a
                            href={firstUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border)] hover:border-cyan-400/60 text-xs text-slate-100 transition"
                          >
                            <ExternalLink className="w-3 h-3" /> {tr(lang, 'Resource', 'Manba')}
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onToggleDone(t.id)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                            done
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {done ? tr(lang, 'Done', 'Bajarildi') : tr(lang, 'Complete', 'Yakunlash')}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTask({ ...t, deadline: addDays(t.deadline, 1), status: 'postponed', updatedAt: new Date().toISOString() })
                          }
                          title={tr(lang, 'Postpone +1 day', '1 kunga surish')}
                          className="p-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-amber-300"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onAddTask({
                              ...t,
                              id: `task_${Date.now()}`,
                              title: `${t.title} (Copy)`,
                              status: 'todo',
                              templateId: undefined,
                              isRecurringInstance: false,
                              order: tasks.length,
                              completedAt: undefined,
                            })
                          }
                          title={tr(lang, 'Duplicate', 'Nusxa olish')}
                          className="p-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-white"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => openEdit(t)} className="p-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-white">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => onDeleteTask(t.id)} className="p-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-rose-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-4">
                        {t.description && <p className="text-sm text-slate-300">{t.description}</p>}
                        {t.notes && (
                          <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3 text-xs text-slate-300">
                            {t.notes}
                          </div>
                        )}
                        <div className="space-y-1.5">
                          <div className="text-xs font-medium text-slate-300">
                            {tr(lang, 'Subtasks', 'Kichik bosqichlar')} · {t.subtasks.filter((s) => s.done).length}/{t.subtasks.length}
                          </div>
                          {t.subtasks.map((st) => (
                            <label key={st.id} className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={st.done}
                                onChange={() =>
                                  onUpdateTask({
                                    ...t,
                                    subtasks: t.subtasks.map((s) => (s.id === st.id ? { ...s, done: !s.done } : s)),
                                  })
                                }
                              />
                              <span className={st.done ? 'line-through text-slate-500' : ''}>{st.title}</span>
                            </label>
                          ))}
                          <input
                            type="text"
                            value={newSubtask}
                            onChange={(e) => setNewSubtask(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && newSubtask.trim()) {
                                e.preventDefault();
                                onUpdateTask({
                                  ...t,
                                  subtasks: [...t.subtasks, { id: `st_${Date.now()}`, title: newSubtask.trim(), done: false }],
                                });
                                setNewSubtask('');
                              }
                            }}
                            placeholder={tr(lang, 'Add subtask and press Enter…', 'Bosqich qo‘shish…')}
                            className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-1.5 text-xs text-white"
                          />
                        </div>

                        <ResourceLinksEditor
                          resources={t.resources}
                          onChange={(nextRes) => onUpdateTask({ ...t, resources: nextRes, updatedAt: new Date().toISOString() })}
                          contextTitle={t.title}
                          contextCategory={t.category}
                          lang={lang}
                        />

                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="text-slate-400">{tr(lang, 'Status:', 'Holat:')}</span>
                          {(['todo', 'in_progress', 'done', 'postponed'] as TaskStatus[]).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => onUpdateTask({ ...t, status: s, updatedAt: new Date().toISOString() })}
                              className={`px-2.5 py-1 rounded-lg border ${
                                t.status === s ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] text-slate-400'
                              }`}
                            >
                              {s.replace('_', ' ')}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
};
