import raw from './programs.csv?raw';
import { GRE_STATUSES, type University } from './types';

type Cell = string | number | undefined;

export interface Column {
  label: string;
  kind: 'text' | 'number' | 'date' | 'gre' | 'url';
  path: [string] | [string, string];
  width: number;
}

export const COLUMNS: Column[] = [
  { label: 'University', kind: 'text', path: ['name'], width: 15 },
  { label: 'Course', kind: 'text', path: ['courseName'], width: 11 },
  { label: 'Region', kind: 'text', path: ['region'], width: 10 },
  { label: 'US rank', kind: 'number', path: ['rankings', 'us'], width: 5 },
  { label: 'QS rank', kind: 'number', path: ['rankings', 'qs'], width: 5 },
  { label: 'Google', kind: 'number', path: ['jobs', 'google'], width: 5 },
  { label: 'Meta', kind: 'number', path: ['jobs', 'meta'], width: 5 },
  { label: 'Amazon', kind: 'number', path: ['jobs', 'amazon'], width: 5 },
  { label: 'Nvidia', kind: 'number', path: ['jobs', 'nvidia'], width: 5 },
  { label: 'Tuition per year', kind: 'number', path: ['costs', 'tuitionPerYear'], width: 8 },
  { label: 'Years', kind: 'number', path: ['costs', 'years'], width: 4.5 },
  { label: 'Total tuition', kind: 'number', path: ['costs', 'totalTuition'], width: 7 },
  { label: 'Living per month', kind: 'number', path: ['costs', 'livingCostPerMonth'], width: 8 },
  { label: 'Weather', kind: 'number', path: ['weather'], width: 5 },
  { label: 'Deadline', kind: 'date', path: ['admissions', 'deadline'], width: 9.5 },
  { label: 'GRE', kind: 'gre', path: ['admissions', 'greStatus'], width: 9.5 },
  { label: 'GRE average', kind: 'text', path: ['admissions', 'avgGre'], width: 10 },
  { label: 'Min TOEFL', kind: 'number', path: ['admissions', 'toeflMin'], width: 6 },
  { label: 'Min GPA', kind: 'text', path: ['admissions', 'minGpa'], width: 5 },
  { label: 'Fee waiver', kind: 'text', path: ['funding', 'feeWaiverPercent'], width: 11 },
  { label: 'Scholarships', kind: 'text', path: ['funding', 'scholarships'], width: 12 },
  { label: 'Scholarship link', kind: 'url', path: ['funding', 'scholarshipLinks'], width: 12 },
  { label: 'Scholarship deadline', kind: 'date', path: ['funding', 'scholarshipDeadline'], width: 10.5 },
  { label: 'Documents', kind: 'text', path: ['admissions', 'requiredDocuments'], width: 14 },
  { label: 'Admissions link', kind: 'url', path: ['links', 'official'], width: 14 },
  { label: 'Tuition link', kind: 'url', path: ['links', 'other'], width: 14 },
  { label: 'Note', kind: 'text', path: ['note'], width: 20 },
];

export const newProgram = (): University => ({
  id: `custom-${Math.random().toString(36).slice(2, 10)}`,
  name: '',
  courseName: '',
  region: '',
  rankings: {},
  costs: {},
  jobs: {},
  admissions: {},
  funding: {},
  links: {},
});

export function cellText(u: University, { path: [key, sub] }: Column) {
  const top = u[key as keyof University] as unknown;
  const value = (sub ? (top as Record<string, Cell>)[sub] : top) as Cell;
  return value === undefined ? '' : String(value);
}

export function withCell(u: University, { path: [key, sub] }: Column, value: Cell): University {
  if (sub) return { ...u, [key]: { ...(u[key as keyof University] as object), [sub]: value } };
  const required = key === 'name' || key === 'courseName' || key === 'region';
  return { ...u, [key]: required ? (value ?? '') : value };
}

function toIsoDate(text: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return Number.isNaN(Date.parse(text)) ? null : text;
  const d = new Date(text);
  if (Number.isNaN(d.getTime())) return null;
  return [
    String(d.getFullYear()).padStart(4, '0'),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}

/** Returns undefined for a blank cell and null for text the column can't hold. */
export function parseCell({ kind }: Column, input: string): Cell | null {
  const text = input.trim();
  if (!text) return undefined;
  switch (kind) {
    case 'number': {
      const digits = text.replace(/[$,#\s]/g, '');
      const n = Number(digits);
      return digits && Number.isFinite(n) && n >= 0 ? n : null;
    }
    case 'date':
      return toIsoDate(text);
    case 'gre':
      return GRE_STATUSES.find((s) => s.toLowerCase() === text.toLowerCase()) ?? null;
    case 'url':
      return /^https?:\/\//i.test(text) ? text : null;
    default:
      return text;
  }
}

export function parseDelimited(text: string, delimiter: ',' | '\t') {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const endCell = () => {
    row.push(cell);
    cell = '';
  };
  const endRow = () => {
    endCell();
    rows.push(row);
    row = [];
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (text[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = false;
    } else if (ch === '"' && cell === '') quoted = true;
    else if (ch === delimiter) endCell();
    else if (ch === '\n') endRow();
    else if (ch !== '\r') cell += ch;
  }
  if (cell || row.length) endRow();
  return rows;
}

/** Returns null when the text has no "University" column. */
export function fromCsv(csv: string): { programs: University[]; skipped: number } | null {
  const text = csv.replace(/^\uFEFF/, '');
  const [header = [], ...rows] = parseDelimited(text, text.split('\n', 1)[0].includes('\t') ? '\t' : ',');
  const names = header.map((h) => h.trim().toLowerCase());
  if (!names.includes('university')) return null;

  const columns = names.map((n) => COLUMNS.find((c) => c.label.toLowerCase() === n));
  const idIndex = names.indexOf('id');
  const seen = new Set<string>();
  let skipped = 0;
  const programs = rows
    .filter((r) => r.some((c) => c.trim()))
    .map((r) => {
      let u = newProgram();
      const id = r[idIndex]?.trim();
      if (id && !seen.has(id)) u.id = id;
      seen.add(u.id);
      columns.forEach((column, i) => {
        if (!column) return;
        const value = parseCell(column, r[i] ?? '');
        if (value === null) skipped++;
        else u = withCell(u, column, value);
      });
      return u;
    });
  return { programs, skipped };
}

const quote = (s: string) => (/[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

export const toCsv = (programs: University[]) =>
  [
    ['ID', ...COLUMNS.map((c) => c.label)],
    ...programs.map((u) => [u.id, ...COLUMNS.map((c) => cellText(u, c))]),
  ]
    .map((r) => r.map(quote).join(','))
    .join('\n');

export const DEFAULT_PROGRAMS = fromCsv(raw)?.programs ?? [];

const SESSION_KEY = 'usmasters:data';

export function loadPrograms(): University[] {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    return (saved !== null && fromCsv(saved)?.programs) || DEFAULT_PROGRAMS;
  } catch {
    return DEFAULT_PROGRAMS;
  }
}

export function storePrograms(programs: University[]) {
  try {
    if (programs === DEFAULT_PROGRAMS) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, toCsv(programs));
  } catch {
    // Storage blocked or full: edits still work until the page reloads.
  }
}
