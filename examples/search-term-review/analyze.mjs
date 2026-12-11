import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function analyze(input) {
  const grouped = new Map();
  for (const row of input.rows) {
    const query = row.query.trim().toLowerCase();
    const item = grouped.get(query) ?? { query, spend: 0, clicks: 0, conversions: 0 };
    item.spend = Math.round((item.spend + row.spend) * 100) / 100;
    item.clicks += row.clicks;
    item.conversions += row.conversions;
    grouped.set(query, item);
  }
  const rows = [...grouped.values()].sort((a, b) => b.spend - a.spend || a.query.localeCompare(b.query));
  return {
    currency: input.currency,
    reviewCandidates: rows.filter(row => row.conversions === 0 && row.spend >= input.minimumSpend && row.clicks >= input.minimumClicks),
    protectedConvertingQueries: rows.filter(row => row.conversions > 0).map(row => row.query)
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: node analyze.mjs fixtures/sample.json');
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
