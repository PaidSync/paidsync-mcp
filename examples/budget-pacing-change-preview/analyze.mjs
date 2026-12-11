import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const money = value => Math.round(value * 100) / 100;

export function analyze(input) {
  if (input.daysElapsed < 0 || input.daysElapsed > input.daysInMonth) throw new RangeError('Invalid elapsed days');
  const daysRemaining = input.daysInMonth - input.daysElapsed;
  return {
    currency: input.currency,
    daysRemaining,
    applied: false,
    previews: input.campaigns.map(row => {
      const currentProjectedSpend = money(row.spendToDate + daysRemaining * row.currentDailyBudget);
      const proposedProjectedSpend = money(row.spendToDate + daysRemaining * row.proposedDailyBudget);
      return {
        id: row.id,
        name: row.name,
        currentDailyBudget: row.currentDailyBudget,
        proposedDailyBudget: row.proposedDailyBudget,
        currentProjectedSpend,
        proposedProjectedSpend,
        projectedDifference: money(proposedProjectedSpend - currentProjectedSpend)
      };
    })
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: node analyze.mjs fixtures/sample.json');
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
