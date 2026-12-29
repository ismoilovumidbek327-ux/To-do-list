import { Language, NavSection } from '../types/focus';

export const NAV_LABELS: Record<NavSection, { en: string; uz: string }> = {
  dashboard: { en: 'Home', uz: 'Bosh sahifa' },
  tasks: { en: 'Missions', uz: 'Missiyalar' },
  calendar: { en: 'Calendar', uz: 'Taqvim' },
  daily: { en: 'Daily Plan', uz: 'Kunlik reja' },
  weekly: { en: 'Weekly Plan', uz: 'Haftalik reja' },
  monthly: { en: 'Monthly Plan', uz: 'Oylik reja' },
  yearly: { en: 'Yearly Goals', uz: 'Yillik maqsadlar' },
  sat: { en: 'SAT Center', uz: 'SAT Markazi' },
  english: { en: 'English Center', uz: 'Ingliz tili' },
  habits: { en: 'Habits & Mood', uz: 'Odat va Kayfiyat' },
  focus: { en: 'Focus Mode', uz: 'Fokus taymer' },
  mentor: { en: 'AI Mentor', uz: 'AI Mentor' },
  analytics: { en: 'Analytics', uz: 'Statistika' },
  resources: { en: 'Resources', uz: 'Manbalar' },
  rewards: { en: 'Mascot & Shop', uz: 'Hamroh va Do‘kon' },
  settings: { en: 'Settings', uz: 'Sozlamalar' },
};

export function tr(lang: Language, en: string, uz: string): string {
  return lang === 'uz' ? uz : en;
}

export function todayInTashkent(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tashkent',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function currentHourInTashkent(): number {
  try {
    const str = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tashkent',
      hour: '2-digit',
      hour12: false,
    }).format(new Date());
    return parseInt(str, 10);
  } catch {
    return new Date().getHours();
  }
}

export function getGreetingInTashkent(lang: Language): string {
  const h = currentHourInTashkent();
  if (h >= 5 && h < 12) return tr(lang, 'Good morning', 'Xayrli tong');
  if (h >= 12 && h < 18) return tr(lang, 'Good afternoon', 'Xayrli kun');
  if (h >= 18 && h < 23) return tr(lang, 'Good evening', 'Xayrli kech');
  return tr(lang, 'Restful night', 'Tinch tun');
}

export function dayOfWeekFromDateKey(dateKey: string): number {
  const d = new Date(dateKey + 'T00:00:00Z');
  return d.getUTCDay(); // 0=Sun..6=Sat
}

export function formatClockInTashkent(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tashkent',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 5);
  }
}

export function formatDateLong(lang: Language): string {
  try {
    return new Intl.DateTimeFormat(lang === 'uz' ? 'uz-Latn-UZ' : 'en-US', {
      timeZone: 'Asia/Tashkent',
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return todayInTashkent();
  }
}

export function daysUntil(targetDate: string): number {
  const now = new Date(todayInTashkent() + 'T00:00:00Z').getTime();
  const target = new Date(targetDate + 'T00:00:00Z').getTime();
  return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
}

export function currentWeekKey(dateKey: string): string {
  const d = new Date(dateKey + 'T00:00:00Z');
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day);
  return `wk_${d.toISOString().slice(0, 10)}`;
}
