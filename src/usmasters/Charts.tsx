import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { useAppStore } from '../store/useAppStore';
import { money, totalCost, totalJobs } from './engine';
import type { University } from './types';

const EMPLOYERS = [
  { key: 'google', label: 'Google', color: 'var(--c-pop-0)' },
  { key: 'meta', label: 'Meta', color: 'var(--c-pop-1)' },
  { key: 'amazon', label: 'Amazon', color: 'var(--c-pop-2)' },
  { key: 'nvidia', label: 'Nvidia', color: 'var(--c-ink)' },
] as const;

const axis = { stroke: 'var(--c-ink)', tick: { fill: 'var(--c-ink)', fontSize: 12 } };
const thousands = (n: number) => `$${Math.round(n / 1000)}k`;

interface Point {
  name: string;
  label: string;
  cost: number;
  jobs: number;
  rank: number;
}

function PointTooltip({ active, payload }: { active?: boolean; payload?: readonly { payload?: Point }[] }) {
  const p = payload?.[0]?.payload;
  if (!active || !p) return null;
  return (
    <div className="um-tooltip">
      <strong>{p.name}</strong>
      <span>US rank #{p.rank}</span>
      <span>{money(p.cost)} total cost</span>
      <span>{p.jobs.toLocaleString('en-US')} openings</span>
    </div>
  );
}

export function Charts({ universities }: { universities: University[] }) {
  const animate = !useAppStore((s) => s.reducedMotion);

  const nameOf = (u: University) =>
    universities.some((o) => o !== u && o.name === u.name) ? `${u.name}, ${u.courseName}` : u.name;

  const points: Point[] = universities.flatMap((u) => {
    const [cost, jobs, rank] = [totalCost(u), totalJobs(u), u.rankings.us];
    return cost === undefined || jobs === undefined || rank === undefined
      ? []
      : { name: nameOf(u), label: u.name.replace(/ University$/, ''), cost, jobs, rank };
  });
  const bars = universities.map((u) => ({ name: nameOf(u), ...u.jobs }));

  return (
    <div className="um-charts">
      <figure className="um-chart">
        <figcaption>
          <h2>Total cost vs. job opportunities</h2>
          <p className="um-hint">
            Bigger bubble, better US ranking. Programs missing a cost, job count or rank are left out.
          </p>
        </figcaption>
        <ResponsiveContainer width="100%" height={380}>
          <ScatterChart margin={{ top: 30, right: 20, bottom: 10, left: 0 }}>
            <CartesianGrid stroke="var(--c-ink-12)" />
            <XAxis
              {...axis}
              type="number"
              dataKey="cost"
              name="Total cost"
              domain={['auto', 'auto']}
              padding={{ left: 25, right: 75 }}
              tickFormatter={thousands}
            />
            <YAxis
              {...axis}
              type="number"
              dataKey="jobs"
              name="Openings"
              domain={['auto', 'auto']}
              padding={{ top: 30, bottom: 30 }}
              width={52}
            />
            <ZAxis type="number" dataKey="rank" range={[1000, 120]} />
            <Tooltip content={PointTooltip} cursor={{ stroke: 'var(--c-ink-40)', strokeDasharray: '4 4' }} />
            <Scatter
              data={points}
              fill="var(--c-pop-1)"
              stroke="var(--c-ink)"
              strokeWidth={1.5}
              fillOpacity={0.8}
              isAnimationActive={animate}
            >
              {points.length <= 8 && (
                <LabelList dataKey="label" position="right" fill="var(--c-ink)" fontSize={12} stroke="none" />
              )}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </figure>

      <figure className="um-chart">
        <figcaption>
          <h2>Top tech jobs by university</h2>
          <p className="um-hint">Openings at Google, Meta, Amazon and Nvidia.</p>
        </figcaption>
        <ResponsiveContainer width="100%" height={90 + bars.length * 48}>
          <BarChart data={bars} layout="vertical" margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="var(--c-ink-12)" horizontal={false} />
            <XAxis {...axis} type="number" />
            <YAxis {...axis} type="category" dataKey="name" width={120} interval={0} />
            <Tooltip
              cursor={{ fill: 'var(--c-ink-06)' }}
              contentStyle={{
                background: 'var(--c-bg)',
                border: '1.5px solid var(--c-ink)',
                borderRadius: 'var(--r-sm)',
              }}
              itemStyle={{ color: 'var(--c-ink)' }}
            />
            <Legend
              itemSorter={null}
              wrapperStyle={{ fontSize: 13 }}
              formatter={(label) => <span style={{ color: 'var(--c-ink)' }}>{label}</span>}
            />
            {EMPLOYERS.map((e) => (
              <Bar
                key={e.key}
                dataKey={e.key}
                name={e.label}
                stackId="jobs"
                fill={e.color}
                stroke="var(--c-ink)"
                strokeWidth={1.5}
                barSize={28}
                isAnimationActive={animate}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </figure>
    </div>
  );
}
