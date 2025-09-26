import React from 'react';
import { type FiltersState } from '../hooks/useFilters';

export function FiltersPanel({
  options,
  state,
  setState,
}: {
  options: Record<string, string[]>;
  state: FiltersState;
  setState: React.Dispatch<React.SetStateAction<FiltersState>>;
}) {
  const Multi = ({ label, keyName }: { label: string; keyName: keyof FiltersState }) => (
    <div>
      <div style={{ marginBottom: 6, fontWeight: 600 }}>{label}</div>
      <select
        multiple
        size={6}
        value={(state[keyName] as string[]) || []}
        onChange={(e) =>
          setState((s) => ({ ...s, [keyName]: Array.from(e.target.selectedOptions).map((o) => o.value) as any }))
        }
        style={{ width: '100%' }}
      >
        {(options[keyName as string] || []).map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </select>
      <div style={{ marginTop: 6 }}>
        <button onClick={() => setState((s) => ({ ...s, [keyName]: [] as any }))}>Clear</button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 }}>
      <Multi label="Fiscal Year" keyName="FiscalYear" />
      <Multi label="Month" keyName="MonthName" />
      <Multi label="Business Unit" keyName="BusinessUnit" />
      <Multi label="Portfolio" keyName="Portfolio" />
      <Multi label="Program" keyName="Program" />

      <div>
        <label>From (YYYY-MM-DD)</label>
        <br />
        <input
          value={state.from}
          onChange={(e) => setState((s) => ({ ...s, from: e.target.value }))}
          placeholder="2025-01-01"
        />
      </div>
      <div>
        <label>To (YYYY-MM-DD)</label>
        <br />
        <input
          value={state.to}
          onChange={(e) => setState((s) => ({ ...s, to: e.target.value }))}
          placeholder="2025-12-31"
        />
      </div>
    </div>
  );
}


