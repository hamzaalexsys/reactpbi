import { useMemo, useState, useEffect } from 'react';
import { fetchDistinct, type Filters } from '../api';
import { DIMENSIONS, type DimKey } from '../constants';

export interface FiltersState {
  FiscalYear: string[];
  MonthName: string[];
  BusinessUnit: string[];
  Portfolio: string[];
  Program: string[];
  from: string;
  to: string;
}

export function useFilters(datasetId?: string) {
  const [options, setOptions] = useState<Record<DimKey, string[]>>({
    FiscalYear: [],
    MonthName: [],
    BusinessUnit: [],
    Portfolio: [],
    Program: [],
  });
  const [state, setState] = useState<FiltersState>({
    FiscalYear: [],
    MonthName: [],
    BusinessUnit: [],
    Portfolio: [],
    Program: [],
    from: '',
    to: '',
  });

  useEffect(() => {
    (async () => {
      const [years, months, bus, ports, progs] = await Promise.all([
        fetchDistinct(DIMENSIONS.FiscalYear, undefined, datasetId),
        fetchDistinct(DIMENSIONS.MonthName, undefined, datasetId),
        fetchDistinct(DIMENSIONS.BusinessUnit, undefined, datasetId),
        fetchDistinct(DIMENSIONS.Portfolio, undefined, datasetId),
        fetchDistinct(DIMENSIONS.Program, undefined, datasetId),
      ]);
      setOptions({ FiscalYear: years, MonthName: months, BusinessUnit: bus, Portfolio: ports, Program: progs });
    })().catch(console.error);
  }, [datasetId]);

  const filters: Filters = useMemo(() => {
    const f: Filters = {};
    if (state.FiscalYear.length) f[DIMENSIONS.FiscalYear] = state.FiscalYear;
    if (state.MonthName.length) f[DIMENSIONS.MonthName] = state.MonthName;
    if (state.BusinessUnit.length) f[DIMENSIONS.BusinessUnit] = state.BusinessUnit;
    if (state.Portfolio.length) f[DIMENSIONS.Portfolio] = state.Portfolio;
    if (state.Program.length) f[DIMENSIONS.Program] = state.Program;
    if (state.from || state.to) f['Date[Date]'] = { ...(state.from ? { from: state.from } : {}), ...(state.to ? { to: state.to } : {}) };
    return f;
  }, [state]);

  return { options, state, setState, filters };
}


