import { useEffect, useMemo, useState } from 'react';
import { MagneticCursor } from '../components/ui/MagneticCursor';
import { PaletteReroll } from '../components/ui/PaletteReroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Charts } from './Charts';
import { Controls } from './Controls';
import { DEFAULT_PROGRAMS, loadPrograms, storePrograms } from './data';
import { DataEditor } from './DataEditor';
import {
  DEFAULT_WEIGHTS,
  NO_FILTERS,
  factorScores,
  matchesFilters,
  scoreOf,
  totalCost,
  totalJobs,
  type Filters,
  type Weights,
} from './engine';
import { GRE_STATUSES, type University } from './types';
import { UniversityDialog } from './UniversityDialog';
import { UniversityTable, type Ranked, type Sort } from './UniversityTable';

function filterOptions(programs: University[]) {
  const costs = programs.flatMap((u) => totalCost(u) ?? []);
  const toThousand = (n: number) => Math.ceil(n / 1000) * 1000;
  return {
    courses: [...new Set(programs.map((u) => u.courseName).filter(Boolean))].sort(),
    greStatuses: GRE_STATUSES.filter((s) => programs.some((u) => u.admissions.greStatus === s)),
    costRange: (costs.length
      ? [toThousand(Math.min(...costs)), toThousand(Math.max(...costs))]
      : [0, 0]) as [number, number],
  };
}

function compareKnown<T>(a: T | undefined, b: T | undefined, order: (a: T, b: T) => number) {
  if (a === undefined || b === undefined) return a !== undefined ? -1 : b !== undefined ? 1 : 0;
  return order(a, b);
}

function compare(a: Ranked, b: Ranked, { key, dir }: Sort) {
  const sign = dir === 'asc' ? 1 : -1;
  const [x, y] = [a.university, b.university];
  const byNumber = (p: number, q: number) => sign * (p - q);
  switch (key) {
    case 'score':
      return sign * (a.score - b.score);
    case 'name':
      return sign * x.name.localeCompare(y.name);
    case 'rank':
      return compareKnown(x.rankings.us, y.rankings.us, byNumber);
    case 'cost':
      return compareKnown(totalCost(x), totalCost(y), byNumber);
    case 'jobs':
      return compareKnown(totalJobs(x), totalJobs(y), byNumber);
    case 'deadline':
      return compareKnown(x.admissions.deadline, y.admissions.deadline, (p, q) => sign * p.localeCompare(q));
  }
}

export function UsMasters() {
  useReducedMotion();
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<Sort>({ key: 'score', dir: 'desc' });
  const [view, setView] = useState<'table' | 'charts'>('table');
  const [editing, setEditing] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [programs, setPrograms] = useState(loadPrograms);

  useEffect(() => storePrograms(programs), [programs]);

  const options = useMemo(() => filterOptions(programs), [programs]);
  const factors = useMemo(() => factorScores(programs), [programs]);
  const scored = useMemo<Ranked[]>(
    () =>
      programs.map((university) => {
        const own = factors.get(university.id) ?? {};
        return { university, factors: own, score: scoreOf(own, weights) };
      }),
    [programs, factors, weights],
  );
  const selected = scored.find((r) => r.university.id === selectedId);
  const topScore = Math.max(...scored.map((r) => r.score));
  const rows = useMemo(
    () =>
      scored
        .filter((r) => matchesFilters(r.university, filters))
        .sort((a, b) => compare(a, b, sort)),
    [scored, filters, sort],
  );
  const visible = useMemo(() => rows.map((r) => r.university), [rows]);

  return (
    <div className="app-shell">
      <MagneticCursor />

      <header className="header">
        <a className="header__logo" href="/">
          <span className="dot" />
          MT
        </a>
        <PaletteReroll />
      </header>

      <main className="container um-main">
        <div className="section-head">
          <p className="mono section-head__kicker">( US Masters )</p>
          <h1 className="section-head__title">
            Find your <em>program</em>
          </h1>
          <p className="um-lead">
            Weigh what matters to you. The ranking updates as you move the sliders.
          </p>
          <p className="um-hint">
            {programs === DEFAULT_PROGRAMS
              ? 'Rankings, costs and admissions were checked in December 2026. Job counts and GRE averages are from 2023.'
              : 'You are using data edited in this browser tab.'}
          </p>
        </div>

        {editing ? (
          <DataEditor programs={programs} onChange={setPrograms} onClose={() => setEditing(false)} />
        ) : (
        <div className="um-layout">
          <Controls
            weights={weights}
            onWeights={setWeights}
            filters={filters}
            onFilters={setFilters}
            {...options}
          />

          <section className="um-results" aria-label="Results">
            <div className="um-results__bar">
              <p className="mono" aria-live="polite">
                {rows.length} of {programs.length} programs
              </p>
              <div className="tag-row" role="group" aria-label="View">
                {(['table', 'charts'] as const).map((v) => (
                  <button key={v} className="um-chip" aria-pressed={view === v} onClick={() => setView(v)}>
                    {v}
                  </button>
                ))}
                <button className="um-chip" onClick={() => setEditing(true)}>
                  Edit data
                </button>
              </div>
            </div>

            {rows.length === 0 ? (
              <div className="um-empty">
                <p>No programs match these filters.</p>
                <button className="btn" onClick={() => setFilters(NO_FILTERS)}>
                  Clear filters
                </button>
              </div>
            ) : view === 'table' ? (
              <UniversityTable
                rows={rows}
                topScore={topScore}
                sort={sort}
                onSort={setSort}
                onSelect={setSelectedId}
              />
            ) : (
              <Charts universities={visible} />
            )}
          </section>
        </div>
        )}
      </main>

      {selected && (
        <UniversityDialog program={selected} weights={weights} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
