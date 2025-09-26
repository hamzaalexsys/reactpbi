import React from 'react';
import { useFilters } from '../hooks/useFilters';
import { FiltersPanel } from '../components/FiltersPanel';

export default function DimensionsPage({ datasetId }: { datasetId?: string }) {
  const { options, state, setState } = useFilters(datasetId);
  return (
    <div>
      <FiltersPanel options={options as any} state={state} setState={setState} />
      <div style={{ opacity: 0.7 }}>Select values to see how filters are constructed across pages.</div>
    </div>
  );
}


