import { ResourceLink, ResourceType, TaskCategory } from '../types/focus';

export const RESOURCE_TYPES: Array<{ value: ResourceType; labelEn: string; labelUz: string }> = [
  { value: 'website', labelEn: 'Learning Website', labelUz: 'O‘quv sayt' },
  { value: 'youtube', labelEn: 'YouTube Video', labelUz: 'YouTube video' },
  { value: 'course', labelEn: 'Online Course', labelUz: 'Onlayn kurs' },
  { value: 'pdf', labelEn: 'PDF Document', labelUz: 'PDF hujjat' },
  { value: 'article', labelEn: 'Article', labelUz: 'Maqola' },
  { value: 'vocabulary', labelEn: 'Vocabulary Site', labelUz: 'Lug‘at sayti' },
  { value: 'sat', labelEn: 'SAT Practice', labelUz: 'SAT mashqlari' },
  { value: 'gdoc', labelEn: 'Google Doc', labelUz: 'Google Hujjat' },
  { value: 'custom', labelEn: 'Custom URL', labelUz: 'Maxsus havola' },
];

/**
 * Validates that a user or AI provided URL strictly uses http: or https:
 * and rejects javascript:, data:, vbscript:, or malformed strings.
 */
export function sanitizeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : trimmed.includes('.') && !trimmed.includes(' ') && !/^[a-zA-Z]+:/.test(trimmed)
    ? `https://${trimmed}`
    : trimmed;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function extractDomain(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function getFaviconUrl(rawUrl: string): string | null {
  const domain = extractDomain(rawUrl);
  if (!domain) return null;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}

export function inferResourceType(rawUrl: string): ResourceType {
  const lower = rawUrl.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('docs.google.com')) return 'gdoc';
  if (lower.endsWith('.pdf') || lower.includes('/pdf')) return 'pdf';
  if (lower.includes('khanacademy.org/test-prep/sat') || lower.includes('collegeboard.org') || lower.includes('desmos.com')) return 'sat';
  if (lower.includes('dictionary') || lower.includes('merriam-webster') || lower.includes('quizlet') || lower.includes('vocabulary.com')) return 'vocabulary';
  if (lower.includes('coursera.org') || lower.includes('edx.org') || lower.includes('khanacademy.org')) return 'course';
  return 'website';
}

/**
 * Curated, real, widely known public learning URLs — no invented addresses.
 */
export const VERIFIED_RESOURCE_LIBRARY: Omit<ResourceLink, 'id' | 'completed' | 'createdAt'>[] = [
  {
    title: 'Khan Academy — Digital SAT Prep',
    url: 'https://www.khanacademy.org/digital-sat',
    type: 'sat',
    description: 'Free official partner practice covering Digital SAT Reading & Writing and Math skills.',
    category: 'SAT',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'College Board — Digital SAT Practice',
    url: 'https://satsuite.collegeboard.org/sat/practice-preparation',
    type: 'sat',
    description: 'Official Bluebook practice tests, question bank info, and exam structure.',
    category: 'SAT',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'Desmos Graphing Calculator',
    url: 'https://www.desmos.com/calculator',
    type: 'sat',
    description: 'Built-in graphing calculator available on the Digital SAT Math section.',
    category: 'SAT',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'BBC Learning English',
    url: 'https://www.bbc.co.uk/learningenglish',
    type: 'website',
    description: 'Short daily listening, pronunciation, grammar, and real-world vocabulary lessons.',
    category: 'English',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'VOA Learning English',
    url: 'https://learningenglish.voanews.com/',
    type: 'article',
    description: 'Clear-paced English audio news stories and transcripts for listening fluency.',
    category: 'English',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'Cambridge Dictionary',
    url: 'https://dictionary.cambridge.org/',
    type: 'vocabulary',
    description: 'Reliable IPA transcriptions, British & American audio pronunciation, and usage examples.',
    category: 'English',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'Merriam-Webster Dictionary',
    url: 'https://www.merriam-webster.com/',
    type: 'vocabulary',
    description: 'Detailed word roots, synonyms, nuanced definitions, and example sentences.',
    category: 'English',
    verified: true,
    aiRecommended: true,
  },
  {
    title: 'MIT OpenCourseWare',
    url: 'https://ocw.mit.edu/',
    type: 'course',
    description: 'Free university-level lectures and problem sets across mathematics and computer science.',
    category: 'Education',
    verified: true,
    aiRecommended: true,
  },
];

export function suggestVerifiedResourcesForTask(title: string, category: TaskCategory): ResourceLink[] {
  const lower = title.toLowerCase();
  const now = new Date().toISOString();
  const picks = VERIFIED_RESOURCE_LIBRARY.filter((r) => {
    if (lower.includes('vocab') || lower.includes('word') || lower.includes('lug')) {
      return r.type === 'vocabulary';
    }
    if (lower.includes('math') || lower.includes('algebra') || lower.includes('geom') || lower.includes('desmos')) {
      return r.url.includes('khanacademy') || r.url.includes('desmos') || r.url.includes('collegeboard');
    }
    if (lower.includes('listen') || lower.includes('speak') || lower.includes('pronunc')) {
      return r.url.includes('bbc.co.uk') || r.url.includes('voanews');
    }
    if (category === 'SAT') return r.category === 'SAT';
    if (category === 'English') return r.category === 'English';
    if (category === 'Education') return r.category === 'Education';
    return false;
  }).slice(0, 3);

  return picks.map((r, i) => ({
    ...r,
    id: `res_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
    completed: false,
    createdAt: now,
  }));
}
