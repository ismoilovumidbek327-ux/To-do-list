import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  BusinessPlanData,
  CefrLevel,
  ChatMessage,
  GoalItem,
  HabitItem,
  JournalEntry,
  Language,
  MemoryItem,
  MentorMode,
  SavedBusinessPlan,
  UserProfile,
  VoiceName,
} from '../types';

export function todayDateKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export async function ensureUserProfile(
  uid: string,
  displayName: string,
  email: string | null | undefined,
  defaultLang: Language
): Promise<UserProfile> {
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    const profile: UserProfile = {
      uid,
      displayName: (displayName || 'Builder').slice(0, 120),
      email: (email || '').slice(0, 200),
      language: defaultLang,
      englishLevel: 'B1',
      streakDays: 1,
      completedActivities: 0,
      mentorMode: 'strict',
      preferredVoice: 'Zephyr',
    };
    await setDoc(ref, {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return profile;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
  }
}

export async function updateUserProfileFields(
  uid: string,
  updates: Partial<{
    displayName: string;
    language: Language;
    englishLevel: CefrLevel;
    streakDays: number;
    completedActivities: number;
    mentorMode: MentorMode;
    preferredVoice: VoiceName;
  }>
): Promise<void> {
  const ref = doc(db, 'users', uid);
  const safe: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.displayName !== undefined) safe.displayName = updates.displayName.slice(0, 120);
  if (updates.language !== undefined) safe.language = updates.language;
  if (updates.englishLevel !== undefined) safe.englishLevel = updates.englishLevel;
  if (updates.streakDays !== undefined) safe.streakDays = Math.max(0, Math.floor(updates.streakDays));
  if (updates.completedActivities !== undefined)
    safe.completedActivities = Math.max(0, Math.floor(updates.completedActivities));
  if (updates.mentorMode !== undefined) safe.mentorMode = updates.mentorMode;
  if (updates.preferredVoice !== undefined) safe.preferredVoice = updates.preferredVoice;
  try {
    await updateDoc(ref, safe);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

// Goals
export async function listGoals(uid: string): Promise<GoalItem[]> {
  const path = `users/${uid}/goals`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), orderBy('createdAt', 'desc'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GoalItem, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createGoal(
  uid: string,
  input: { title: string; horizon: 'daily' | 'weekly' | 'monthly'; category: string; notes: string }
): Promise<string> {
  const path = `users/${uid}/goals`;
  try {
    const res = await addDoc(collection(db, path), {
      userId: uid,
      title: input.title.trim().slice(0, 240),
      horizon: input.horizon,
      category: input.category.trim().slice(0, 80) || 'Growth',
      completed: false,
      notes: input.notes.trim().slice(0, 1500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return res.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateGoal(
  uid: string,
  goalId: string,
  updates: Partial<Pick<GoalItem, 'title' | 'horizon' | 'category' | 'completed' | 'notes'>>
): Promise<void> {
  const path = `users/${uid}/goals/${goalId}`;
  const safe: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.title !== undefined) safe.title = updates.title.slice(0, 240);
  if (updates.horizon !== undefined) safe.horizon = updates.horizon;
  if (updates.category !== undefined) safe.category = updates.category.slice(0, 80);
  if (updates.completed !== undefined) safe.completed = Boolean(updates.completed);
  if (updates.notes !== undefined) safe.notes = updates.notes.slice(0, 1500);
  try {
    await updateDoc(doc(db, 'users', uid, 'goals', goalId), safe);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function removeGoal(uid: string, goalId: string): Promise<void> {
  const path = `users/${uid}/goals/${goalId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'goals', goalId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// Habits
export async function listHabits(uid: string): Promise<HabitItem[]> {
  const path = `users/${uid}/habits`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<HabitItem, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createHabit(uid: string, title: string): Promise<string> {
  const path = `users/${uid}/habits`;
  try {
    const res = await addDoc(collection(db, path), {
      userId: uid,
      title: title.trim().slice(0, 200),
      streak: 0,
      lastCompletedDate: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return res.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function toggleHabitToday(uid: string, habit: HabitItem): Promise<HabitItem> {
  const today = todayDateKey();
  const doneToday = habit.lastCompletedDate === today;
  const nextStreak = doneToday ? Math.max(0, habit.streak - 1) : habit.streak + 1;
  const nextDate = doneToday ? '' : today;
  const path = `users/${uid}/habits/${habit.id}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'habits', habit.id), {
      streak: nextStreak,
      lastCompletedDate: nextDate,
      updatedAt: serverTimestamp(),
    });
    return { ...habit, streak: nextStreak, lastCompletedDate: nextDate };
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function removeHabit(uid: string, habitId: string): Promise<void> {
  const path = `users/${uid}/habits/${habitId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'habits', habitId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// Journals
export async function listJournals(uid: string): Promise<JournalEntry[]> {
  const path = `users/${uid}/journals`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), orderBy('createdAt', 'desc'), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JournalEntry, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveJournalEntry(
  uid: string,
  entry: Omit<JournalEntry, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = `users/${uid}/journals`;
  try {
    const res = await addDoc(collection(db, path), {
      userId: uid,
      dateKey: entry.dateKey.slice(0, 20),
      accomplished: entry.accomplished.slice(0, 2000),
      learned: entry.learned.slice(0, 2000),
      mistakes: entry.mistakes.slice(0, 2000),
      improve: entry.improve.slice(0, 2000),
      tomorrow: entry.tomorrow.slice(0, 2000),
      aiFeedback: entry.aiFeedback.slice(0, 4000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return res.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

// Memories
export async function listMemories(uid: string): Promise<MemoryItem[]> {
  const path = `users/${uid}/memories`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MemoryItem, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createMemory(
  uid: string,
  category: MemoryItem['category'],
  content: string
): Promise<string> {
  const path = `users/${uid}/memories`;
  try {
    const res = await addDoc(collection(db, path), {
      userId: uid,
      category,
      content: content.trim().slice(0, 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return res.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateMemory(
  uid: string,
  memoryId: string,
  category: MemoryItem['category'],
  content: string
): Promise<void> {
  const path = `users/${uid}/memories/${memoryId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'memories', memoryId), {
      category,
      content: content.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function removeMemory(uid: string, memoryId: string): Promise<void> {
  const path = `users/${uid}/memories/${memoryId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'memories', memoryId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// Chats
export async function listChats(uid: string, channel: 'mentor' | 'english'): Promise<ChatMessage[]> {
  const path = `users/${uid}/chats`;
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      where('channel', '==', channel),
      orderBy('createdAt', 'asc'),
      limit(60)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ChatMessage, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function addChatMessage(
  uid: string,
  msg: { channel: 'mentor' | 'english'; role: 'user' | 'assistant'; content: string; mode: string }
): Promise<string> {
  const path = `users/${uid}/chats`;
  try {
    const res = await addDoc(collection(db, path), {
      userId: uid,
      channel: msg.channel,
      role: msg.role,
      content: msg.content.slice(0, 8000),
      mode: msg.mode.slice(0, 40),
      createdAt: serverTimestamp(),
    });
    return res.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteChatMessages(uid: string, ids: string[]): Promise<void> {
  for (const id of ids) {
    try {
      await deleteDoc(doc(db, 'users', uid, 'chats', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${uid}/chats/${id}`);
    }
  }
}

// Business Plans
export async function listBusinessPlans(uid: string): Promise<SavedBusinessPlan[]> {
  const path = `users/${uid}/businessPlans`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), orderBy('createdAt', 'desc'), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SavedBusinessPlan, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveBusinessPlan(
  uid: string,
  params: { idea: string; market: string; budget: string; plan: BusinessPlanData }
): Promise<string> {
  const path = `users/${uid}/businessPlans`;
  try {
    const res = await addDoc(collection(db, path), {
      userId: uid,
      title: params.plan.title.slice(0, 200),
      idea: params.idea.slice(0, 2000),
      market: params.market.slice(0, 300),
      budget: params.budget.slice(0, 200),
      executiveSummary: params.plan.executiveSummary.slice(0, 3000),
      planData: params.plan,
      createdAt: serverTimestamp(),
    });
    return res.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function removeBusinessPlan(uid: string, planId: string): Promise<void> {
  const path = `users/${uid}/businessPlans/${planId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'businessPlans', planId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
