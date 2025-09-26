import React, { useEffect, useState } from 'react';
import { useFilters } from '../hooks/useFilters';
import { fetchKpis } from '../api';
import { MEASURES_LIST, toMeasureQueryMap } from '../measures';
import { SimpleBarChart } from '../components/Chart';
import { FiltersPanel } from '../components/FiltersPanel';

export default function ChartsPage({ datasetId }: { datasetId?: string }) {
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

  // Build a tiny dataset for chart: pick a few measures
  const chartData = [
    { label: 'Revenue (Actual)', value: Number(kpis['mesures_revenue_actual'] || 0) },
    { label: 'GM (Actual)', value: Number(kpis['mesures_gm_actual'] || 0) },
    { label: 'Total Hours (Actual)', value: Number(kpis['mesures_total_hours_actual'] || 0) },
    { label: 'FR Revenue', value: Number(kpis['mesures_fr_revenue'] || 0) },
  ];

  return (
    <div>
      <FiltersPanel options={options as any} state={state} setState={setState} />
      <SimpleBarChart data={chartData.map((d) => ({ name: d.label, value: d.value }))} xKey="name" yKey="value" />
    </div>
  );
}


