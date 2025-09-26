import React, { useEffect, useState } from 'react';
import { useFilters } from '../hooks/useFilters';
import { fetchKpis } from '../api';
import { MEASURES_LIST, toMeasureQueryMap } from '../measures';
import { KpiGrid } from '../components/Kpis';
import { FiltersPanel } from '../components/FiltersPanel';

export default function MeasuresPage({ datasetId }: { datasetId?: string }) {
  const { options, state, setState, filters } = useFilters(datasetId);
  const [kpis, setKpis] = useState<Record<string, number | string | null>>({});
  const MEASURES_MAP = toMeasureQueryMap(MEASURES_LIST);

  async function run() {
    const data = await fetchKpis(MEASURES_MAP, filters, datasetId);
    setKpis(data);
  }

  useEffect(() => {
    run().catch(console.error);
  }, [JSON.stringify(filters)]);

  const curated = [
    { key: 'mesures_revenue_actual', label: 'Revenue (Actual)', fmt: 'number' as const },
    { key: 'mesures_gm_actual', label: 'GM (Actual)', fmt: 'number' as const },
    { key: 'mesures_total_hours_actual', label: 'Total Hours (Actual)', fmt: 'number' as const },
    { key: 'mesures_fr_revenue', label: 'Forecast Revenue', fmt: 'number' as const },
    { key: 'mesures_fr_gm', label: 'Forecast GM', fmt: 'number' as const },
    { key: 'mesures_fr_hours', label: 'Forecast Hours', fmt: 'number' as const },
    { key: 'measures_variance_kpi_fr_revenue_variance_display', label: 'FR Revenue Variance', fmt: 'string' as const },
    { key: 'measures_variance_kpi_fr_revenue_variance_color', label: 'FR Rev Var Color', fmt: 'string' as const },
    { key: 'measures_variance_revenue_variance', label: 'Revenue Variance', fmt: 'number' as const },
  ];

  return (
    <div>
      <FiltersPanel options={options as any} state={state} setState={setState} />
      <div style={{ marginBottom: 12 }}>
        <button onClick={run}>Apply</button>
      </div>
      <KpiGrid items={curated} kpis={kpis} />
    </div>
  );
}


