export interface MeasureDef {
  key: string;
  table: string;
  name: string;
  label: string;
  format: string;
  compareDefault: string | null;
  description: string;
  useGlobalFilters?: boolean;
}

export const MEASURES_LIST: MeasureDef[] = [
  { key: 'measures_variance_backlog_gm_variance_dynamic', table: 'measures_variance', name: '_Backlog_GM_variance_Dynamic', label: '_Backlog_GM_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_backlog_rev_variance_dynamic', table: 'measures_variance', name: '_Backlog_Rev_variance_Dynamic', label: '_Backlog_Rev_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_ca_yoy_cost', table: 'measures_variance', name: 'CA YoY % cost', label: 'CA YoY % cost', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_ca_yoy_gm', table: 'measures_variance', name: 'CA YoY % gm', label: 'CA YoY % gm', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_ca_yoy_hour', table: 'measures_variance', name: 'CA YoY % hour', label: 'CA YoY % hour', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_ca_yoy_revenue', table: 'measures_variance', name: 'CA YoY % revenue', label: 'CA YoY % revenue', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_fr_cost_variance', table: 'measures_variance', name: 'Fr_Cost_Variance', label: 'Fr_Cost_Variance', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_gm_variance', table: 'measures_variance', name: 'GM_Variance', label: 'GM_Variance', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_cost_variance_color', table: 'measures_variance', name: 'KPI_Fr_Cost_Variance_Color', label: 'KPI_Fr_Cost_Variance_Color', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_cost_variance_display', table: 'measures_variance', name: 'KPI_Fr_Cost_Variance_Display', label: 'KPI_Fr_Cost_Variance_Display', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_gm_variance_color', table: 'measures_variance', name: 'KPI_Fr_GM_variance_Color', label: 'KPI_Fr_GM_variance_Color', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_gm_variance_display', table: 'measures_variance', name: 'KPI_Fr_GM_variance_Display', label: 'KPI_Fr_GM_variance_Display', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_hours_variance_color', table: 'measures_variance', name: 'KPI_Fr_Hours_Variance_Color', label: 'KPI_Fr_Hours_Variance_Color', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_hours_variance_display', table: 'measures_variance', name: 'KPI_Fr_Hours_Variance_Display', label: 'KPI_Fr_Hours_Variance_Display', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_revenue_variance_color', table: 'measures_variance', name: 'KPI_Fr_revenue_variance_Color', label: 'KPI_Fr_revenue_variance_Color', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_kpi_fr_revenue_variance_display', table: 'measures_variance', name: 'KPI_Fr_revenue_variance_Display', label: 'KPI_Fr_revenue_variance_Display', format: 'number', compareDefault: null, description: '' },
  { key: 'measures_variance_revenue_variance', table: 'measures_variance', name: 'Revenue_Variance', label: 'Revenue_Variance', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_cost_variance_dynamic', table: 'Mesure k/M/B', name: '_Fr_cost_variance_Dynamic', label: '_Fr_cost_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_gm_variance_dynamic', table: 'Mesure k/M/B', name: '_Fr_gm_variance_Dynamic', label: '_Fr_gm_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_hours_variance_dynamic', table: 'Mesure k/M/B', name: '_Fr_hours_variance_Dynamic', label: '_Fr_hours_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_new_bus_gm_variance_dynamic', table: 'Mesure k/M/B', name: '_New_Bus_GM_variance_Dynamic', label: '_New_Bus_GM_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_new_bus_rev_variance_dynamic', table: 'Mesure k/M/B', name: '_New_Bus_Rev_variance_Dynamic', label: '_New_Bus_Rev_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_backlog_gm_dynamic', table: 'Mesure k/M/B', name: 'Backlog_GM_Dynamic', label: 'Backlog_GM_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_backlog_rev_dynamic', table: 'Mesure k/M/B', name: 'Backlog_Rev_Dynamic', label: 'Backlog_Rev_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_cost_dynamic', table: 'Mesure k/M/B', name: 'Fr_cost_Dynamic', label: 'Fr_cost_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_gm_dynamic', table: 'Mesure k/M/B', name: 'Fr_GM_Dynamic', label: 'Fr_GM_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_hour_dynamic', table: 'Mesure k/M/B', name: 'Fr_Hour_Dynamic', label: 'Fr_Hour_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_revenue_dynamic', table: 'Mesure k/M/B', name: 'Fr_Revenue_Dynamic', label: 'Fr_Revenue_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_fr_revenue_variance_dynamic', table: 'Mesure k/M/B', name: 'Fr_revenue_variance_Dynamic', label: 'Fr_revenue_variance_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_gm_actual_dynamic', table: 'Mesure k/M/B', name: 'GM (ACTUAL)_Dynamic', label: 'GM (ACTUAL)_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_revenue_actual_dynamic', table: 'Mesure k/M/B', name: 'Revenue(Actual)_Dynamic', label: 'Revenue(Actual)_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesure_k_m_b_total_hours_actual_dynamic', table: 'Mesure k/M/B', name: 'Total_Hours(ACTUAL)_Dynamic', label: 'Total_Hours(ACTUAL)_Dynamic', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_cost_actual', table: 'Mesures', name: 'Cost (ACTUAL)', label: 'Cost (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_cost_labor_actual', table: 'Mesures', name: 'Cost Labor (ACTUAL)', label: 'Cost Labor (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_cost_nonlabor_actual', table: 'Mesures', name: 'Cost NonLabor (ACTUAL)', label: 'Cost NonLabor (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_cost', table: 'Mesures', name: 'Fr_Cost', label: 'Fr_Cost', format: 'number', compareDefault: null, description: '', useGlobalFilters: true },
  { key: 'mesures_fr_cost_labor', table: 'Mesures', name: 'Fr_Cost_Labor', label: 'Fr_Cost_Labor', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_cost_nonlabor', table: 'Mesures', name: 'Fr_Cost_NonLabor', label: 'Fr_Cost_NonLabor', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_gm', table: 'Mesures', name: 'Fr_GM', label: 'Fr_GM', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_gm_pct', table: 'Mesures', name: 'Fr_GM %', label: 'Fr_GM %', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_fr_gm_labor', table: 'Mesures', name: 'Fr_GM Labor', label: 'Fr_GM Labor', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_gm_nonlabor', table: 'Mesures', name: 'Fr_GM NonLabor', label: 'Fr_GM NonLabor', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_hours', table: 'Mesures', name: 'Fr_Hours', label: 'Fr_Hours', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_revenue', table: 'Mesures', name: 'Fr_Revenue', label: 'Fr_Revenue', format: 'number', compareDefault: null, description: '', useGlobalFilters: true },
  { key: 'mesures_fr_revenue_labor', table: 'Mesures', name: 'Fr_Revenue_Labor', label: 'Fr_Revenue_Labor', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_fr_revenue_nonlabor', table: 'Mesures', name: 'Fr_Revenue_NonLabor', label: 'Fr_Revenue_NonLabor', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_ftee', table: 'Mesures', name: 'FTEE', label: 'FTEE', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_ftee_forecast', table: 'Mesures', name: 'FTEE_Forecast', label: 'FTEE_Forecast', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_gm', table: 'Mesures', name: 'GM', label: 'GM', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_gm_actual', table: 'Mesures', name: 'GM (ACTUAL)', label: 'GM (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_gm_weight', table: 'Mesures', name: 'GM % Weight', label: 'GM % Weight', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_gm_labor_actual', table: 'Mesures', name: 'GM Labor (ACTUAL)', label: 'GM Labor (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_gm_nonlabor_actual', table: 'Mesures', name: 'GM NonLabor (ACTUAL)', label: 'GM NonLabor (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_gm_rate', table: 'Mesures', name: 'GM Rate', label: 'GM Rate', format: 'number(2)', compareDefault: null, description: '' },
  { key: 'mesures_gm_security_weight', table: 'Mesures', name: 'GM Security % Weight', label: 'GM Security % Weight', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_hours', table: 'Mesures', name: 'Hours', label: 'Hours', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_hours_weight', table: 'Mesures', name: 'Hours % Weight', label: 'Hours % Weight', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_hours_security_weight', table: 'Mesures', name: 'Hours Security % Weight', label: 'Hours Security % Weight', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_revenue', table: 'Mesures', name: 'Revenue', label: 'Revenue', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_revenue_actual', table: 'Mesures', name: 'Revenue (ACTUAL)', label: 'Revenue (ACTUAL)', format: 'number(2)', compareDefault: null, description: '' },
  { key: 'mesures_revenue_weight', table: 'Mesures', name: 'Revenue % Weight', label: 'Revenue % Weight', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_revenue_labor_actual', table: 'Mesures', name: 'Revenue Labor (ACTUAL)', label: 'Revenue Labor (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_revenue_nonlabor_actual', table: 'Mesures', name: 'Revenue NonLabor (ACTUAL)', label: 'Revenue NonLabor (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_revenue_rate', table: 'Mesures', name: 'Revenue Rate', label: 'Revenue Rate', format: 'number', compareDefault: null, description: '' },
  { key: 'mesures_revenue_security_weight', table: 'Mesures', name: 'Revenue Security % Weight', label: 'Revenue Security % Weight', format: 'pct(1)', compareDefault: null, description: '' },
  { key: 'mesures_total_hours_actual', table: 'Mesures', name: 'Total Hours (ACTUAL)', label: 'Total Hours (ACTUAL)', format: 'number', compareDefault: null, description: '' },
  { key: 'month_measure', table: 'Month', name: 'Measure%', label: 'Measure%', format: 'number', compareDefault: null, description: '' },
];

export function toMeasureQueryMap(list: MeasureDef[]): Record<string, string> {
  const map: Record<string, string> = {};
  for (const m of list) {
    map[m.key] = `[${m.name}]`;
  }
  return map;
}


