import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function analyze(input) {
  const ranked = input.accounts.map(account => {
    const issues = [];
    let score = 0;
    if (!account.trackingHealthy) { issues.push('tracking needs investigation'); score += 3; }
    if (account.spend >= 100 && account.conversions === 0) { issues.push('spend with zero conversions'); score += 2; }
    if (Math.abs(account.pacingVariancePct) >= 20) { issues.push('pacing variance at least 20%'); score += 1; }
    if (account.disapprovedAds > 0) { issues.push('disapproved ads'); score += 1; }
    return { id: account.id, name: account.name, currency: account.currency, score, issues };
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return { period: input.period, ranked };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: node analyze.mjs fixtures/sample.json');
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
