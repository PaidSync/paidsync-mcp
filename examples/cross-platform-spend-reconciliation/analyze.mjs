import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cents = value => Math.round(value * 100);
const key = row => `${row.platform}|${row.account}|${row.currency}`;

export function analyze(input) {
  const detail = new Map();
  const currencies = new Map();
  for (const row of input.rows) {
    detail.set(key(row), (detail.get(key(row)) ?? 0) + cents(row.spend));
    currencies.set(row.currency, (currencies.get(row.currency) ?? 0) + cents(row.spend));
  }
  const totalsByCurrency = [...currencies].sort(([a], [b]) => a.localeCompare(b))
    .map(([currency, amount]) => ({ currency, detailSpend: amount / 100 }));
  const differences = input.reportedTotals.map(row => ({
    platform: row.platform,
    account: row.account,
    currency: row.currency,
    detailSpend: (detail.get(key(row)) ?? 0) / 100,
    reportedSpend: row.spend,
    difference: (cents(row.spend) - (detail.get(key(row)) ?? 0)) / 100
  })).filter(row => row.difference !== 0);
  return { period: input.period, timezone: input.timezone, totalsByCurrency, differences };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: node analyze.mjs fixtures/sample.json');
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
