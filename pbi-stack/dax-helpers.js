function ensureMeasureBrackets(name) {
  const n = (name || '').trim();
  if (!n) return '';
  return n.startsWith('[') ? n : `[${n}]`;
}

function splitTableCol(tableCol) {
  const m = /^([^[]+)\[([^\]]+)\]$/.exec((tableCol || '').trim());
  if (!m) return { table: '', col: '' };
  return { table: m[1].trim(), col: m[2].trim() };
}

function escapeDaxString(s) {
  return String(s).replace(/"/g, '""');
}

function dateToDATE(isoDateStr) {
  const [y, m, d] = String(isoDateStr || '').split('-').map(Number);
  if (!y || !m || !d) return 'BLANK()';
  return `DATE(${y},${m},${d})`;
}

function toDaxStringLiteral(v) {
  if (v == null) return 'BLANK()';
  if (typeof v === 'number') return String(v);
  if (v instanceof Date) {
    return dateToDATE(v.toISOString().slice(0, 10));
  }
  const s = String(v).trim();
  return `"${escapeDaxString(s)}"`;
}

function buildFiltersDax(filters = {}) {
  const lines = [];
  for (const [tableCol, val] of Object.entries(filters)) {
    const { table, col } = splitTableCol(tableCol);
    if (!table || !col) continue;

    if (val && typeof val === 'object' && !Array.isArray(val) && ('from' in val || 'to' in val)) {
      const from = val.from ? dateToDATE(val.from) : 'DATE(1900,1,1)';
      const to = val.to ? dateToDATE(val.to) : 'DATE(9999,12,31)';
      lines.push(`TREATAS(DATESBETWEEN('${table}'[${col}], ${from}, ${to}), '${table}'[${col}])`);
    } else {
      const arr = Array.isArray(val) ? val : [val];
      if (!arr.length) continue;
      const lits = arr.map(toDaxStringLiteral).join(', ');
      lines.push(`TREATAS({${lits}}, '${table}'[${col}])`);
    }
  }
  return lines;
}

function buildKpiRowDax(measuresMap = {}, filters = {}) {
  const rowPairs = [];
  for (const [key, measure] of Object.entries(measuresMap)) {
    const m = ensureMeasureBrackets(measure);
    rowPairs.push(`"${key}", ${m}`);
  }
  const filterLines = buildFiltersDax(filters);
  const filterBlock = filterLines.length ? `,\n    ${filterLines.join(',\n    ')}` : '';
  return (
`EVALUATE
CALCULATETABLE(
  ROW(
    ${rowPairs.join(',\n    ')}
  )${filterBlock}
)`
  );
}

function buildDistinctValuesDax(tableCol, search) {
  const { table, col } = splitTableCol(tableCol);
  if (!table || !col) return '';
  const hasSearch = search && String(search).trim().length > 0;
  return (
`EVALUATE
VAR __base =
  SUMMARIZECOLUMNS(
    '${table}'[${col}]
  )
RETURN
${hasSearch
  ? `FILTER(__base, SEARCH("${escapeDaxString(search)}", '${table}'[${col}], 1, 0) > 0)`
  : `__base`
}
ORDER BY '${table}'[${col}]`
  );
}

module.exports = {
  ensureMeasureBrackets,
  splitTableCol,
  toDaxStringLiteral,
  dateToDATE,
  buildFiltersDax,
  buildKpiRowDax,
  buildDistinctValuesDax,
};


