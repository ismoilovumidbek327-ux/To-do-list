export type Language = 'en' | 'uz';

export type NavSection =
  | 'dashboard'
  | 'tasks'
  | 'calendar'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'sat'
  | 'english'
  | 'habits'
  | 'focus'
  | 'mentor'
  | 'analytics'
  | 'resources'
  | 'rewards'
  | 'settings';

export type TaskCategory =
  | 'SAT'
  | 'English'
  | 'Education'
  | 'Health'
  | 'Personal'
  | 'Business'
  | 'Reading'
  | 'Exercise'
  | 'Other';

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';

export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'postponed';

export type RecurringRule = 'none' | 'daily' | 'weekdays' | 'weekly' | 'monthly' | 'custom';

export type MissionDifficulty = 'easy' | 'medium' | 'hard';

export type ResourceType =
  | 'website'
  | 'youtube'
  | 'course'
  | 'pdf'
  | 'article'
  | 'vocabulary'
  | 'sat'
  | 'gdoc'
  | 'custom';

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  description: string;
  notes?: string;
  completed: boolean;
  aiRecommended?: boolean;
  verified?: boolean;
  category?: TaskCategory;
  createdAt: string;
}

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface AttachmentNote {
  id: string;
  name: string;
  note: string;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: PriorityLevel;
  difficulty?: MissionDifficulty;
  deadline: string; // YYYY-MM-DD (instance date)
  startTime?: string; // HH:mm
  estimatedMinutes: number;
  actualMinutes: number;
  status: TaskStatus;
  recurring: RecurringRule;
  templateId?: string; // links generated instances to RecurringTemplate (prevents duplicates!)
  isRecurringInstance?: boolean;
  timerPaused?: boolean;
  subtasks: Subtask[];
  attachments: AttachmentNote[];
  notes: string;
  resources: ResourceLink[];
  goalId?: string;
  xpReward: number;
  order: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface RecurringTemplate {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: PriorityLevel;
  difficulty: MissionDifficulty;
  rule: 'daily' | 'weekdays' | 'weekly' | 'monthly' | 'custom';
  weekdays: number[]; // 0=Sun..6=Sat (used for 'weekdays', 'weekly', 'custom')
  dayOfMonth?: number; // 1..31 (used for 'monthly')
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD optional
  startTime: string; // HH:mm
  estimatedMinutes: number;
  xpReward: number;
  active: boolean;
  resources: ResourceLink[];
  goalId?: string;
  createdAt: string;
}

export type GoalHorizon = 'yearly' | 'monthly' | 'weekly' | 'daily' | 'life';

export interface GoalMilestone {
  id: string;
  title: string;
  done: boolean;
  dueDate?: string;
}

export interface GoalItem {
  id: string;
  title: string;
  description: string;
  horizon: GoalHorizon;
  parentId?: string;
  category: TaskCategory;
  priority: PriorityLevel;
  deadline: string;
  progress: number; // 0..100
  milestones: GoalMilestone[];
  subtasks: Subtask[];
  notes: string;
  status: 'active' | 'completed' | 'paused';
  resources: ResourceLink[];
  createdAt: string;
  updatedAt: string;
}

export type MascotEmotion =
  | 'extremely_happy'
  | 'happy'
  | 'excited'
  | 'neutral'
  | 'disappointed'
  | 'sad'
  | 'sleeping'
  | 'celebrating';

export type MascotOutfit = 'none' | 'crown' | 'glasses' | 'scarf' | 'wings' | 'cyber_halo';

export type CompanionRoom = 'midnight' | 'nebula' | 'aurora' | 'sanctuary';

export interface MoodThresholds {
  extremelyHappy: number; // default 85
  happy: number;          // default 70
  neutral: number;        // default 50
  disappointed: number;   // default 30
}

export interface MascotState {
  moodScore: number; // persistent 0..100
  relationshipXp: number;
  relationshipLevel: number; // 1..10
  lastCalculatedDate: string; // YYYY-MM-DD so each day's mood delta runs ONCE
  lastDailyBonusDate?: string; // tracks +15 all-priority bonus once per day
  equippedOutfit: MascotOutfit;
  equippedRoom: CompanionRoom;
  unlockedOutfits: MascotOutfit[];
  unlockedRooms: CompanionRoom[];
  moodThresholds: MoodThresholds;
  moodHistory: Array<{ dateKey: string; score: number; delta: number; reason: string }>;
}

export type MoodTag = 'happy' | 'motivated' | 'tired' | 'stressed' | 'sad' | 'focused';

export interface MoodEntry {
  id: string;
  dateKey: string; // YYYY-MM-DD
  mood: MoodTag;
  energy: number; // 1..5
  note: string;
  createdAt: string;
}

export interface HabitItem {
  id: string;
  title: string;
  category: TaskCategory;
  targetPerWeek: number;
  streak: number;
  history: Record<string, boolean>; // YYYY-MM-DD -> true
  createdAt: string;
}

export interface StudySession {
  id: string;
  taskId?: string;
  taskTitle: string;
  category: TaskCategory;
  plannedMinutes: number;
  actualMinutes: number;
  dateKey: string;
  completedAt: string;
}

export type SATSection = 'reading_writing' | 'math';

export type SATSkill =
  | 'Information & Ideas'
  | 'Craft & Structure'
  | 'Expression of Ideas'
  | 'Standard English Conventions'
  | 'Algebra'
  | 'Advanced Math'
  | 'Problem-Solving & Data Analysis'
  | 'Geometry & Trigonometry';

export interface SATQuestion {
  id: string;
  section: SATSection;
  skill: SATSkill;
  difficulty: 'easy' | 'medium' | 'hard';
  passage?: string;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  concept: string;
}

export interface SATResult {
  id: string;
  dateKey: string;
  kind: 'diagnostic' | 'drill' | 'full_practice';
  rwScoreEstimate: number;
  mathScoreEstimate: number;
  totalEstimate: number;
  accuracy: number;
  questionsCount: number;
  weakSkills: SATSkill[];
  createdAt: string;
}

export interface SATMistake {
  id: string;
  questionId: string;
  skill: SATSkill;
  section: SATSection;
  prompt: string;
  userChoice: string;
  correctChoice: string;
  analysis?: {
    whyWrong: string;
    whyRight: string;
    concept: string;
    howToRecognize: string;
    howToAvoid: string;
  };
  reviewed: boolean;
  createdAt: string;
}

export interface VocabWord {
  id: string;
  word: string;
  ipa: string;
  uzMeaning: string;
  enDefinition: string;
  contextualMeaning: string;
  collocations: string[];
  phrases: string[];
  sentencePattern: string;
  satExample: string;
  synonyms: string[];
  antonyms: string[];
  difficulty: 1 | 2 | 3;
}

export interface VocabReviewState {
  wordId: string;
  ease: number;
  intervalDays: number;
  reps: number;
  nextReviewDate: string;
  lastResult?: 'again' | 'hard' | 'good' | 'easy';
  mastered: boolean;
}

export interface DailyReviewEntry {
  id: string;
  kind: 'daily' | 'weekly';
  dateKey: string;
  accomplished: string;
  unfinished: string;
  difficult: string;
  learned: string;
  productivityRating: number;
  improveTomorrow: string;
  aiReport: string;
  createdAt: string;
}

export interface NoteEntry {
  id: string;
  title: string;
  content: string;
  tag: 'note' | 'journal' | 'book' | 'vision' | 'finance';
  meta?: string;
  updatedAt: string;
}

export interface ChatTurn {
  id: string;
  channel: 'mentor' | 'english';
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface StudyBlock {
  id: string;
  start: string;
  end: string;
  title: string;
  category: TaskCategory;
  kind: 'study' | 'break';
}

export type WidgetId =
  | 'mascot'
  | 'progress'
  | 'schedule'
  | 'sat'
  | 'english'
  | 'streak_xp'
  | 'deadlines'
  | 'weekly'
  | 'ai_rec';

export interface WidgetConfig {
  id: WidgetId;
  visible: boolean;
  span: 1 | 2;
  order: number;
}

export interface ChallengeClaimState {
  claimedIds: Record<string, string>; // challengeId -> dateKey/weekKey when claimed
}

export interface UserProfile {
  name: string;
  language: Language;
  timezone: string;
  theme: 'indigo' | 'ocean' | 'emerald' | 'amber';
  xp: number;
  coins: number;
  level: number;
  streakDays: number;
  lastActiveDate: string;
  plannedRestDays: string[]; // YYYY-MM-DD dates marked as intentional rest (no mood/streak penalty)
  satTarget: number;
  englishMilestoneDate: string;
  englishLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Unassessed';
  satDiagnosticDone: boolean;
  availableStudyHours: number;
  preferredVoice: 'Zephyr' | 'Kore' | 'Puck' | 'Charon' | 'Fenrir';
  studyBlocks: StudyBlock[];
  widgets: WidgetConfig[];
  enabledModules: {
    notes: boolean;
    books: boolean;
    vision: boolean;
    finance: boolean;
  };
  badges: string[];
  notificationsEnabled: boolean;
}

export interface FocusState {
  profile: UserProfile;
  mascot: MascotState;
  recurringTemplates: RecurringTemplate[];
  challenges: ChallengeClaimState;
  tasks: TaskItem[];
  goals: GoalItem[];
  habits: HabitItem[];
  moods: MoodEntry[];
  studySessions: StudySession[];
  satResults: SATResult[];
  satMistakes: SATMistake[];
  vocabProgress: Record<string, VocabReviewState>;
  reviews: DailyReviewEntry[];
  globalResources: ResourceLink[];
  notes: NoteEntry[];
  chats: ChatTurn[];
}
