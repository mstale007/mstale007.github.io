import type { GreStatus, University } from './types';

export type CriterionKey = 'jobs' | 'ranking' | 'tuition' | 'living' | 'weather';
export type Weights = Record<CriterionKey, number>;

export const MAX_WEIGHT = 10;

export const CRITERIA: { key: CriterionKey; label: string }[] = [
  { key: 'jobs', label: 'LinkedIn jobs' },
  { key: 'ranking', label: 'University ranking' },
  { key: 'tuition', label: 'Tuition' },
  { key: 'living', label: 'Living cost' },
  { key: 'weather', label: 'Weather' },
];

export const DEFAULT_WEIGHTS: Weights = { jobs: 5, ranking: 2, tuition: 2, living: 1, weather: 1 };

export type Factors = Partial<Record<CriterionKey, number>>;

export function totalTuition({ costs }: University) {
  if (costs.totalTuition !== undefined) return costs.totalTuition;
  if (costs.tuitionPerYear === undefined || costs.years === undefined) return undefined;
  return Math.round(costs.tuitionPerYear * costs.years);
}

export function totalCost(u: University) {
  const tuition = totalTuition(u);
  const { livingCostPerMonth, years } = u.costs;
  if (tuition === undefined || livingCostPerMonth === undefined || years === undefined) return undefined;
  return Math.round(tuition + livingCostPerMonth * 12 * years);
}

export function totalJobs({ jobs }: University) {
  const counts = [jobs.google, jobs.meta, jobs.amazon, jobs.nvidia].filter((n) => n !== undefined);
  return counts.length ? counts.reduce((a, b) => a + b, 0) : undefined;
}

function zScorer(programs: University[], pick: (u: University) => number | undefined) {
  const values = programs.map(pick).filter((v) => v !== undefined);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const sd = Math.sqrt(values.reduce((a, v) => a + (v - mean) ** 2, 0) / (values.length - 1));
  return (u: University) => {
    const v = pick(u);
    return v === undefined ? undefined : sd > 0 ? (v - mean) / sd : 0;
  };
}

function average(...values: (number | undefined)[]) {
  const known = values.filter((v) => v !== undefined);
  return known.length === values.length ? known.reduce((a, b) => a + b, 0) / known.length : undefined;
}

// Offsets, signs and leaving Nvidia out of the job score all follow the source spreadsheet.
export function factorScores(programs: University[]): Map<string, Factors> {
  const google = zScorer(programs, (u) => u.jobs.google);
  const meta = zScorer(programs, (u) => u.jobs.meta);
  const amazon = zScorer(programs, (u) => u.jobs.amazon);
  const us = zScorer(programs, (u) => u.rankings.us);
  const qs = zScorer(programs, (u) => u.rankings.qs);
  const tuition = zScorer(programs, totalTuition);
  const living = zScorer(programs, (u) => u.costs.livingCostPerMonth);
  const weather = zScorer(programs, (u) => u.weather);
  const from = (base: number, sign: 1 | -1, z: number | undefined) =>
    z === undefined ? undefined : base + sign * z;

  return new Map(
    programs.map((u) => [
      u.id,
      {
        jobs: from(1, 1, average(google(u), meta(u), amazon(u))),
        ranking: from(2, -1, average(us(u), qs(u))),
        tuition: from(3, -1, tuition(u)),
        living: from(3, -1, living(u)),
        weather: from(2, 1, weather(u)),
      },
    ]),
  );
}

// Divides by the number of factors, not the sum of weights, to match the source spreadsheet.
export function scoreOf(factors: Factors, weights: Weights) {
  return CRITERIA.reduce((sum, { key }) => sum + (factors[key] ?? 0) * weights[key], 0) / CRITERIA.length;
}

export const isPartial = (factors: Factors) => CRITERIA.some(({ key }) => factors[key] === undefined);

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
    (f.maxCost === null || (totalCost(u) ?? 0) <= f.maxCost) &&
    (f.toefl === null || (u.admissions.toeflMin ?? 0) <= f.toefl) &&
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

export function money(n: number): string;
export function money(n: number | undefined): string | undefined;
export function money(n: number | undefined) {
  return n === undefined ? undefined : usd.format(n);
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
