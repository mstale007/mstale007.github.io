import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import {
  CRITERIA,
  DEFAULT_WEIGHTS,
  MAX_WEIGHT,
  NO_FILTERS,
  loadPresets,
  money,
  storePresets,
  type Filters,
  type Preset,
  type Weights,
} from './engine';
import type { GreStatus } from './types';

interface ControlsProps {
  weights: Weights;
  onWeights: (w: Weights) => void;
  filters: Filters;
  onFilters: (f: Filters) => void;
  courses: string[];
  greStatuses: GreStatus[];
  costRange: [number, number];
}

const fill = (value: number, min: number, max: number) =>
  ({ '--fill': `${max > min ? ((value - min) / (max - min)) * 100 : 100}%` }) as CSSProperties;

const toggle = <T,>(list: T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

const toNumber = (value: string) => (value === '' ? null : Number(value));

export function Controls({
  weights,
  onWeights,
  filters,
  onFilters,
  courses,
  greStatuses,
  costRange: [minCost, maxCost],
}: ControlsProps) {
  const [presets, setPresets] = useState<Preset[]>(loadPresets);
  const [presetName, setPresetName] = useState('');

  const updatePresets = (next: Preset[]) => {
    setPresets(next);
    storePresets(next);
  };

  const savePreset = (e: FormEvent) => {
    e.preventDefault();
    const name = presetName.trim();
    if (!name) return;
    updatePresets([...presets.filter((p) => p.name !== name), { name, weights }]);
    setPresetName('');
  };

  const patch = (p: Partial<Filters>) => onFilters({ ...filters, ...p });
  const cost = filters.maxCost ?? maxCost;

  return (
    <aside className="um-controls" aria-label="Weights and filters">
      <section className="um-panel">
        <div className="um-panel__head">
          <h2 className="mono">( Weights )</h2>
          <button className="um-link mono" onClick={() => onWeights(DEFAULT_WEIGHTS)}>
            Reset
          </button>
        </div>

        {CRITERIA.map(({ key, label }) => (
          <label key={key} className="um-field">
            <span className="um-field__row">
              {label}
              <output className="mono">{weights[key]}</output>
            </span>
            <input
              type="range"
              className="um-range"
              min={0}
              max={MAX_WEIGHT}
              value={weights[key]}
              style={fill(weights[key], 0, MAX_WEIGHT)}
              onChange={(e) => onWeights({ ...weights, [key]: Number(e.target.value) })}
            />
          </label>
        ))}

        <form className="um-preset-form" onSubmit={savePreset}>
          <input
            className="um-input"
            aria-label="Preset name"
            placeholder="Name this mix"
            maxLength={30}
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
          />
          <button className="um-chip" type="submit" disabled={!presetName.trim()}>
            Save
          </button>
        </form>

        {presets.length > 0 && (
          <ul className="tag-row" aria-label="Saved presets">
            {presets.map((p) => (
              <li key={p.name} className="um-preset">
                <button className="um-chip" onClick={() => onWeights(p.weights)}>
                  {p.name}
                </button>
                <button
                  className="um-preset__delete"
                  aria-label={`Delete preset ${p.name}`}
                  onClick={() => updatePresets(presets.filter((x) => x !== p))}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="um-panel">
        <div className="um-panel__head">
          <h2 className="mono">( Filters )</h2>
          <button className="um-link mono" onClick={() => onFilters(NO_FILTERS)}>
            Clear
          </button>
        </div>

        <label className="um-field">
          <span>Search</span>
          <input
            type="search"
            className="um-input"
            placeholder="University, city or course"
            value={filters.query}
            onChange={(e) => patch({ query: e.target.value })}
          />
        </label>

        <fieldset className="um-field">
          <legend>Course</legend>
          <div className="tag-row">
            {courses.map((c) => (
              <button
                key={c}
                className="um-chip"
                aria-pressed={filters.courses.includes(c)}
                onClick={() => patch({ courses: toggle(filters.courses, c) })}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="um-field">
          <legend>GRE</legend>
          <div className="tag-row">
            {greStatuses.map((g) => (
              <button
                key={g}
                className="um-chip"
                aria-pressed={filters.gre.includes(g)}
                onClick={() => patch({ gre: toggle(filters.gre, g) })}
              >
                {g}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="um-field">
          <span className="um-field__row">
            Max total cost
            <output className="mono">{filters.maxCost === null ? 'Any' : money(cost)}</output>
          </span>
          <input
            type="range"
            className="um-range"
            min={minCost}
            max={maxCost}
            step={1000}
            value={cost}
            style={fill(cost, minCost, maxCost)}
            onChange={(e) => {
              const value = Number(e.target.value);
              patch({ maxCost: value >= maxCost ? null : value });
            }}
          />
        </label>

        <div className="um-field um-field--split">
          <label>
            <span>My TOEFL</span>
            <input
              type="number"
              className="um-input"
              min={0}
              max={120}
              placeholder="0–120"
              value={filters.toefl ?? ''}
              onChange={(e) => patch({ toefl: toNumber(e.target.value) })}
            />
          </label>
          <label>
            <span>My GRE</span>
            <input
              type="number"
              className="um-input"
              min={260}
              max={340}
              placeholder="260–340"
              value={filters.greScore ?? ''}
              onChange={(e) => patch({ greScore: toNumber(e.target.value) })}
            />
          </label>
        </div>
        <p className="um-hint">
          Hides programs whose TOEFL or average GRE is above your score. Programs with no listed
          cost, TOEFL or GRE figure stay visible.
        </p>
      </section>
    </aside>
  );
}
