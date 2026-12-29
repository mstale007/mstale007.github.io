import type { CSSProperties } from 'react';
import { formatDate, isPartial, money, totalCost, totalJobs, type Factors } from './engine';
import type { GreStatus, University } from './types';

export type SortKey = 'score' | 'name' | 'rank' | 'cost' | 'jobs' | 'deadline';
export interface Sort {
  key: SortKey;
  dir: 'asc' | 'desc';
}
export interface Ranked {
  university: University;
  factors: Factors;
  score: number;
}

const COLUMNS: { key: SortKey; label: string; first: Sort['dir'] }[] = [
  { key: 'score', label: 'Score', first: 'desc' },
  { key: 'name', label: 'University', first: 'asc' },
  { key: 'rank', label: 'US rank', first: 'asc' },
  { key: 'cost', label: 'Total cost', first: 'asc' },
  { key: 'jobs', label: 'Job postings', first: 'desc' },
  { key: 'deadline', label: 'Deadline', first: 'asc' },
];

export function GreBadge({ status }: { status?: GreStatus }) {
  if (!status) return <>—</>;
  return (
    <span className="um-badge" data-status={status}>
      {status}
    </span>
  );
}

interface TableProps {
  rows: Ranked[];
  topScore: number;
  sort: Sort;
  onSort: (s: Sort) => void;
  onSelect: (id: string) => void;
}

export function UniversityTable({ rows, topScore, sort, onSort, onSelect }: TableProps) {
  const today = new Date().toLocaleDateString('en-CA');
  const flip = (key: SortKey, first: Sort['dir']) =>
    onSort({ key, dir: sort.key !== key ? first : sort.dir === 'asc' ? 'desc' : 'asc' });

  return (
    <table className="um-table">
      <thead>
        <tr>
          {COLUMNS.map(({ key, label, first }) => {
            const active = sort.key === key;
            return (
              <th
                key={key}
                scope="col"
                aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
              >
                <button className="mono" onClick={() => flip(key, first)}>
                  {label} <span aria-hidden>{active ? (sort.dir === 'asc' ? '↑' : '↓') : '↕'}</span>
                </button>
              </th>
            );
          })}
          <th scope="col" className="mono">
            GRE
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ university: u, factors, score }) => (
          <tr key={u.id} onClick={() => onSelect(u.id)}>
            <td className="um-score" data-label="Score">
              <strong>{score.toFixed(2)}</strong>
              <span
                className="um-score__bar"
                style={{ '--fill': `${topScore > 0 ? Math.max(0, score / topScore) * 100 : 0}%` } as CSSProperties}
                aria-hidden
              />
            </td>
            <td className="um-uni">
              {/* Activates through the row's click handler; gives keyboards a target. */}
              <button className="um-uni__name" aria-haspopup="dialog">
                {u.name || 'Untitled program'}
              </button>
              <span className="um-uni__meta">
                {[u.courseName, u.region, isPartial(factors) && 'Partial data', u.note && 'See note']
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </td>
            <td data-label="US rank">{u.rankings.us === undefined ? '—' : `#${u.rankings.us}`}</td>
            <td data-label="Total cost">{money(totalCost(u)) ?? '—'}</td>
            <td data-label="Job postings">{totalJobs(u)?.toLocaleString('en-US') ?? '—'}</td>
            <td data-label="Deadline">
              {u.admissions.deadline ? formatDate(u.admissions.deadline) : '—'}
              {u.admissions.deadline && u.admissions.deadline < today && (
                <span className="um-uni__meta um-passed">Passed</span>
              )}
            </td>
            <td data-label="GRE">
              <GreBadge status={u.admissions.greStatus} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
