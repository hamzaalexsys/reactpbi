import React from 'react'; // ensure JSX transform context

export function KpiCard({ title, value, valueFormat }: { title: string; value: number | string | null; valueFormat?: 'number' | 'pct' | 'string' }) {
  const fmt = (v: any) => {
    if (v == null) return '—';
    if (typeof v === 'string') return v;
    if (valueFormat === 'pct') return Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 }).format(v);
    return Intl.NumberFormat().format(v);
  };
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 700, marginTop: 6 }}>{fmt(value)}</div>
    </div>
  );
}

export function KpiGrid({ items, kpis }: { items: { key: string; label: string; fmt?: 'number' | 'pct' | 'string' }[]; kpis: Record<string, number | string | null> }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(220px,1fr))', gap: 16 }}>
      {items.map(({ key, label, fmt }) => (
        <KpiCard key={key} title={label} value={kpis[key]} valueFormat={fmt} />
      ))}
    </div>
  );
}


