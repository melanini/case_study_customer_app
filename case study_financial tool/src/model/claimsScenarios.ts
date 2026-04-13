export type ClaimsScenario = {
  id: string
  title: string
  shortLabel: string
  /** Expected value per subscriber per year (CHF), before confidence factor. */
  annualExpectedValueChf: number
  /** Annual probability this risk materialises for a typical subscriber. */
  probability: number
  earlyCostRangeChf: string
  lateCostRangeChf: string
  conservativeSavingChf: number
  shortRationale: string
}

export const CLAIMS_SCENARIOS: readonly ClaimsScenario[] = [
  {
    id: 'damp',
    title: 'Damp / water leak detected early',
    shortLabel: 'A — Damp / leak',
    annualExpectedValueChf: 180,
    probability: 0.03,
    earlyCostRangeChf: 'CHF 1,200–2,000',
    lateCostRangeChf: 'CHF 5,500–15,000',
    conservativeSavingChf: 6_000,
    shortRationale:
      'Humidity sensor alert in day 1–2 keeps drying and treatment small; undetected seepage escalates to structural drying, excavation, and contents loss.',
  },
  {
    id: 'freeze',
    title: 'Pipe freeze / burst detected early',
    shortLabel: 'B — Freeze / burst',
    annualExpectedValueChf: 210,
    probability: 0.012,
    earlyCostRangeChf: 'CHF 400–600',
    lateCostRangeChf: 'CHF 8,000–80,000 (catastrophic multi-floor)',
    conservativeSavingChf: 17_500,
    shortRationale:
      'Temperature alert and drained pipes limit work to a plumber callout; a late burst drives Swiss-scale remediation across multiple floors.',
  },
  {
    id: 'boiler',
    title: 'Boiler pressure caught early',
    shortLabel: 'C — Boiler pressure',
    annualExpectedValueChf: 176,
    probability: 0.08,
    earlyCostRangeChf: 'CHF 300–600',
    lateCostRangeChf: 'CHF 2,000–4,500',
    conservativeSavingChf: 2_200,
    shortRationale:
      'Pressure anomalies are common in older Swiss housing stock; early valve work avoids emergency callouts, heating failure, and flood risk.',
  },
] as const

export const totalAnnualClaimsExpectedValueChf = (): number =>
  CLAIMS_SCENARIOS.reduce((sum, s) => sum + s.annualExpectedValueChf, 0)
