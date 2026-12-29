import { useMemo, useState } from 'react';
import { MagneticCursor } from '../components/ui/MagneticCursor';
import { PaletteReroll } from '../components/ui/PaletteReroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Charts } from './Charts';
import { Controls } from './Controls';
import {
  DEFAULT_WEIGHTS,
  NO_FILTERS,
  matchesFilters,
  scoreOf,
  totalJobs,
  type Filters,
  type Weights,
} from './engine';
import type { University } from './types';
import { universities } from './universities';
import { UniversityDialog } from './UniversityDialog';
import { UniversityTable, type Ranked, type Sort } from './UniversityTable';

const COURSES = [...new Set(universities.map((u) => u.courseName))].sort();
const GRE_STATUSES = [...new Set(universities.flatMap((u) => u.admissions.greStatus ?? []))].sort();
const COSTS = universities.flatMap((u) => u.costs.totalCostMS ?? []);
const COST_RANGE: [number, number] = [
  Math.ceil(Math.min(...COSTS) / 1000) * 1000,
  Math.ceil(Math.max(...COSTS) / 1000) * 1000,
];

function compare(a: Ranked, b: Ranked, { key, dir }: Sort) {
  const sign = dir === 'asc' ? 1 : -1;
  const [x, y] = [a.university, b.university];
  switch (key) {
    case 'score':
      return sign * (a.score - b.score);
    case 'name':
      return sign * x.name.localeCompare(y.name);
    case 'rank':
      return sign * (x.rankings.us - y.rankings.us);
    case 'cost': {
      const [p, q] = [x.costs.totalCostMS, y.costs.totalCostMS];
      if (p === undefined || q === undefined) return p !== undefined ? -1 : q !== undefined ? 1 : 0;
      return sign * (p - q);
    }
    case 'jobs':
      return sign * (totalJobs(x) - totalJobs(y));
    case 'deadline': {
      const [p, q] = [x.admissions.deadline, y.admissions.deadline];
      if (!p || !q) return p ? -1 : q ? 1 : 0;
      return sign * p.localeCompare(q);
    }
  }
}

export function UsMasters() {
  useReducedMotion();
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<Sort>({ key: 'score', dir: 'desc' });
  const [view, setView] = useState<'table' | 'charts'>('table');
  const [selected, setSelected] = useState<University | null>(null);

  const scored = useMemo<Ranked[]>(
    () => universities.map((university) => ({ university, score: scoreOf(university, weights) })),
    [weights],
  );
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
        </div>

        <div className="um-layout">
          <Controls
            weights={weights}
            onWeights={setWeights}
            filters={filters}
            onFilters={setFilters}
            courses={COURSES}
            greStatuses={GRE_STATUSES}
            costRange={COST_RANGE}
          />

          <section className="um-results" aria-label="Results">
            <div className="um-results__bar">
              <p className="mono" aria-live="polite">
                {rows.length} of {universities.length} programs
              </p>
              <div className="tag-row" role="group" aria-label="View">
                {(['table', 'charts'] as const).map((v) => (
                  <button key={v} className="um-chip" aria-pressed={view === v} onClick={() => setView(v)}>
                    {v}
                  </button>
                ))}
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
                onSelect={setSelected}
              />
            ) : (
              <Charts universities={visible} />
            )}
          </section>
        </div>
      </main>

      {selected && (
        <UniversityDialog university={selected} weights={weights} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
