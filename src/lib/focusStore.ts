import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  CompanionRoom,
  FocusState,
  GoalItem,
  HabitItem,
  MascotEmotion,
  MascotOutfit,
  MascotState,
  MissionDifficulty,
  PriorityLevel,
  RecurringTemplate,
  ResourceLink,
  StudyBlock,
  TaskItem,
  WidgetConfig,
} from '../types/focus';
import {
  currentHourInTashkent,
  dayOfWeekFromDateKey,
  todayInTashkent,
} from './focusI18n';
import { VERIFIED_RESOURCE_LIBRARY } from './resources';

const STORAGE_KEY = 'focus_os_state_v1';

export const DEFAULT_STUDY_BLOCKS: StudyBlock[] = [
  { id: 'sb_1', start: '07:00', end: '07:30', title: 'SAT Vocabulary (20 words + recall)', category: 'English', kind: 'study' },
  { id: 'sb_2', start: '07:30', end: '08:15', title: 'SAT Reading & Writing', category: 'SAT', kind: 'study' },
  { id: 'sb_3', start: '08:15', end: '08:30', title: 'Short Recovery Break', category: 'Health', kind: 'break' },
  { id: 'sb_4', start: '08:30', end: '09:30', title: 'SAT Mathematics & Desmos', category: 'SAT', kind: 'study' },
  { id: 'sb_5', start: '09:30', end: '09:45', title: 'Stretch & Hydration Break', category: 'Health', kind: 'break' },
  { id: 'sb_6', start: '09:45', end: '10:15', title: 'English Listening & Speaking', category: 'English', kind: 'study' },
  { id: 'sb_7', start: '10:15', end: '10:30', title: 'Vocabulary Active Recall Review', category: 'English', kind: 'study' },
];

export const DEFAULT_WIDGETS: WidgetConfig[] = [
  { id: 'mascot', visible: true, span: 1, order: 0 },
  { id: 'progress', visible: true, span: 1, order: 1 },
  { id: 'ai_rec', visible: true, span: 2, order: 2 },
  { id: 'schedule', visible: true, span: 1, order: 3 },
  { id: 'streak_xp', visible: true, span: 1, order: 4 },
  { id: 'sat', visible: true, span: 1, order: 5 },
  { id: 'english', visible: true, span: 1, order: 6 },
  { id: 'deadlines', visible: true, span: 1, order: 7 },
  { id: 'weekly', visible: true, span: 1, order: 8 },
];

export interface ShopItemDef {
  id: string;
  kind: 'outfit' | 'room';
  itemKey: MascotOutfit | CompanionRoom;
  nameEn: string;
  nameUz: string;
  descEn: string;
  descUz: string;
  cost: number;
}

export const RPG_SHOP_ITEMS: ShopItemDef[] = [
  { id: 'o_glasses', kind: 'outfit', itemKey: 'glasses', nameEn: 'Focus Glasses', nameUz: 'Fokus ko‘zoynak', descEn: 'Sleek translucent scholar glasses', descUz: 'Zamonaviy shaffof ko‘zoynak', cost: 40 },
  { id: 'o_scarf', kind: 'outfit', itemKey: 'scarf', nameEn: 'Midnight Scarf', nameUz: 'Kechki sharf', descEn: 'Warm cobalt explorer scarf', descUz: 'Chiroyli ko‘k sharf', cost: 60 },
  { id: 'o_crown', kind: 'outfit', itemKey: 'crown', nameEn: 'Scholar Crown', nameUz: 'Olim toji', descEn: 'Golden mastery crown for streaks', descUz: 'Oltin yutuq toji', cost: 120 },
  { id: 'o_wings', kind: 'outfit', itemKey: 'wings', nameEn: 'Starlight Wings', nameUz: 'Yulduz qanotlar', descEn: 'Glowing cyber wings for high momentum', descUz: 'Nurli qanotlar', cost: 180 },
  { id: 'o_halo', kind: 'outfit', itemKey: 'cyber_halo', nameEn: 'Dual Cyber Halo', nameUz: 'Qo‘shaloq halo', descEn: 'Floating double cyan orbit halo', descUz: 'Qo‘shaloq nurli halqa', cost: 220 },
  { id: 'r_nebula', kind: 'room', itemKey: 'nebula', nameEn: 'Violet Nebula Stage', nameUz: 'Binafsha Nebula', descEn: 'Deep cosmic purple & magenta ambient glow', descUz: 'Binafsha kosmik yorug‘lik', cost: 50 },
  { id: 'r_aurora', kind: 'room', itemKey: 'aurora', nameEn: 'Cyan Aurora Studio', nameUz: 'Moviy Aurora', descEn: 'Calm northern cyan & emerald lighting', descUz: 'Tinch moviy-yashil xona', cost: 80 },
  { id: 'r_sanctuary', kind: 'room', itemKey: 'sanctuary', nameEn: 'Golden Sanctuary', nameUz: 'Oltin Maskani', descEn: 'Warm twilight amber & indigo focus stage', descUz: 'Issiq oltin-tungi xona', cost: 140 },
];

export interface BadgeDef {
  id: string;
  labelEn: string;
  labelUz: string;
  descEn: string;
  descUz: string;
}

export const BADGE_DEFS: BadgeDef[] = [
  { id: 'first_task', labelEn: 'First Mission', labelUz: 'Birinchi missiya', descEn: 'Completed your first daily mission', descUz: 'Ilk kunlik missiyani bajardingiz' },
  { id: 'streak_3', labelEn: '3-Day Momentum', labelUz: '3 kunlik seriya', descEn: '3 consecutive active days', descUz: 'Ketma-ket 3 kun faol' },
  { id: 'streak_7', labelEn: 'Week Champion', labelUz: 'Hafta chempioni', descEn: '7 consecutive active days', descUz: 'Ketma-ket 7 kun faol' },
  { id: 'sat_diag', labelEn: 'Diagnostic Ready', labelUz: 'Diagnostika topshirildi', descEn: 'Completed SAT diagnostic baseline', descUz: 'SAT boshlang‘ich diagnostika' },
  { id: 'vocab_10', labelEn: 'Word Explorer', labelUz: 'So‘z kashfiyotchisi', descEn: 'Practiced 10+ academic words', descUz: '10+ akademik so‘z mashq qildi' },
  { id: 'focus_60', labelEn: 'Deep Focus', labelUz: 'Chuqur diqqat', descEn: 'Logged 60+ focus minutes', descUz: '60+ daqiqa fokus rejimi' },
  { id: 'goal_architect', labelEn: 'Goal Architect', labelUz: 'Maqsad me’mori', descEn: 'Created 3+ interconnected goals', descUz: '3+ bog‘langan maqsad tuzdi' },
  { id: 'level_5', labelEn: 'Level 5 Scholar', labelUz: '5-daraja olim', descEn: 'Reached Level 5 via steady habits', descUz: 'Barqaror odatlar bilan 5-daraja' },
  { id: 'bond_3', labelEn: 'Trusted Partner', labelUz: 'Ishonchli hamroh', descEn: 'Reached Companion Bond Level 3', descUz: 'Hamroh bilan 3-daraja rishta' },
];

export function xpForPriority(priority: PriorityLevel): number {
  switch (priority) {
    case 'critical':
      return 40;
    case 'high':
      return 30;
    case 'medium':
      return 20;
    default:
      return 10;
  }
}

export function difficultyFromPriority(priority: PriorityLevel): MissionDifficulty {
  if (priority === 'critical') return 'hard';
  if (priority === 'high') return 'medium';
  return 'easy';
}

export function calcLevel(xp: number): number {
  return Math.max(1, Math.floor(xp / 150) + 1);
}

export function xpIntoLevel(xp: number): { current: number; next: number; pct: number } {
  const next = 150;
  const current = xp % next;
  return { current, next, pct: Math.round((current / next) * 100) };
}

export function addDays(dateKey: string, delta: number): string {
  const d = new Date(dateKey + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

export function makeResource(idx: number, seed: string): ResourceLink {
  const base = VERIFIED_RESOURCE_LIBRARY[idx % VERIFIED_RESOURCE_LIBRARY.length];
  return {
    ...base,
    id: `res_${seed}_${idx}`,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function createDefaultMascotState(): MascotState {
  return {
    moodScore: 76, // Welcoming Happy start
    relationshipXp: 0,
    relationshipLevel: 1,
    lastCalculatedDate: todayInTashkent(),
    equippedOutfit: 'none',
    equippedRoom: 'midnight',
    unlockedOutfits: ['none'],
    unlockedRooms: ['midnight'],
    moodThresholds: {
      extremelyHappy: 85,
      happy: 70,
      neutral: 50,
      disappointed: 30,
    },
    moodHistory: [],
  };
}

export function createDefaultRecurringTemplates(today: string): RecurringTemplate[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'tpl_sat_vocab',
      title: 'SAT Vocabulary (20 Words)',
      description: 'Learn high-yield words with IPA, Uzbek meanings, collocations, and sentence patterns.',
      category: 'English',
      priority: 'high',
      difficulty: 'medium',
      rule: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      startDate: today,
      startTime: '07:00',
      estimatedMinutes: 30,
      xpReward: 25,
      active: true,
      goalId: 'goal_y_eng',
      resources: [makeResource(5, 'tplv'), makeResource(6, 'tplv')],
      createdAt: now,
    },
    {
      id: 'tpl_sat_rw',
      title: 'SAT Reading & Writing',
      description: 'Complete targeted passage structure, rhetoric, and grammar drills.',
      category: 'SAT',
      priority: 'critical',
      difficulty: 'hard',
      rule: 'weekdays',
      weekdays: [1, 2, 3, 4, 5],
      startDate: today,
      startTime: '07:30',
      estimatedMinutes: 45,
      xpReward: 40,
      active: true,
      goalId: 'goal_y_sat',
      resources: [makeResource(0, 'tplrw'), makeResource(1, 'tplrw')],
      createdAt: now,
    },
    {
      id: 'tpl_sat_math',
      title: 'SAT Mathematics & Desmos',
      description: 'Solve algebra, quadratics, and geometry sets with graphing calculator speed.',
      category: 'SAT',
      priority: 'critical',
      difficulty: 'hard',
      rule: 'weekdays',
      weekdays: [1, 2, 3, 4, 5],
      startDate: today,
      startTime: '08:30',
      estimatedMinutes: 60,
      xpReward: 40,
      active: true,
      goalId: 'goal_y_sat',
      resources: [makeResource(2, 'tplm'), makeResource(0, 'tplm')],
      createdAt: now,
    },
    {
      id: 'tpl_eng_listen',
      title: 'English Listening',
      description: 'Active listening with BBC Learning English or VOA transcripts.',
      category: 'English',
      priority: 'medium',
      difficulty: 'easy',
      rule: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      startDate: today,
      startTime: '09:45',
      estimatedMinutes: 20,
      xpReward: 20,
      active: true,
      goalId: 'goal_y_eng',
      resources: [makeResource(3, 'tplel'), makeResource(4, 'tplel')],
      createdAt: now,
    },
    {
      id: 'tpl_eng_speak',
      title: 'English Speaking Practice',
      description: 'Shadowing or 5-minute AI speaking session in English Center.',
      category: 'English',
      priority: 'medium',
      difficulty: 'medium',
      rule: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      startDate: today,
      startTime: '10:05',
      estimatedMinutes: 15,
      xpReward: 20,
      active: true,
      goalId: 'goal_y_eng',
      resources: [makeResource(3, 'tples')],
      createdAt: now,
    },
    {
      id: 'tpl_vocab_review',
      title: 'Vocabulary Review (Active Recall)',
      description: 'Quick spaced-repetition check or Lexicon Pulse 2D arcade round.',
      category: 'English',
      priority: 'high',
      difficulty: 'easy',
      rule: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      startDate: today,
      startTime: '10:15',
      estimatedMinutes: 15,
      xpReward: 15,
      active: true,
      goalId: 'goal_y_eng',
      resources: [makeResource(5, 'tplvr')],
      createdAt: now,
    },
    {
      id: 'tpl_daily_reading',
      title: 'Daily Reading (15 Pages)',
      description: 'Non-fiction or classic English book to deepen comprehension and focus.',
      category: 'Reading',
      priority: 'medium',
      difficulty: 'easy',
      rule: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      startDate: today,
      startTime: '19:30',
      estimatedMinutes: 25,
      xpReward: 20,
      active: true,
      resources: [],
      createdAt: now,
    },
    {
      id: 'tpl_daily_review',
      title: 'Evening Daily Review',
      description: 'Reflect on wins, unfinished work, and tomorrow’s #1 mission.',
      category: 'Personal',
      priority: 'medium',
      difficulty: 'easy',
      rule: 'daily',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      startDate: today,
      startTime: '21:15',
      estimatedMinutes: 10,
      xpReward: 15,
      active: true,
      resources: [],
      createdAt: now,
    },
  ];
}

/**
 * Checks whether a recurring template should produce a mission on dateKey.
 */
export function templateAppliesToDate(tpl: RecurringTemplate, dateKey: string): boolean {
  if (!tpl.active) return false;
  if (dateKey < tpl.startDate) return false;
  if (tpl.endDate && dateKey > tpl.endDate) return false;

  const dow = dayOfWeekFromDateKey(dateKey);
  if (tpl.rule === 'daily') return true;
  if (tpl.rule === 'weekdays') return dow >= 1 && dow <= 5;
  if (tpl.rule === 'weekly' || tpl.rule === 'custom') return tpl.weekdays.includes(dow);
  if (tpl.rule === 'monthly') {
    const targetDay = tpl.dayOfMonth || Number(tpl.startDate.slice(8, 10));
    return Number(dateKey.slice(8, 10)) === targetDay;
  }
  return false;
}

/**
 * Idempotent Recurring Task Engine:
 * Generates today's missions strictly once per (templateId, dateKey).
 * Preserves completed/incomplete history and never duplicates tasks on refresh.
 */
export function syncRecurringTasksForDate(state: FocusState, dateKey: string): FocusState {
  const existingKeys = new Set(
    state.tasks
      .filter((t) => t.templateId)
      .map((t) => `${t.templateId}__${t.deadline}`)
  );

  const now = new Date().toISOString();
  const additions: TaskItem[] = [];
  let nextOrder = state.tasks.length;

  for (const tpl of state.recurringTemplates) {
    if (!templateAppliesToDate(tpl, dateKey)) continue;
    const key = `${tpl.id}__${dateKey}`;
    if (existingKeys.has(key)) continue;

    additions.push({
      id: `rec_${tpl.id}_${dateKey}`, // deterministic ID guarantees uniqueness across devices too
      title: tpl.title,
      description: tpl.description,
      category: tpl.category,
      priority: tpl.priority,
      difficulty: tpl.difficulty,
      deadline: dateKey,
      startTime: tpl.startTime,
      estimatedMinutes: tpl.estimatedMinutes,
      actualMinutes: 0,
      status: 'todo',
      recurring: tpl.rule,
      templateId: tpl.id,
      isRecurringInstance: true,
      subtasks: [],
      attachments: [],
      notes: '',
      resources: tpl.resources.map((r, i) => ({
        ...r,
        id: `res_${tpl.id}_${dateKey}_${i}`,
        completed: false,
      })),
      goalId: tpl.goalId,
      xpReward: tpl.xpReward,
      order: nextOrder++,
      createdAt: now,
      updatedAt: now,
    });
    existingKeys.add(key);
  }

  if (additions.length === 0) return state;
  return {
    ...state,
    tasks: [...state.tasks, ...additions],
  };
}

/**
 * Persistent Daily Mascot Emotional Algorithm (0-100):
 * Runs ONCE per passed day (tracked via mascot.lastCalculatedDate) so refreshes never double-penalize.
 * Planned rest days incur zero penalty.
 */
export function evaluateDailyMoodIfNeeded(state: FocusState, today: string): FocusState {
  const last = state.mascot.lastCalculatedDate;
  if (!last || last >= today) return state;

  let moodScore = state.mascot.moodScore;
  let relXp = state.mascot.relationshipXp;
  const history = [...state.mascot.moodHistory];
  const restSet = new Set(state.profile.plannedRestDays || []);

  // Process up to the last 7 missed calendar days safely
  let cursor = last;
  let guard = 0;
  while (cursor < today && guard < 7) {
    guard += 1;
    if (restSet.has(cursor)) {
      history.unshift({
        dateKey: cursor,
        score: moodScore,
        delta: 0,
        reason: 'Planned rest day (no penalty)',
      });
    } else {
      const dayTasks = state.tasks.filter((t) => t.deadline === cursor);
      if (dayTasks.length > 0) {
        const missedImportant = dayTasks.filter(
          (t) => t.status !== 'done' && (t.priority === 'critical' || t.priority === 'high')
        ).length;
        const missedAny = dayTasks.filter((t) => t.status !== 'done').length;
        const completedCount = dayTasks.filter((t) => t.status === 'done').length;

        let delta = 0;
        if (missedImportant > 0) delta -= missedImportant * 5;
        if (missedAny >= 3 && completedCount === 0) delta -= 5;
        if (completedCount === dayTasks.length) relXp += 15;
        else if (missedAny === dayTasks.length) relXp = Math.max(0, relXp - 5);

        moodScore = Math.max(0, Math.min(100, moodScore + delta));
        history.unshift({
          dateKey: cursor,
          score: moodScore,
          delta,
          reason:
            delta < 0
              ? `Missed ${missedAny} scheduled mission(s)`
              : `Completed ${completedCount}/${dayTasks.length} missions`,
        });
      }
    }
    cursor = addDays(cursor, 1);
  }

  return {
    ...state,
    mascot: {
      ...state.mascot,
      moodScore,
      relationshipXp: relXp,
      relationshipLevel: Math.max(1, Math.min(10, Math.floor(relXp / 100) + 1)),
      lastCalculatedDate: today,
      moodHistory: history.slice(0, 30),
    },
  };
}

export function createInitialFocusState(): FocusState {
  const today = todayInTashkent();
  const now = new Date().toISOString();

  const globalResources: ResourceLink[] = VERIFIED_RESOURCE_LIBRARY.map((item, i) => ({
    ...item,
    id: `lib_${i + 1}`,
    completed: false,
    createdAt: now,
  }));

  const goals: GoalItem[] = [
    {
      id: 'goal_y_sat',
      title: 'Reach 1200+ on the Digital SAT',
      description: 'Build strong Reading & Writing accuracy and consistent Algebra/Advanced Math speed using official practice tests.',
      horizon: 'yearly',
      category: 'SAT',
      priority: 'critical',
      deadline: '2027-03-06',
      progress: 0,
      milestones: [
        { id: 'ms_1', title: 'Complete initial diagnostic & identify weak skills', done: false, dueDate: addDays(today, 3) },
        { id: 'ms_2', title: 'Master Linear Equations & Core Grammar rules', done: false, dueDate: addDays(today, 30) },
        { id: 'ms_3', title: 'Score 1100+ on a timed full practice test', done: false, dueDate: addDays(today, 60) },
        { id: 'ms_4', title: 'Consistently hit 1200+ across two full practice exams', done: false, dueDate: '2027-02-20' },
      ],
      subtasks: [
        { id: 'gst_1', title: 'Set up College Board Bluebook account', done: false },
        { id: 'gst_2', title: 'Track every mistake in Mistake Notebook', done: false },
      ],
      notes: 'Practice estimates track growth; always validate on official College Board full-length Bluebook tests.',
      status: 'active',
      resources: [makeResource(0, 'gsat'), makeResource(1, 'gsat'), makeResource(2, 'gsat')],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'goal_y_eng',
      title: 'Master Academic English by March 6, 2027',
      description: 'Build daily vocabulary fluency, listening comprehension, and structured speaking confidence.',
      horizon: 'yearly',
      category: 'English',
      priority: 'high',
      deadline: '2027-03-06',
      progress: 0,
      milestones: [
        { id: 'ms_e1', title: 'Learn & review first 150 high-yield SAT words', done: false, dueDate: addDays(today, 14) },
        { id: 'ms_e2', title: 'Complete 30 days of 15-minute listening & speaking', done: false, dueDate: addDays(today, 35) },
      ],
      subtasks: [],
      notes: 'Use active recall and short daily speaking prompts in English Center.',
      status: 'active',
      resources: [makeResource(3, 'geng'), makeResource(5, 'geng')],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'goal_m_foundation',
      title: 'Protect the 07:00–10:30 Morning Study Block',
      description: 'Steady 3h30m rhythm without phone distractions.',
      horizon: 'monthly',
      parentId: 'goal_y_sat',
      category: 'Personal',
      priority: 'high',
      deadline: addDays(today, 30),
      progress: 0,
      milestones: [
        { id: 'ms_m1', title: 'Complete 5 consecutive morning blocks', done: false, dueDate: addDays(today, 7) },
      ],
      subtasks: [],
      notes: '',
      status: 'active',
      resources: [],
      createdAt: now,
      updatedAt: now,
    },
  ];

  const habits: HabitItem[] = [
    { id: 'hab_1', title: '07:00 Morning Start', category: 'Personal', targetPerWeek: 6, streak: 0, history: {}, createdAt: now },
    { id: 'hab_2', title: '20 Vocab Words Active Recall', category: 'English', targetPerWeek: 7, streak: 0, history: {}, createdAt: now },
    { id: 'hab_3', title: 'SAT Mistake Log Review', category: 'SAT', targetPerWeek: 5, streak: 0, history: {}, createdAt: now },
    { id: 'hab_4', title: 'Read 15 Pages Non-Fiction', category: 'Reading', targetPerWeek: 5, streak: 0, history: {}, createdAt: now },
    { id: 'hab_5', title: '30m Exercise or Walk', category: 'Exercise', targetPerWeek: 5, streak: 0, history: {}, createdAt: now },
  ];

  const base: FocusState = {
    profile: {
      name: 'Scholar',
      language: 'en',
      timezone: 'Asia/Tashkent',
      theme: 'indigo',
      xp: 0,
      coins: 50, // welcoming starter coins for first companion preview
      level: 1,
      streakDays: 0,
      lastActiveDate: today,
      plannedRestDays: [],
      satTarget: 1200,
      englishMilestoneDate: '2027-03-06',
      englishLevel: 'Unassessed',
      satDiagnosticDone: false,
      availableStudyHours: 3.5,
      preferredVoice: 'Zephyr',
      studyBlocks: DEFAULT_STUDY_BLOCKS,
      widgets: DEFAULT_WIDGETS,
      enabledModules: {
        notes: true,
        books: true,
        vision: true,
        finance: true,
      },
      badges: [],
      notificationsEnabled: false,
    },
    mascot: createDefaultMascotState(),
    recurringTemplates: createDefaultRecurringTemplates(today),
    challenges: { claimedIds: {} },
    tasks: [],
    goals,
    habits,
    moods: [],
    studySessions: [],
    satResults: [],
    satMistakes: [],
    vocabProgress: {},
    reviews: [],
    globalResources,
    notes: [
      {
        id: 'note_1',
        title: 'Digital SAT 1200+ Strategy',
        content: 'Consistency beats cramming. Protect the 07:00–10:30 morning window, learn Desmos shortcuts, and log every mistake in your Mistake Notebook.',
        tag: 'note',
        updatedAt: now,
      },
    ],
    chats: [],
  };

  return syncRecurringTasksForDate(base, today);
}

/**
 * Safely migrates existing saved state so new fields never break older records.
 */
export function normalizeFocusState(raw: Partial<FocusState>): FocusState {
  const defaults = createInitialFocusState();
  const today = todayInTashkent();

  const merged: FocusState = {
    ...defaults,
    ...raw,
    profile: {
      ...defaults.profile,
      ...(raw.profile || {}),
      coins: typeof raw.profile?.coins === 'number' ? raw.profile.coins : 50,
      plannedRestDays: Array.isArray(raw.profile?.plannedRestDays) ? raw.profile.plannedRestDays : [],
      studyBlocks: raw.profile?.studyBlocks?.length ? raw.profile.studyBlocks : defaults.profile.studyBlocks,
      widgets: raw.profile?.widgets?.length ? raw.profile.widgets : defaults.profile.widgets,
      enabledModules: {
        ...defaults.profile.enabledModules,
        ...(raw.profile?.enabledModules || {}),
      },
    },
    mascot: raw.mascot
      ? {
          ...defaults.mascot,
          ...raw.mascot,
          moodThresholds: {
            ...defaults.mascot.moodThresholds,
            ...(raw.mascot.moodThresholds || {}),
          },
          unlockedOutfits: Array.isArray(raw.mascot.unlockedOutfits) && raw.mascot.unlockedOutfits.length
            ? raw.mascot.unlockedOutfits
            : ['none'],
          unlockedRooms: Array.isArray(raw.mascot.unlockedRooms) && raw.mascot.unlockedRooms.length
            ? raw.mascot.unlockedRooms
            : ['midnight'],
          moodHistory: Array.isArray(raw.mascot.moodHistory) ? raw.mascot.moodHistory : [],
        }
      : defaults.mascot,
    recurringTemplates:
      Array.isArray(raw.recurringTemplates) && raw.recurringTemplates.length > 0
        ? raw.recurringTemplates
        : createDefaultRecurringTemplates(today),
    challenges: raw.challenges?.claimedIds ? raw.challenges : { claimedIds: {} },
    tasks: Array.isArray(raw.tasks) ? raw.tasks : [],
    goals: Array.isArray(raw.goals) ? raw.goals : defaults.goals,
    habits: Array.isArray(raw.habits) ? raw.habits : defaults.habits,
    moods: Array.isArray(raw.moods) ? raw.moods : [],
    studySessions: Array.isArray(raw.studySessions) ? raw.studySessions : [],
    satResults: Array.isArray(raw.satResults) ? raw.satResults : [],
    satMistakes: Array.isArray(raw.satMistakes) ? raw.satMistakes : [],
    vocabProgress: raw.vocabProgress && typeof raw.vocabProgress === 'object' ? raw.vocabProgress : {},
    reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
    globalResources:
      Array.isArray(raw.globalResources) && raw.globalResources.length
        ? raw.globalResources
        : defaults.globalResources,
    notes: Array.isArray(raw.notes) ? raw.notes : defaults.notes,
    chats: Array.isArray(raw.chats) ? raw.chats : [],
  };

  // Run daily mood calculation once per missed day, then idempotent recurring task generation for today
  const afterMood = evaluateDailyMoodIfNeeded(merged, today);
  return syncRecurringTasksForDate(afterMood, today);
}

export function loadLocalFocusState(): FocusState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialFocusState();
    return normalizeFocusState(JSON.parse(raw) as Partial<FocusState>);
  } catch {
    return createInitialFocusState();
  }
}

export function saveLocalFocusState(state: FocusState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export async function loadCloudFocusState(uid: string): Promise<FocusState | null> {
  const path = `focusUsers/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'focusUsers', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    if (!data?.stateJson || typeof data.stateJson !== 'string') return null;
    return normalizeFocusState(JSON.parse(data.stateJson) as Partial<FocusState>);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
    return null;
  }
}

export async function saveCloudFocusState(uid: string, email: string | null | undefined, state: FocusState): Promise<void> {
  const path = `focusUsers/${uid}`;
  const serialized = JSON.stringify(state);
  if (serialized.length > 780_000) return;
  try {
    const snap = await getDoc(doc(db, 'focusUsers', uid));
    if (snap.exists()) {
      await setDoc(
        doc(db, 'focusUsers', uid),
        { stateJson: serialized, updatedAt: serverTimestamp() },
        { merge: true }
      );
    } else {
      await setDoc(doc(db, 'focusUsers', uid), {
        uid,
        ...(email ? { email } : {}),
        stateJson: serialized,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function computeBadges(state: FocusState): string[] {
  const earned = new Set(state.profile.badges);
  if (state.tasks.some((t) => t.status === 'done')) earned.add('first_task');
  if (state.profile.streakDays >= 3) earned.add('streak_3');
  if (state.profile.streakDays >= 7) earned.add('streak_7');
  if (state.profile.satDiagnosticDone || state.satResults.length > 0) earned.add('sat_diag');
  if (Object.keys(state.vocabProgress).length >= 10) earned.add('vocab_10');
  const totalFocusMins = state.studySessions.reduce((acc, s) => acc + s.actualMinutes, 0);
  if (totalFocusMins >= 60) earned.add('focus_60');
  if (state.goals.length >= 3) earned.add('goal_architect');
  if (state.profile.level >= 5) earned.add('level_5');
  if (state.mascot.relationshipLevel >= 3) earned.add('bond_3');
  return Array.from(earned);
}

export function computeHabitStreak(history: Record<string, boolean>): number {
  const today = todayInTashkent();
  let streak = 0;
  let cursor = history[today] ? today : addDays(today, -1);
  while (history[cursor]) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/**
 * Translates persistent 0-100 mood score + time of day + celebration event
 * into one of the 8 emotional states and supportive speech bubble copy.
 */
export function computeMascotEmotion(
  state: FocusState,
  recentCelebration: boolean
): { emotion: MascotEmotion; labelEn: string; labelUz: string; messageEn: string; messageUz: string } {
  const today = todayInTashkent();
  const todayTasks = state.tasks.filter((t) => t.deadline === today);
  const doneCount = todayTasks.filter((t) => t.status === 'done').length;
  const isRestDay = state.profile.plannedRestDays.includes(today);
  const score = state.mascot.moodScore;
  const th = state.mascot.moodThresholds;

  if (recentCelebration) {
    return {
      emotion: 'celebrating',
      labelEn: 'Celebrating',
      labelUz: 'Bayram qilmoqda',
      messageEn: "YOU DID IT! That effort was awesome — I'm proud to grow with you!",
      messageUz: 'QOYIL! Ajoyib harakat — siz bilan birga rivojlanayotganimdan faxrlanaman!',
    };
  }

  const hour = currentHourInTashkent();
  if (hour >= 23 || hour < 5) {
    return {
      emotion: 'sleeping',
      labelEn: 'Sleeping',
      labelUz: 'Uxlamoqda',
      messageEn: 'Zzz... Late night in Tashkent. Good sleep locks in everything you studied.',
      messageUz: 'Toshkentda kech bo‘ldi... Yaxshi uyqu o‘rganganlaringizni xotirada saqlaydi.',
    };
  }

  if (isRestDay) {
    return {
      emotion: 'happy',
      labelEn: 'Rest Day',
      labelUz: 'Dam olish kuni',
      messageEn: 'Planned rest day! Recharging keeps your streak strong with zero penalty.',
      messageUz: 'Rejalashtirilgan dam olish kuni! Quvvat to‘plash ham muvaffaqiyat qismidir.',
    };
  }

  if (todayTasks.length > 0 && doneCount === todayTasks.length) {
    return {
      emotion: 'extremely_happy',
      labelEn: 'Extremely Happy',
      labelUz: 'Juda xursand',
      messageEn: "YOU DID IT! Today was amazing! I'm so proud of you!",
      messageUz: 'BAJARDINGIZ! Bugun ajoyib kun bo‘ldi! Siz bilan faxrlanaman!',
    };
  }

  if (state.profile.streakDays >= 4 && score >= th.happy) {
    return {
      emotion: 'excited',
      labelEn: 'Excited',
      labelUz: 'Hayajonlangan',
      messageEn: `${state.profile.streakDays}-day streak and rising! Let's conquer today's missions together!`,
      messageUz: `${state.profile.streakDays} kunlik seriya! Bugungi missiyalarni birga zabt etamiz!`,
    };
  }

  if (score >= th.extremelyHappy) {
    return {
      emotion: 'extremely_happy',
      labelEn: 'Extremely Happy',
      labelUz: 'Juda xursand',
      messageEn: 'Your consistency is shining bright! Ready for your next mission?',
      messageUz: 'Barqarorligingiz ajoyib! Keyingi missiyaga tayyormisiz?',
    };
  }

  if (score >= th.happy) {
    return {
      emotion: 'happy',
      labelEn: 'Happy',
      labelUz: 'Xursand',
      messageEn: "Great work! We're making strong progress together!",
      messageUz: 'Ajoyib ish! Birgalikda zo‘r natijaga boryapmiz!',
    };
  }

  if (score >= th.neutral) {
    return {
      emotion: 'neutral',
      labelEn: 'Neutral',
      labelUz: 'Xotirjam',
      messageEn: `We still have ${todayTasks.length - doneCount} mission(s) today. One small focus block gets us rolling!`,
      messageUz: `Bugun ${todayTasks.length - doneCount} ta missiya qoldi. Kichik 15 daqiqadan boshlaylik!`,
    };
  }

  if (score >= th.disappointed) {
    return {
      emotion: 'disappointed',
      labelEn: 'Disappointed',
      labelUz: 'Ranjigan',
      messageEn: "Hey... we still have some work to do. Let's pick one easy mission and try again!",
      messageUz: 'Hey... hali qilinadigan ishlar bor. Keling, bitta oson missiyadan qayta boshlaymiz!',
    };
  }

  return {
    emotion: 'sad',
    labelEn: 'Sad',
    labelUz: 'Xafa',
    messageEn: "I missed our productive day. No guilt — let's restart gently and make today count!",
    messageUz: 'Samarali kunlarimizni sog‘indim. Xavotir olmang, bugundan yengil boshlaymiz!',
  };
}

export function recalcGoalProgress(goals: GoalItem[], tasks: TaskItem[]): GoalItem[] {
  return goals.map((g) => {
    const relatedTasks = tasks.filter((t) => t.goalId === g.id);
    const msTotal = g.milestones.length;
    const msDone = g.milestones.filter((m) => m.done).length;
    const stTotal = g.subtasks.length;
    const stDone = g.subtasks.filter((s) => s.done).length;
    const tkTotal = relatedTasks.length;
    const tkDone = relatedTasks.filter((t) => t.status === 'done').length;

    const totalUnits = msTotal + stTotal + tkTotal;
    if (totalUnits === 0) return g;
    const doneUnits = msDone + stDone + tkDone;
    return {
      ...g,
      progress: Math.round((doneUnits / totalUnits) * 100),
      status: doneUnits === totalUnits ? 'completed' : g.status === 'completed' ? 'active' : g.status,
    };
  });
}
