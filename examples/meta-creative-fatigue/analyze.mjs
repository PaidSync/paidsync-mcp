import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const round = value => Math.round(value * 100) / 100;

export function analyze(input) {
  return {
    ads: input.ads.map(ad => {
      const earlyCtrPct = ad.early.impressions ? round(ad.early.clicks / ad.early.impressions * 100) : 0;
      const lateCtrPct = ad.late.impressions ? round(ad.late.clicks / ad.late.impressions * 100) : 0;
      const ctrDecayPct = earlyCtrPct ? round((earlyCtrPct - lateCtrPct) / earlyCtrPct * 100) : null;
      const sparseData = ad.early.impressions < input.minimumImpressions || ad.late.impressions < input.minimumImpressions;
      return {
        id: ad.id,
        earlyCtrPct,
        lateCtrPct,
        lateFrequency: ad.late.frequency,
        ctrDecayPct,
        sparseData,
        fatigueReview: !sparseData && ad.late.frequency >= input.frequencyThreshold && ctrDecayPct !== null && ctrDecayPct >= input.ctrDecayThresholdPct,
        warning: sparseData ? `Fewer than ${input.minimumImpressions} impressions in at least one period` : null
      };
    })
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: node analyze.mjs fixtures/sample.json');
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
