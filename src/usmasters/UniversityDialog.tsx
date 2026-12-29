import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { CRITERIA, formatDate, money, totalCost, totalJobs, totalTuition, type Weights } from './engine';
import { GreBadge, type Ranked } from './UniversityTable';

interface DialogProps {
  program: Ranked;
  weights: Weights;
  onClose: () => void;
}

function Section({ title, rows }: { title: string; rows: [string, ReactNode][] }) {
  return (
    <section className="um-detail">
      <h3 className="mono">( {title} )</h3>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value ?? <span className="um-missing">Not listed</span>}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const count = (n?: number) => n?.toLocaleString('en-US');

const link = (href: string | undefined, label: string) =>
  href && (
    <a className="um-link" href={href} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  );

export function UniversityDialog({ program: { university: u, factors, score }, weights, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const cost = totalCost(u);

  return (
    <dialog
      ref={ref}
      className="um-dialog"
      aria-labelledby="um-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      <div className="um-dialog__body">
        <header className="um-dialog__head">
          <div>
            <p className="mono">
              {u.courseName} · {u.region}
            </p>
            <h2 id="um-dialog-title" className="display">
              {u.name || 'Untitled program'}
            </h2>
            {u.note && <p className="um-note">{u.note}</p>}
          </div>
          <button className="chip-btn" onClick={() => ref.current?.close()}>
            Close
          </button>
        </header>

        <Section
          title="Overview"
          rows={[
            ['US ranking', u.rankings.us && `#${u.rankings.us}`],
            ['QS ranking', u.rankings.qs && `#${u.rankings.qs}`],
            ['Weather score', u.weather !== undefined ? `${u.weather} / 100` : undefined],
          ]}
        />
        <Section
          title={`Your score: ${score.toFixed(2)}`}
          rows={[
            ...CRITERIA.map((c): [string, ReactNode] => {
              const std = factors[c.key];
              const weight = weights[c.key];
              return [
                c.label,
                std === undefined
                  ? 'No data, adds 0'
                  : `${std.toFixed(2)} × ${weight} = ${(std * weight).toFixed(2)}`,
              ];
            }),
            [
              `Sum ÷ ${CRITERIA.length} factors`,
              <strong>
                {(score * CRITERIA.length).toFixed(2)} ÷ {CRITERIA.length} = {score.toFixed(2)}
              </strong>,
            ],
          ]}
        />
        <Section
          title="Costs"
          rows={[
            ['Tuition per year', money(u.costs.tuitionPerYear)],
            ['Program length', u.costs.years && `${u.costs.years} ${u.costs.years === 1 ? 'year' : 'years'}`],
            ['Total tuition', money(totalTuition(u))],
            ['Living cost per month', money(u.costs.livingCostPerMonth)],
            ['Total MS cost', cost !== undefined ? <strong>{money(cost)}</strong> : undefined],
          ]}
        />
        <Section
          title="Job market"
          rows={[
            ['Google', count(u.jobs.google)],
            ['Meta', count(u.jobs.meta)],
            ['Amazon', count(u.jobs.amazon)],
            ['Nvidia', count(u.jobs.nvidia)],
            ['Total', count(totalJobs(u))],
          ]}
        />
        <Section
          title="Admissions"
          rows={[
            ['Deadline', u.admissions.deadline && formatDate(u.admissions.deadline)],
            ['GRE', u.admissions.greStatus && <GreBadge status={u.admissions.greStatus} />],
            ['GRE average', u.admissions.avgGre],
            ['Min TOEFL', u.admissions.toeflMin],
            ['Min GPA', u.admissions.minGpa],
            ['Required documents', u.admissions.requiredDocuments],
          ]}
        />
        <Section
          title="Funding"
          rows={[
            ['Fee waiver', u.funding.feeWaiverPercent],
            ['Scholarships', u.funding.scholarships],
            ['Scholarship link', link(u.funding.scholarshipLinks, 'Open')],
            [
              'Scholarship deadline',
              u.funding.scholarshipDeadline && formatDate(u.funding.scholarshipDeadline),
            ],
          ]}
        />
        <Section
          title="Links"
          rows={[
            ['Official admissions', link(u.links.official, 'Open')],
            ['Tuition and fees', link(u.links.other, 'Open')],
          ]}
        />
      </div>
    </dialog>
  );
}
