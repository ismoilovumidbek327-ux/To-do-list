export type Language = 'uz' | 'en';

export type MentorMode =
  | 'strict'
  | 'friendly'
  | 'strategic'
  | 'motivational'
  | 'business'
  | 'english';

export type VoiceName = 'Zephyr' | 'Kore' | 'Puck' | 'Charon' | 'Fenrir';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type NavSection =
  | 'dashboard'
  | 'mentor'
  | 'biographies'
  | 'business'
  | 'english'
  | 'knowledge'
  | 'growth'
  | 'motivation'
  | 'goals'
  | 'settings';

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  language: Language;
  englishLevel: CefrLevel;
  streakDays: number;
  completedActivities: number;
  mentorMode: MentorMode;
  preferredVoice: VoiceName;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GoalItem {
  id: string;
  userId: string;
  title: string;
  horizon: 'daily' | 'weekly' | 'monthly';
  category: string;
  completed: boolean;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface HabitItem {
  id: string;
  userId: string;
  title: string;
  streak: number;
  lastCompletedDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface JournalEntry {
  id: string;
  userId: string;
  dateKey: string;
  accomplished: string;
  learned: string;
  mistakes: string;
  improve: string;
  tomorrow: string;
  aiFeedback: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MemoryItem {
  id: string;
  userId: string;
  category: 'goal' | 'business' | 'learning' | 'decision' | 'preference';
  content: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ChatMessage {
  id: string;
  userId?: string;
  channel: 'mentor' | 'english';
  role: 'user' | 'assistant';
  content: string;
  mode: string;
  createdAt?: unknown;
}

export interface BusinessPlanData {
  title: string;
  executiveSummary: string;
  marketAnalysis: string;
  customerProfile: string;
  competitorAnalysis: string;
  productDescription: string;
  marketingStrategy: string;
  financialModel: string;
  risks: string[];
  growthStrategy: string;
  actionPlan30: string[];
  actionPlan60: string[];
  actionPlan90: string[];
}

export interface SavedBusinessPlan {
  id: string;
  userId: string;
  title: string;
  idea: string;
  market: string;
  budget: string;
  executiveSummary: string;
  planData: BusinessPlanData;
  createdAt?: unknown;
}

export interface LocalizedText {
  en: string;
  uz: string;
}

export interface BiographyTimelineItem {
  year: string;
  event: LocalizedText;
}

export interface BiographyQuote {
  text: LocalizedText;
  source: string;
}

export interface BiographyPerson {
  id: string;
  name: string;
  category: string;
  categoryUz: string;
  era: string;
  dates: string;
  origin: LocalizedText;
  initials: string;
  accentHex: string;
  portraitUrl?: string;
  tagline: LocalizedText;
  childhood: LocalizedText;
  education: LocalizedText;
  difficulties: LocalizedText;
  careerBeginnings: LocalizedText;
  achievements: LocalizedText[];
  keyDecisions: LocalizedText[];
  strategies: LocalizedText[];
  habits: LocalizedText;
  leadershipPrinciples: LocalizedText[];
  quotes: BiographyQuote[];
  mistakesAndLessons: LocalizedText;
  philosophy: LocalizedText;
  practicalAdvice: LocalizedText;
  timeline: BiographyTimelineItem[];
  recommendedResources: string[];
}
