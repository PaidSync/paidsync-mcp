import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function analyze(input) {
  const possibleExplanations = [];
  if (input.ads.dateBasis !== input.ga4.dateBasis) possibleExplanations.push('date basis differs');
  if (input.ads.attribution !== input.ga4.attribution) possibleExplanations.push('attribution model differs');
  if (input.ads.definition !== input.ga4.definition) possibleExplanations.push('counted conversion definition differs');
  if (input.ads.timezone !== input.ga4.timezone) possibleExplanations.push('report timezone differs');
  return {
    period: input.period,
    adsConversions: input.ads.conversions,
    ga4Conversions: input.ga4.conversions,
    gapAdsMinusGa4: Math.round((input.ads.conversions - input.ga4.conversions) * 100) / 100,
    possibleExplanations,
    requiresInvestigation: input.ads.conversions !== input.ga4.conversions,
    adjustedConversions: null
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: node analyze.mjs fixtures/sample.json');
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
