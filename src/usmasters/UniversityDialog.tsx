import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { CRITERIA, formatDate, money, scoreOf, totalJobs, type Weights } from './engine';
import { GreBadge } from './UniversityTable';
import type { University } from './types';

interface DialogProps {
  university: University;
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

const cost = (n?: number) => (n === undefined ? undefined : money(n));

const link = (href: string | undefined, label: string) =>
  href && (
    <a className="um-link" href={href} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  );

export function UniversityDialog({ university: u, weights, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const { breakdown } = u.jobs;
  const score = scoreOf(u, weights);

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
              {u.name}
            </h2>
          </div>
          <button className="chip-btn" onClick={() => ref.current?.close()}>
            Close
          </button>
        </header>

        <Section
          title="Overview"
          rows={[
            ['US ranking', `#${u.rankings.us}`],
            ['QS ranking', `#${u.rankings.qs}`],
            ['Weather score', u.weather && `${u.weather.score} / 100`],
          ]}
        />
        <Section
          title={`Your score: ${score.toFixed(2)}`}
          rows={[
            ...CRITERIA.map((c): [string, ReactNode] => {
              const std = c.std(u);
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
            ['Tuition per year', cost(u.costs.tuitionPerYear)],
            ['Total tuition', cost(u.costs.totalTuition)],
            ['Living cost per month', cost(u.costs.livingCostPerMonth)],
            ['Total MS cost', u.costs.totalCostMS && <strong>{money(u.costs.totalCostMS)}</strong>],
          ]}
        />
        <Section
          title="Job market"
          rows={[
            ['Google', breakdown.google.toLocaleString('en-US')],
            ['Meta', breakdown.meta.toLocaleString('en-US')],
            ['Amazon', breakdown.amazon.toLocaleString('en-US')],
            ['Nvidia', breakdown.nvidia.toLocaleString('en-US')],
            ['Total openings', <strong>{totalJobs(u).toLocaleString('en-US')}</strong>],
          ]}
        />
        <Section
          title="Admissions"
          rows={[
            ['Deadline', u.admissions.deadline && formatDate(u.admissions.deadline)],
            ['GRE', u.admissions.greStatus && <GreBadge status={u.admissions.greStatus} />],
            ['GRE average', u.admissions.avgGre],
            ['Min TOEFL', u.admissions.toeflAvg],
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
            ['Handbook / other', link(u.links.other, 'Open')],
          ]}
        />
      </div>
    </dialog>
  );
}
