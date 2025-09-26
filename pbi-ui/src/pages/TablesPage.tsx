import React, { useEffect, useState } from 'react';
import { useFilters } from '../hooks/useFilters';
import { fetchKpis } from '../api';
import { MEASURES_LIST, toMeasureQueryMap } from '../measures';
import { FiltersPanel } from '../components/FiltersPanel';
import { SimpleTable } from '../components/Table';

export default function TablesPage({ datasetId }: { datasetId?: string }) {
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

  const rows = [
    {
      Metric: 'Revenue (Actual)',
      Value: kpis['mesures_revenue_actual'],
      Comment: kpis['measures_variance_kpi_fr_revenue_variance_display'],
    },
    { Metric: 'GM (Actual)', Value: kpis['mesures_gm_actual'], Comment: null },
    { Metric: 'Total Hours (Actual)', Value: kpis['mesures_total_hours_actual'], Comment: null },
  ];

  return (
    <div>
      <FiltersPanel options={options as any} state={state} setState={setState} />
      <SimpleTable rows={rows} />
    </div>
  );
}


