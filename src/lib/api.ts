import { BusinessPlanData, Language, MentorMode, VoiceName } from '../types';

async function postJson<T>(url: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function sendMentorMessage(params: {
  message: string;
  mode: MentorMode;
  language: Language;
  userContext: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<{ reply: string }> {
  return postJson('/api/mentor/chat', params);
}

export async function analyzeBiography(params: {
  personName: string;
  category: string;
  biographySummary: string;
  userGoals: string;
  language: Language;
}): Promise<{ analysis: string }> {
  return postJson('/api/biography/analyze', params);
}

export async function dialogueWithIdeas(params: {
  personName: string;
  philosophy: string;
  question: string;
  language: Language;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<{ reply: string }> {
  return postJson('/api/biography/dialogue', params);
}

export async function getStartupStepGuidance(params: {
  stepNumber: number;
  stepTitle: string;
  idea: string;
  market: string;
  userInput: string;
  language: Language;
}): Promise<{ guidance: string }> {
  return postJson('/api/business/step', params);
}

export async function generateBusinessPlan(params: {
  idea: string;
  targetAudience: string;
  budget: string;
  market: string;
  language: Language;
}): Promise<{ plan: BusinessPlanData }> {
  return postJson('/api/business/plan', params);
}

export interface EnglishPracticeResult {
  reply: string;
  followUpQuestion: string;
  corrections: Array<{ original: string; corrected: string; explanationUz: string }>;
  naturalExpressions: Array<{ phrase: string; meaningUz: string }>;
  pronunciationTips: string;
  fluencyFeedbackUz: string;
}

export async function practiceEnglish(params: {
  message: string;
  topic: string;
  level: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<EnglishPracticeResult> {
  return postJson('/api/english/practice', params);
}

export interface EnglishAssessmentResult {
  cefrLevel: string;
  strengthsUz: string;
  weaknessesUz: string;
  recommendedFocusUz: string;
  dailyPracticeTaskEn: string;
}

export async function assessEnglishLevel(sample: string): Promise<EnglishAssessmentResult> {
  return postJson('/api/english/assess', { sample });
}

export async function analyzeReflection(params: {
  accomplished: string;
  learned: string;
  mistakes: string;
  improve: string;
  tomorrow: string;
  language: Language;
}): Promise<{ feedback: string }> {
  return postJson('/api/journal/reflect', params);
}

export async function askKnowledge(params: {
  question: string;
  category: string;
  language: Language;
}): Promise<{ answer: string; sources: Array<{ url: string; title?: string }> }> {
  return postJson('/api/knowledge/ask', params);
}

export interface HistoricalStoryResult {
  title: string;
  figure: string;
  era: string;
  story: string;
  lesson: string;
  challengeToday: string;
}

export async function fetchMotivationStory(params: {
  focus: string;
  language: Language;
}): Promise<HistoricalStoryResult> {
  return postJson('/api/motivation/story', params);
}

export async function synthesizeSpeech(params: {
  text: string;
  voice: VoiceName;
  language: Language;
}): Promise<{ audioBase64: string; mimeType: string }> {
  return postJson('/api/tts', params);
}

export async function transcribeAudio(params: {
  audioBase64: string;
  mimeType: string;
}): Promise<{ text: string }> {
  return postJson('/api/transcribe', params);
}
