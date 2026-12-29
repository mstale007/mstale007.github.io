import type { GreStatus, University } from './types';

export type CriterionKey = 'jobs' | 'ranking' | 'tuition' | 'living' | 'weather';
export type Weights = Record<CriterionKey, number>;

export const MAX_WEIGHT = 10;

export const CRITERIA: { key: CriterionKey; label: string; std: (u: University) => number | undefined }[] = [
  { key: 'jobs', label: 'LinkedIn jobs', std: (u) => u.jobs.employmentStd },
  { key: 'ranking', label: 'University ranking', std: (u) => u.rankings.std },
  { key: 'tuition', label: 'Tuition / total cost', std: (u) => u.costs.tuitionStd },
  { key: 'living', label: 'Living cost', std: (u) => u.costs.livingCostStd },
  { key: 'weather', label: 'Weather', std: (u) => u.weather?.std },
];

export const DEFAULT_WEIGHTS: Weights = { jobs: 5, ranking: 2, tuition: 2, living: 1, weather: 1 };

// Divides by the number of factors, not the sum of weights, to match the source spreadsheet.
export function scoreOf(u: University, weights: Weights) {
  return CRITERIA.reduce((sum, c) => sum + (c.std(u) ?? 0) * weights[c.key], 0) / CRITERIA.length;
}

export const isPartial = (u: University) => CRITERIA.some((c) => c.std(u) === undefined);

export function totalJobs(u: University) {
  const { google, meta, amazon, nvidia } = u.jobs.breakdown;
  return google + meta + amazon + nvidia;
}

export interface Filters {
  query: string;
  courses: string[];
  gre: GreStatus[];
  maxCost: number | null;
  toefl: number | null;
  greScore: number | null;
}

export const NO_FILTERS: Filters = {
  query: '',
  courses: [],
  gre: [],
  maxCost: null,
  toefl: null,
  greScore: null,
};

// Source data mixes "323 (166/157/5)" with section-only "153/155/3".
export function greTotal(avgGre?: string): number | null {
  const [first, second] = (avgGre?.match(/\d+/g) ?? []).map(Number);
  if (!first) return null;
  if (first >= 260) return first;
  return second ? first + second : null;
}

function editDistance(a: string, b: string) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

// Every typed word must appear in, or be a near-miss of, some word of the program.
function matchesQuery(u: University, query: string) {
  const haystack = `${u.name} ${u.region} ${u.courseName} ${u.id.replace(/-/g, ' ')}`.toLowerCase();
  const words = haystack.split(/\s+/);
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => {
      if (haystack.includes(token)) return true;
      const typos = token.length >= 8 ? 2 : token.length >= 4 ? 1 : 0;
      return (
        typos > 0 &&
        words.some(
          (w) =>
            editDistance(token, w) <= typos || editDistance(token, w.slice(0, token.length)) <= typos,
        )
      );
    });
}

// Programs with no published cost, TOEFL or GRE figure stay visible rather than being ruled out.
export function matchesFilters(u: University, f: Filters) {
  const gre = greTotal(u.admissions.avgGre);
  const { greStatus } = u.admissions;
  return (
    matchesQuery(u, f.query) &&
    (f.courses.length === 0 || f.courses.includes(u.courseName)) &&
    (f.gre.length === 0 || (greStatus !== undefined && f.gre.includes(greStatus))) &&
    (f.maxCost === null || (u.costs.totalCostMS ?? 0) <= f.maxCost) &&
    (f.toefl === null || (u.admissions.toeflAvg ?? 0) <= f.toefl) &&
    (f.greScore === null || (gre ?? 0) <= f.greScore)
  );
}

export interface Preset {
  name: string;
  weights: Weights;
}

const PRESETS_KEY = 'usmasters:presets';

function isPreset(p: unknown): p is Preset {
  const { name, weights } = (p ?? {}) as Partial<Preset>;
  return (
    typeof name === 'string' &&
    typeof weights === 'object' &&
    weights !== null &&
    CRITERIA.every(({ key }) => {
      const w = weights[key];
      return typeof w === 'number' && w >= 0 && w <= MAX_WEIGHT;
    })
  );
}

export function loadPresets(): Preset[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(PRESETS_KEY) ?? '[]');
    return Array.isArray(stored) ? stored.filter(isPreset) : [];
  } catch {
    return [];
  }
}

export function storePresets(presets: Preset[]) {
  try {
    localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
  } catch {
    // Storage blocked or full: presets still work for this visit.
  }
}

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export const money = (n: number) => usd.format(n);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
