import { memo, useCallback, useState } from 'react';
import type { ChangeEvent, ClipboardEvent, Dispatch, FocusEvent, SetStateAction } from 'react';
import {
  COLUMNS,
  DEFAULT_PROGRAMS,
  cellText,
  fromCsv,
  newProgram,
  parseCell,
  parseDelimited,
  toCsv,
  withCell,
} from './data';
import { totalTuition } from './engine';
import { GRE_STATUSES, type University } from './types';

const skippedText = (n: number) =>
  n ? ` ${n} ${n === 1 ? 'cell was' : 'cells were'} skipped because the value didn't fit the column.` : '';

interface RowProps {
  program: University;
  onCommit: (id: string, column: number, text: string) => boolean;
  onPasteBlock: (id: string, column: number, text: string) => void;
  onDelete: (id: string) => void;
}

const EditorRow = memo(function EditorRow({ program: u, onCommit, onPasteBlock, onDelete }: RowProps) {
  return (
    <tr>
      {COLUMNS.map((column, i) => {
        const text = cellText(u, column);
        const shared = {
          className: 'um-cell',
          'aria-label': `${column.label}, ${u.name || 'new program'}`,
          style: { width: `${column.width}rem` },
        };
        return (
          <td key={column.label}>
            {column.kind === 'gre' ? (
              <select {...shared} value={text} onChange={(e) => onCommit(u.id, i, e.target.value)}>
                <option value="">—</option>
                {GRE_STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : (
              <input
                key={text}
                {...shared}
                type={column.kind === 'date' ? 'date' : 'text'}
                inputMode={column.kind === 'number' ? 'decimal' : undefined}
                placeholder={column.label === 'Total tuition' ? totalTuition(u)?.toString() : undefined}
                defaultValue={text}
                onBlur={(e: FocusEvent<HTMLInputElement>) => {
                  if (e.target.value !== text && !onCommit(u.id, i, e.target.value)) e.target.value = text;
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') e.currentTarget.blur();
                }}
                onPaste={(e: ClipboardEvent<HTMLInputElement>) => {
                  const pasted = e.clipboardData.getData('text/plain').replace(/\r?\n$/, '');
                  if (!/[\t\n]/.test(pasted)) return;
                  e.preventDefault();
                  onPasteBlock(u.id, i, pasted);
                }}
              />
            )}
          </td>
        );
      })}
      <td>
        <button
          className="um-preset__delete"
          aria-label={`Delete ${u.name || 'new program'}`}
          onClick={() => onDelete(u.id)}
        >
          ×
        </button>
      </td>
    </tr>
  );
});

interface EditorProps {
  programs: University[];
  onChange: Dispatch<SetStateAction<University[]>>;
  onClose: () => void;
}

export function DataEditor({ programs, onChange, onClose }: EditorProps) {
  const [status, setStatus] = useState('');

  const commit = useCallback(
    (id: string, column: number, text: string) => {
      const value = parseCell(COLUMNS[column], text);
      if (value === null) {
        setStatus(`"${text}" doesn't fit ${COLUMNS[column].label}, so the old value was kept.`);
        return false;
      }
      setStatus('');
      onChange((prev) => prev.map((u) => (u.id === id ? withCell(u, COLUMNS[column], value) : u)));
      return true;
    },
    [onChange],
  );

  const pasteBlock = useCallback(
    (id: string, column: number, text: string) => {
      const block = parseDelimited(text, '\t').map((row) =>
        row.slice(0, COLUMNS.length - column).map((cell, i) => parseCell(COLUMNS[column + i], cell)),
      );
      const added = block.map(newProgram);
      onChange((prev) => {
        const next = [...prev];
        const start = prev.findIndex((u) => u.id === id);
        block.forEach((row, r) => {
          next[start + r] = row.reduce<University>(
            (u, value, i) => (value === null ? u : withCell(u, COLUMNS[column + i], value)),
            next[start + r] ?? added[r],
          );
        });
        return next;
      });
      const skipped = block.flat().filter((v) => v === null).length;
      setStatus(`Pasted ${block.length} ${block.length === 1 ? 'row' : 'rows'}.${skippedText(skipped)}`);
    },
    [onChange],
  );

  const remove = useCallback((id: string) => onChange((prev) => prev.filter((u) => u.id !== id)), [onChange]);

  const importFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const result = fromCsv(await file.text());
    input.value = '';
    if (!result?.programs.length) {
      setStatus('Nothing imported. The file needs a header row with a "University" column and at least one program.');
      return;
    }
    onChange(result.programs);
    setStatus(`Imported ${result.programs.length} programs.${skippedText(result.skipped)}`);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob(['\uFEFF', toCsv(programs)], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'us-masters.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    if (!window.confirm('Discard your edits and go back to the original data?')) return;
    onChange(DEFAULT_PROGRAMS);
    setStatus('Original data restored.');
  };

  return (
    <section className="um-editor" aria-label="Edit data">
      <div className="um-results__bar">
        <button className="um-chip" onClick={onClose}>
          ← Ranking
        </button>
        <div className="tag-row">
          <button className="um-chip" onClick={() => onChange((prev) => [newProgram(), ...prev])}>
            Add program
          </button>
          <label className="um-chip um-file">
            Import CSV
            <input type="file" accept=".csv,.tsv,text/csv" onChange={importFile} />
          </label>
          <button className="um-chip" onClick={download}>
            Download CSV
          </button>
          <button className="um-chip" onClick={reset} disabled={programs === DEFAULT_PROGRAMS}>
            Reset
          </button>
        </div>
      </div>
      <p className="um-hint">
        Edits update the ranking and stay in this browser tab until you close it. You can paste a block
        of cells straight from Excel or Google Sheets. Importing a CSV replaces the whole list, so
        download it first to get the right columns. Leave Total tuition blank to use tuition × years.
      </p>
      <p className="um-hint" role="status">
        {status}
      </p>
      <div className="um-grid-scroll" tabIndex={0} role="region" aria-label="Program data">
        <table className="um-grid">
          <thead>
            <tr>
              {COLUMNS.map((c) => (
                <th key={c.label} scope="col" className="mono">
                  {c.label}
                </th>
              ))}
              <th aria-label="Delete" />
            </tr>
          </thead>
          <tbody>
            {programs.map((u) => (
              <EditorRow key={u.id} program={u} onCommit={commit} onPasteBlock={pasteBlock} onDelete={remove} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
