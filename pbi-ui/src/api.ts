const BASE = import.meta.env.VITE_BACKEND_BASE as string;

export async function fetchDistinct(dim: string, search?: string, datasetId?: string) {
  const params = new URLSearchParams({
    dim,
    ...(datasetId ? { datasetId } : {}),
    ...(search ? { search } : {}),
  });
  const res = await fetch(`${BASE}/api/pbi/distinct?${params.toString()}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<string[]>;
}

export type Filters = Record<string, string | number | (string | number)[] | { from?: string; to?: string }>;

export async function fetchKpis(
  measures: Record<string, string>,
  filters: Filters,
  datasetId?: string
) {
  const res = await fetch(`${BASE}/api/pbi/kpis`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ measures, filters, datasetId }),
  });
  if (!res.ok) throw new Error(await res.text());
  const raw = (await res.json()) as Record<string, unknown>;

  const expressionToKey: Record<string, string> = {};
  for (const [key, expr] of Object.entries(measures)) {
    expressionToKey[expr] = key; // e.g. "[_Backlog_GM_variance_Dynamic]" -> "measures_variance_backlog_gm_variance_dynamic"
  }

  const normalized: Record<string, number | string | null> = {};
  for (const [rawKey, rawValue] of Object.entries(raw)) {
    // Remove surrounding square brackets if present
    const unwrapped = rawKey.startsWith('[') && rawKey.endsWith(']') ? rawKey.slice(1, -1) : rawKey;

    // If the backend returned the expression label instead of the key, map it back
    const mappedKey = expressionToKey[`[${unwrapped}]`] || expressionToKey[unwrapped] || unwrapped;

    let value: number | string | null = null;
    if (typeof rawValue === 'number') {
      value = rawValue;
    } else if (rawValue == null || rawValue === '') {
      value = null;
    } else if (typeof rawValue === 'string') {
      // Try to parse numbers that may be formatted with commas; otherwise keep as string
      const numeric = Number((rawValue as string).replace(/,/g, ''));
      value = Number.isFinite(numeric) ? numeric : (rawValue as string);
    }

    normalized[mappedKey] = value;
  }

  return normalized;
}


