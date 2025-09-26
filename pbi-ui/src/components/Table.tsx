import React from 'react';

export function SimpleTable({ rows }: { rows: Array<Record<string, string | number | null>> }) {
  if (!rows.length) return <div style={{ opacity: 0.7 }}>No data</div>;
  const cols = Object.keys(rows[0]);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c} style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {cols.map((c) => (
                <td key={c} style={{ padding: '8px 12px', borderBottom: '1px solid #f5f5f5' }}>
                  {typeof r[c] === 'number' ? Intl.NumberFormat().format(r[c] as number) : String(r[c] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


