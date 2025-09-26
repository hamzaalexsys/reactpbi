import React from 'react';

export function SimpleBarChart({
  data,
  xKey,
  yKey,
}: {
  data: Array<Record<string, string | number>>;
  xKey: string;
  yKey: string;
}) {
  // Minimal inline bar chart without external libs
  const max = Math.max(1, ...data.map((d) => Number(d[yKey] || 0)));
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {data.map((d, i) => {
        const val = Number(d[yKey] || 0);
        const pct = Math.max(2, Math.round((val / max) * 100));
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 80px', alignItems: 'center', gap: 8 }}>
            <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{String(d[xKey])}</div>
            <div style={{ background: '#f3f4f6', borderRadius: 6, height: 20, position: 'relative' }}>
              <div style={{ width: `${pct}%`, background: '#6366f1', height: '100%', borderRadius: 6 }} />
            </div>
            <div style={{ textAlign: 'right' }}>{Intl.NumberFormat().format(val)}</div>
          </div>
        );
      })}
    </div>
  );
}


