import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Calendar,
  CalendarDays,
  CalendarRange,
  CheckSquare,
  Flame,
  GraduationCap,
  LayoutDashboard,
  Library,
  LogIn,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Sparkles,
  Target,
  Timer,
  X,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DashboardView } from './components/focus/DashboardView';
import { TasksView } from './components/focus/TasksView';
import { CalendarView } from './components/focus/CalendarView';
import { PlannersView } from './components/focus/PlannersView';
import { SATCenterView } from './components/focus/SATCenterView';
import { EnglishCenterView } from './components/focus/EnglishCenterView';
import { HabitsView } from './components/focus/HabitsView';
import { FocusModeView } from './components/focus/FocusModeView';
import { MentorVoiceView } from './components/focus/MentorVoiceView';
import { AnalyticsView } from './components/focus/AnalyticsView';
import { ResourceLibraryView } from './components/focus/ResourceLibraryView';
import { RewardsShopView } from './components/focus/RewardsShopView';
import { SettingsView } from './components/focus/SettingsView';
import { auth, googleProvider } from './lib/firebase';
import {
  addDays,
  calcLevel,
  computeBadges,
  computeHabitStreak,
  evaluateDailyMoodIfNeeded,
  loadCloudFocusState,
  loadLocalFocusState,
  normalizeFocusState,
  recalcGoalProgress,
  saveCloudFocusState,
  saveLocalFocusState,
  ShopItemDef,
  syncRecurringTasksForDate,
} from './lib/focusStore';
import { NAV_LABELS, todayInTashkent, tr } from './lib/focusI18n';
import {
  ChatTurn,
  CompanionRoom,
  DailyReviewEntry,
  FocusState,
  GoalItem,
  HabitItem,
  MascotOutfit,
  MoodTag,
  MoodThresholds,
  NavSection,
  NoteEntry,
  RecurringTemplate,
  ResourceLink,
  SATMistake,
  SATResult,
  StudyBlock,
  StudySession,
  TaskItem,
  UserProfile,
  VocabReviewState,
} from './types/focus';

interface NavGroup {
  labelEn: string;
  labelUz: string;
  items: Array<{ id: NavSection; icon: React.ComponentType<{ className?: string }> }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    labelEn: 'Overview',
    labelUz: 'Asosiy',
    items: [
      { id: 'dashboard', icon: LayoutDashboard },
      { id: 'tasks', icon: CheckSquare },
      { id: 'calendar', icon: Calendar },
    ],
  },
  {
    labelEn: 'Planning',
    labelUz: 'Rejalashtirish',
    items: [
      { id: 'daily', icon: Timer },
      { id: 'weekly', icon: CalendarDays },
      { id: 'monthly', icon: CalendarRange },
      { id: 'yearly', icon: Target },
    ],
  },
  {
    labelEn: 'Study & Coaching',
    labelUz: 'O‘qish va Murabbiy',
    items: [
      { id: 'sat', icon: GraduationCap },
      { id: 'english', icon: BookOpen },
      { id: 'resources', icon: Library },
      { id: 'focus', icon: Timer },
      { id: 'mentor', icon: MessageSquare },
    ],
  },
  {
    labelEn: 'Growth & RPG',
    labelUz: 'Rivojlanish va O‘yin',
    items: [
      { id: 'habits', icon: Flame },
      { id: 'rewards', icon: Sparkles },
      { id: 'analytics', icon: BarChart3 },
      { id: 'settings', icon: Settings },
    ],
  },
];

export default function App() {
  const [state, setState] = useState<FocusState>(() => loadLocalFocusState());
  const [activeNav, setActiveNav] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusTaskId, setFocusTaskId] = useState<string | null>(null);
  const [recentCelebration, setRecentCelebration] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authNotice, setAuthNotice] = useState('');
  const syncTimerRef = useRef<number | null>(null);

  const lang = state.profile.language;

  useEffect(() => {
    document.documentElement.dataset.theme = state.profile.theme;
  }, [state.profile.theme]);

  // Automatic new-day watcher (Asia/Tashkent): generates recurring missions & runs daily mood ONCE
  useEffect(() => {
    const id = window.setInterval(() => {
      const today = todayInTashkent();
      setState((prev) => {
        const afterMood = evaluateDailyMoodIfNeeded(prev, today);
        const afterRec = syncRecurringTasksForDate(afterMood, today);
        if (afterRec === prev) return prev;
        return afterRec;
      });
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  // Local + debounced Firestore persistence
  useEffect(() => {
    saveLocalFocusState(state);
    if (!user) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => {
      saveCloudFocusState(user.uid, user.email, state).catch(() => {});
    }, 1800);
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [state, user]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const cloud = await loadCloudFocusState(u.uid);
          if (cloud) {
            setState((prev) => ({
              ...cloud,
              profile: {
                ...cloud.profile,
                name:
                  cloud.profile?.name && cloud.profile.name !== 'Scholar'
                    ? cloud.profile.name
                    : u.displayName || prev.profile.name,
              },
            }));
          } else if (u.displayName) {
            setState((prev) => ({
              ...prev,
              profile: { ...prev.profile, name: u.displayName || prev.profile.name },
            }));
          }
        } catch {
          // stay smoothly on local state if cloud read fails
        }
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      if (e.key === '1') setActiveNav('dashboard');
      else if (e.key === '2') setActiveNav('tasks');
      else if (e.key === '3') setActiveNav('sat');
      else if (e.key === '4') setActiveNav('focus');
      else if (e.key === '5') setActiveNav('rewards');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const triggerCelebration = useCallback(() => {
    setRecentCelebration(true);
    window.setTimeout(() => setRecentCelebration(false), 5000);
  }, []);

  const applyRewards = useCallback((prev: FocusState, deltaXp: number, deltaCoins = 0, moodDelta = 0, relDelta = 0): FocusState => {
    const today = todayInTashkent();
    const yesterday = addDays(today, -1);
    let streak = prev.profile.streakDays;
    if (deltaXp > 0) {
      if (prev.profile.lastActiveDate === yesterday) streak += 1;
      else if (prev.profile.lastActiveDate !== today) streak = Math.max(1, streak);
      else if (streak === 0) streak = 1;
    }
    const nextXp = Math.max(0, prev.profile.xp + deltaXp);
    const nextCoins = Math.max(0, prev.profile.coins + deltaCoins);
    const nextMood = Math.max(0, Math.min(100, prev.mascot.moodScore + moodDelta));
    const nextRelXp = Math.max(0, prev.mascot.relationshipXp + relDelta);

    const updated: FocusState = {
      ...prev,
      profile: {
        ...prev.profile,
        xp: nextXp,
        coins: nextCoins,
        level: calcLevel(nextXp),
        streakDays: streak,
        lastActiveDate: deltaXp > 0 ? today : prev.profile.lastActiveDate,
      },
      mascot: {
        ...prev.mascot,
        moodScore: nextMood,
        relationshipXp: nextRelXp,
        relationshipLevel: Math.max(1, Math.min(10, Math.floor(nextRelXp / 100) + 1)),
      },
    };
    updated.profile.badges = computeBadges(updated);
    return updated;
  }, []);

  const handleToggleTaskDone = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const target = prev.tasks.find((t) => t.id === taskId);
        if (!target) return prev;
        const becomingDone = target.status !== 'done';
        const now = new Date().toISOString();
        const today = todayInTashkent();

        const tasks = prev.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                status: (becomingDone ? 'done' : 'todo') as TaskItem['status'],
                completedAt: becomingDone ? now : undefined,
                updatedAt: now,
              }
            : t
        );
        const goals = recalcGoalProgress(prev.goals, tasks);

        // Mood algorithm: +5 mission, +5 difficult bonus, +15 once daily when ALL priority missions done
        const isHard = target.difficulty === 'hard' || target.priority === 'critical';
        let moodDelta = becomingDone ? 5 + (isHard ? 5 : 0) : -5;
        let coinDelta = becomingDone ? Math.round(target.xpReward * 0.6) : -Math.round(target.xpReward * 0.6);
        let relDelta = becomingDone ? 8 : 0;
        let nextBonusDate = prev.mascot.lastDailyBonusDate;

        if (becomingDone && target.deadline === today && prev.mascot.lastDailyBonusDate !== today) {
          const priorityToday = tasks.filter(
            (t) => t.deadline === today && (t.priority === 'critical' || t.priority === 'high')
          );
          if (priorityToday.length > 0 && priorityToday.every((t) => t.status === 'done')) {
            moodDelta += 15;
            coinDelta += 30;
            relDelta += 20;
            nextBonusDate = today;
          }
        }

        const next = applyRewards(
          { ...prev, tasks, goals, mascot: { ...prev.mascot, lastDailyBonusDate: nextBonusDate } },
          becomingDone ? target.xpReward : -target.xpReward,
          coinDelta,
          moodDelta,
          relDelta
        );
        if (becomingDone) triggerCelebration();
        return next;
      });
    },
    [applyRewards, triggerCelebration]
  );

  const handleTogglePause = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, timerPaused: !t.timerPaused } : t)),
    }));
  }, []);

  const handleToggleRestDay = useCallback((dateKey: string) => {
    setState((prev) => {
      const exists = prev.profile.plannedRestDays.includes(dateKey);
      const nextDays = exists
        ? prev.profile.plannedRestDays.filter((d) => d !== dateKey)
        : [...prev.profile.plannedRestDays, dateKey];
      return { ...prev, profile: { ...prev.profile, plannedRestDays: nextDays } };
    });
  }, []);

  const handleSignIn = async () => {
    setAuthNotice('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthNotice(tr(lang, 'Sign-in cancelled. Local mode active.', 'Kirish bekor qilindi. Lokal rejim faol.'));
    }
  };

  const handleSignOut = async () => {
    await signOut(auth).catch(() => {});
    setUser(null);
  };

  const handleNavigate = (nav: NavSection) => {
    setActiveNav(nav);
    setMobileMenuOpen(false);
  };

  const handleStartFocusTask = (taskId: string) => {
    setFocusTaskId(taskId);
    setActiveNav('focus');
  };

  const renderSidebarNav = () => (
    <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
      {NAV_GROUPS.map((group) => (
        <div key={group.labelEn} className="space-y-1">
          <div className="px-3 text-[11px] font-medium text-slate-500">
            {lang === 'uz' ? group.labelUz : group.labelEn}
          </div>
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition whitespace-nowrap ${
                  active
                    ? 'bg-[var(--accent-soft)] text-white border border-[var(--border-strong)] font-medium'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-cyan-300' : ''}`} />
                <span className="truncate">{NAV_LABELS[item.id][lang]}</span>
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <ErrorBoundary>
      <div className="min-h-screen focus-cosmic-bg text-slate-100 flex">
        {/* Desktop Grouped Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[#070b18]/95 sticky top-0 h-screen no-print">
          <div className="px-5 py-5 border-b border-[var(--border)]">
            <div className="text-xl font-bold tracking-tight text-white font-display">
              FOCUS <span className="text-cyan-300">OS</span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {tr(lang, 'Life & Study Operating System', 'Shaxsiy hayot va o‘qish tizimi')}
            </div>
          </div>

          {renderSidebarNav()}

          <div className="p-3.5 border-t border-[var(--border)] space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-300 px-1 font-mono">
              <span>Lv {state.profile.level}</span>
              <span>{state.profile.xp} XP · {state.profile.coins}c</span>
            </div>
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border)] text-slate-300 hover:text-white hover:bg-white/5"
              >
                <LogOut className="w-3.5 h-3.5" /> {tr(lang, 'Sign Out', 'Chiqish')}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                className="w-full btn-cosmic inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold"
              >
                <LogIn className="w-3.5 h-3.5" /> {tr(lang, 'Sync Account', 'Google sinxron')}
              </button>
            )}
          </div>
        </aside>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="w-68 max-w-[82vw] bg-[#070b18] border-r border-[var(--border)] flex flex-col h-full">
              <div className="px-4 py-4 border-b border-[var(--border)] flex items-center justify-between">
                <span className="font-bold text-lg text-white font-display">
                  FOCUS <span className="text-cyan-300">OS</span>
                </span>
                <button type="button" onClick={() => setMobileMenuOpen(false)} className="text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderSidebarNav()}
            </div>
            <button type="button" className="flex-1 bg-black/65" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Clean Top Bar */}
          <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[#060914]/92 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 no-print">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-[var(--border)] text-slate-200"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <span className="text-sm font-semibold text-white truncate whitespace-nowrap">
                {NAV_LABELS[activeNav][lang]}
              </span>
              {authNotice && <span className="text-xs text-amber-300 hidden md:inline">{authNotice}</span>}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex rounded-lg border border-[var(--border)] overflow-hidden text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, profile: { ...prev.profile, language: 'en' } }))}
                  className={`px-2.5 py-1.5 transition ${lang === 'en' ? 'bg-[var(--accent)] text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, profile: { ...prev.profile, language: 'uz' } }))}
                  className={`px-2.5 py-1.5 transition ${lang === 'uz' ? 'bg-[var(--accent)] text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  UZ
                </button>
              </div>
              {user && (
                <span className="hidden sm:inline text-xs text-slate-400 truncate max-w-[140px]">
                  {user.displayName || user.email}
                </span>
              )}
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {activeNav === 'dashboard' && (
              <DashboardView
                state={state}
                recentCelebration={recentCelebration}
                onNavigate={handleNavigate}
                onToggleTaskDone={handleToggleTaskDone}
                onToggleTaskPause={handleTogglePause}
                onToggleRestDay={handleToggleRestDay}
                onLogMood={(mood: MoodTag, note: string) =>
                  setState((prev) => ({
                    ...prev,
                    moods: [
                      {
                        id: `mood_${Date.now()}`,
                        dateKey: todayInTashkent(),
                        mood,
                        energy: mood === 'tired' || mood === 'sad' ? 2 : 4,
                        note,
                        createdAt: new Date().toISOString(),
                      },
                      ...prev.moods,
                    ],
                  }))
                }
                onStartFocusTask={handleStartFocusTask}
              />
            )}

            {activeNav === 'tasks' && (
              <TasksView
                tasks={state.tasks}
                recurringTemplates={state.recurringTemplates}
                lang={lang}
                onAddTask={(task: TaskItem) =>
                  setState((prev) => {
                    const tasks = [...prev.tasks, task];
                    return { ...prev, tasks, goals: recalcGoalProgress(prev.goals, tasks) };
                  })
                }
                onUpdateTask={(task: TaskItem) =>
                  setState((prev) => {
                    const tasks = prev.tasks.map((t) => (t.id === task.id ? task : t));
                    return { ...prev, tasks, goals: recalcGoalProgress(prev.goals, tasks) };
                  })
                }
                onDeleteTask={(id: string) =>
                  setState((prev) => {
                    const tasks = prev.tasks.filter((t) => t.id !== id);
                    return { ...prev, tasks, goals: recalcGoalProgress(prev.goals, tasks) };
                  })
                }
                onToggleDone={handleToggleTaskDone}
                onTogglePause={handleTogglePause}
                onReorderTasks={(next: TaskItem[]) => setState((prev) => ({ ...prev, tasks: next }))}
                onStartFocus={handleStartFocusTask}
                onAddTemplate={(tpl: RecurringTemplate) =>
                  setState((prev) =>
                    syncRecurringTasksForDate(
                      { ...prev, recurringTemplates: [...prev.recurringTemplates, tpl] },
                      todayInTashkent()
                    )
                  )
                }
                onUpdateTemplate={(tpl: RecurringTemplate) =>
                  setState((prev) =>
                    syncRecurringTasksForDate(
                      { ...prev, recurringTemplates: prev.recurringTemplates.map((t) => (t.id === tpl.id ? tpl : t)) },
                      todayInTashkent()
                    )
                  )
                }
                onDeleteTemplate={(id: string) =>
                  setState((prev) => ({ ...prev, recurringTemplates: prev.recurringTemplates.filter((t) => t.id !== id) }))
                }
              />
            )}

            {activeNav === 'calendar' && (
              <CalendarView
                tasks={state.tasks}
                lang={lang}
                notificationsEnabled={state.profile.notificationsEnabled}
                onRescheduleTask={(taskId, newDate) =>
                  setState((prev) => ({
                    ...prev,
                    tasks: prev.tasks.map((t) =>
                      t.id === taskId ? { ...t, deadline: newDate, updatedAt: new Date().toISOString() } : t
                    ),
                  }))
                }
                onToggleNotifications={(enabled) =>
                  setState((prev) => ({ ...prev, profile: { ...prev.profile, notificationsEnabled: enabled } }))
                }
                onToggleTaskDone={handleToggleTaskDone}
              />
            )}

            {(activeNav === 'daily' || activeNav === 'weekly' || activeNav === 'monthly' || activeNav === 'yearly') && (
              <PlannersView
                view={activeNav}
                state={state}
                onAddTask={(task) =>
                  setState((prev) => {
                    const tasks = [...prev.tasks, task];
                    return { ...prev, tasks, goals: recalcGoalProgress(prev.goals, tasks) };
                  })
                }
                onUpdateTask={(task) =>
                  setState((prev) => ({ ...prev, tasks: prev.tasks.map((t) => (t.id === task.id ? task : t)) }))
                }
                onToggleTaskDone={handleToggleTaskDone}
                onAddGoal={(goal: GoalItem) =>
                  setState((prev) => {
                    const next = { ...prev, goals: [...prev.goals, goal] };
                    next.profile.badges = computeBadges(next);
                    return next;
                  })
                }
                onUpdateGoal={(goal: GoalItem) =>
                  setState((prev) => ({
                    ...prev,
                    goals: recalcGoalProgress(
                      prev.goals.map((g) => (g.id === goal.id ? goal : g)),
                      prev.tasks
                    ),
                  }))
                }
                onDeleteGoal={(id: string) =>
                  setState((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== id) }))
                }
                onSaveReview={(entry: DailyReviewEntry) =>
                  setState((prev) => applyRewards({ ...prev, reviews: [entry, ...prev.reviews] }, 25, 15, 4, 5))
                }
                onUpdateStudyBlocks={(blocks: StudyBlock[]) =>
                  setState((prev) => ({ ...prev, profile: { ...prev.profile, studyBlocks: blocks } }))
                }
              />
            )}

            {activeNav === 'sat' && (
              <SATCenterView
                state={state}
                onRecordResult={(result: SATResult, newMistakes: SATMistake[], xpEarned: number) => {
                  setState((prev) => {
                    const updated: FocusState = {
                      ...prev,
                      profile: {
                        ...prev.profile,
                        satDiagnosticDone: prev.profile.satDiagnosticDone || result.kind === 'diagnostic',
                      },
                      satResults: [result, ...prev.satResults],
                      satMistakes: [...newMistakes, ...prev.satMistakes],
                    };
                    return applyRewards(updated, xpEarned, Math.round(xpEarned * 0.6), 8, 12);
                  });
                  triggerCelebration();
                }}
                onUpdateMistake={(mistake: SATMistake) =>
                  setState((prev) => ({
                    ...prev,
                    satMistakes: prev.satMistakes.map((m) => (m.id === mistake.id ? mistake : m)),
                  }))
                }
              />
            )}

            {activeNav === 'english' && (
              <EnglishCenterView
                state={state}
                onRateVocab={(wordId, _rating, next: VocabReviewState) =>
                  setState((prev) =>
                    applyRewards(
                      { ...prev, vocabProgress: { ...prev.vocabProgress, [wordId]: next } },
                      5, 4, 1, 1
                    )
                  )
                }
                onGameComplete={({ xpEarned, practicedWordIds }) => {
                  setState((prev) => {
                    const today = todayInTashkent();
                    const nextProg = { ...prev.vocabProgress };
                    practicedWordIds.forEach((id) => {
                      const ex = nextProg[id];
                      nextProg[id] = ex
                        ? { ...ex, reps: ex.reps + 1 }
                        : { wordId: id, ease: 2.5, intervalDays: 1, reps: 1, nextReviewDate: addDays(today, 1), mastered: false };
                    });
                    return applyRewards({ ...prev, vocabProgress: nextProg }, xpEarned, Math.round(xpEarned * 0.6), 5, 8);
                  });
                  triggerCelebration();
                }}
                onUpdateEnglishLevel={(englishLevel) =>
                  setState((prev) => ({ ...prev, profile: { ...prev.profile, englishLevel } }))
                }
              />
            )}

            {activeNav === 'resources' && (
              <ResourceLibraryView
                state={state}
                onUpdateGlobalResources={(next: ResourceLink[]) =>
                  setState((prev) => ({ ...prev, globalResources: next }))
                }
              />
            )}

            {activeNav === 'rewards' && (
              <RewardsShopView
                state={state}
                onPurchaseItem={(item: ShopItemDef) => {
                  setState((prev) => {
                    if (prev.profile.coins < item.cost) return prev;
                    const coins = prev.profile.coins - item.cost;
                    const mascot =
                      item.kind === 'outfit'
                        ? {
                            ...prev.mascot,
                            unlockedOutfits: Array.from(new Set([...prev.mascot.unlockedOutfits, item.itemKey as MascotOutfit])),
                            equippedOutfit: item.itemKey as MascotOutfit,
                          }
                        : {
                            ...prev.mascot,
                            unlockedRooms: Array.from(new Set([...prev.mascot.unlockedRooms, item.itemKey as CompanionRoom])),
                            equippedRoom: item.itemKey as CompanionRoom,
                          };
                    return { ...prev, profile: { ...prev.profile, coins }, mascot };
                  });
                  triggerCelebration();
                }}
                onEquipOutfit={(outfit) =>
                  setState((prev) => ({ ...prev, mascot: { ...prev.mascot, equippedOutfit: outfit } }))
                }
                onEquipRoom={(room) =>
                  setState((prev) => ({ ...prev, mascot: { ...prev.mascot, equippedRoom: room } }))
                }
                onClaimChallenge={(id, key, xpReward, coinReward) => {
                  setState((prev) => {
                    if (prev.challenges.claimedIds[id] === key) return prev;
                    return applyRewards(
                      { ...prev, challenges: { claimedIds: { ...prev.challenges.claimedIds, [id]: key } } },
                      xpReward,
                      coinReward,
                      6,
                      10
                    );
                  });
                  triggerCelebration();
                }}
                onUpdateThresholds={(moodThresholds: MoodThresholds) =>
                  setState((prev) => ({ ...prev, mascot: { ...prev.mascot, moodThresholds } }))
                }
              />
            )}

            {activeNav === 'habits' && (
              <HabitsView
                state={state}
                onAddHabit={(h: HabitItem) => setState((prev) => ({ ...prev, habits: [...prev.habits, h] }))}
                onToggleHabitDay={(habitId, dateKey) =>
                  setState((prev) => {
                    const habits = prev.habits.map((h) => {
                      if (h.id !== habitId) return h;
                      const history = { ...h.history, [dateKey]: !h.history[dateKey] };
                      return { ...h, history, streak: computeHabitStreak(history) };
                    });
                    const checkedNow = habits.find((h) => h.id === habitId)?.history[dateKey];
                    return applyRewards({ ...prev, habits }, checkedNow ? 10 : -10, checkedNow ? 8 : -8, checkedNow ? 2 : 0, checkedNow ? 3 : 0);
                  })
                }
                onDeleteHabit={(habitId) =>
                  setState((prev) => ({ ...prev, habits: prev.habits.filter((h) => h.id !== habitId) }))
                }
                onLogMood={(mood, note, energy = 3) =>
                  setState((prev) => ({
                    ...prev,
                    moods: [
                      {
                        id: `mood_${Date.now()}`,
                        dateKey: todayInTashkent(),
                        mood,
                        energy,
                        note,
                        createdAt: new Date().toISOString(),
                      },
                      ...prev.moods,
                    ],
                  }))
                }
              />
            )}

            {activeNav === 'focus' && (
              <FocusModeView
                state={state}
                initialTaskId={focusTaskId}
                onCompleteSession={(session: StudySession, markTaskDone: boolean) => {
                  setState((prev) => {
                    const tasks =
                      markTaskDone && session.taskId
                        ? prev.tasks.map((t) =>
                            t.id === session.taskId
                              ? {
                                  ...t,
                                  status: 'done' as TaskItem['status'],
                                  actualMinutes: t.actualMinutes + session.actualMinutes,
                                  completedAt: new Date().toISOString(),
                                }
                              : t
                          )
                        : prev.tasks;
                    const xp = Math.max(15, Math.round(session.actualMinutes * 1.2));
                    return applyRewards(
                      {
                        ...prev,
                        tasks,
                        goals: recalcGoalProgress(prev.goals, tasks),
                        studySessions: [session, ...prev.studySessions],
                      },
                      xp,
                      Math.round(xp * 0.6),
                      6,
                      10
                    );
                  });
                  triggerCelebration();
                }}
              />
            )}

            {activeNav === 'mentor' && (
              <MentorVoiceView
                state={state}
                onAppendChat={(turn: ChatTurn) =>
                  setState((prev) => ({ ...prev, chats: [...prev.chats.slice(-40), turn] }))
                }
                onUpdateVoice={(preferredVoice) =>
                  setState((prev) => ({ ...prev, profile: { ...prev.profile, preferredVoice } }))
                }
              />
            )}

            {activeNav === 'analytics' && <AnalyticsView state={state} />}

            {activeNav === 'settings' && (
              <SettingsView
                state={state}
                onUpdateProfile={(patch: Partial<UserProfile>) =>
                  setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }))
                }
                onImportState={(next: FocusState) => setState(normalizeFocusState(next))}
                onAddNote={(note: NoteEntry) => setState((prev) => ({ ...prev, notes: [note, ...prev.notes] }))}
                onDeleteNote={(id: string) =>
                  setState((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }))
                }
              />
            )}
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}
