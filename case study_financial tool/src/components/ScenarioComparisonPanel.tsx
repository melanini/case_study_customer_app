import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { BASE_CASE_ASSUMPTIONS } from '../model/defaults'
import { computeModel } from '../model/engine'
import type { Assumptions, ModelOutput } from '../model/types'
import type { ScenarioSlot } from '../state/store'
import { formatCompactCurrency, formatCurrency, formatNumber, formatPercent } from '../utils/format'

type ScenarioKey = 'base' | 'conservative' | 'upside'

type Row =
  | { kind: 'section'; label: string }
  | { kind: 'metric'; label: string; format: (a: Assumptions, m: ModelOutput) => string }

const comparisonRows: Row[] = [
  { kind: 'section', label: 'Key assumptions' },
  {
    kind: 'metric',
    label: 'Year 1 conversion',
    format: (a) => formatPercent(a.year1ConversionRate, 1),
  },
  {
    kind: 'metric',
    label: 'Year 3 conversion',
    format: (a) => formatPercent(a.year3ConversionRate, 1),
  },
  {
    kind: 'metric',
    label: 'Monthly churn',
    format: (a) => formatPercent(a.monthlyChurnRate, 1),
  },
  {
    kind: 'metric',
    label: 'Claims savings confidence',
    format: (a) => formatPercent(a.claimsAvoidanceFactor, 0),
  },
  {
    kind: 'metric',
    label: 'B2B intel. / member / yr',
    format: (a) => formatCurrency(a.b2bIntelligenceRevenuePerMemberYear),
  },
  {
    kind: 'metric',
    label: 'Avg. intervention cost',
    format: (a) => formatCurrency(a.avgInterventionCost),
  },
  { kind: 'section', label: 'Outcomes (3-year model)' },
  {
    kind: 'metric',
    label: 'Net EBITDA (3 yr)',
    format: (_, m) => formatCompactCurrency(m.metrics.netEbitda3Year),
  },
  {
    kind: 'metric',
    label: 'Payback',
    format: (_, m) =>
      m.metrics.paybackMonths === null ? 'Beyond 36m' : `${m.metrics.paybackMonths} mo`,
  },
  {
    kind: 'metric',
    label: 'Break-even Y1 conversion',
    format: (_, m) =>
      m.metrics.breakEvenConversionRate === null
        ? '>25%'
        : formatPercent(m.metrics.breakEvenConversionRate, 1),
  },
  {
    kind: 'metric',
    label: 'Net value / subscriber / mo',
    format: (_, m) => formatCurrency(m.unitEconomics.netMonthlyValue),
  },
  {
    kind: 'metric',
    label: 'Active subscribers (end Y3)',
    format: (_, m) => formatNumber(m.monthlySeries[35]?.activeSubscribers ?? 0),
  },
  {
    kind: 'metric',
    label: 'Model health',
    format: (_, m) => m.health.title,
  },
]

type Props = {
  scenarioSlots: Record<'conservative' | 'upside', Assumptions>
  activeScenario: ScenarioSlot
  onRequestAnnotation?: (target: string) => void
}

const barColors: Record<ScenarioKey, string> = {
  base: '#0f2747',
  conservative: '#64748b',
  upside: '#0f9a4a',
}

export function ScenarioComparisonPanel({
  scenarioSlots,
  activeScenario,
  onRequestAnnotation,
}: Props) {
  const bundle = useMemo(() => {
    const baseA = BASE_CASE_ASSUMPTIONS
    const consA = scenarioSlots.conservative
    const upA = scenarioSlots.upside
    return {
      base: { assumptions: baseA, model: computeModel(baseA) },
      conservative: { assumptions: consA, model: computeModel(consA) },
      upside: { assumptions: upA, model: computeModel(upA) },
    }
  }, [scenarioSlots])

  const chartData = useMemo(
    () => [
      {
        key: 'base' as const,
        label: 'Base',
        netEbitda3Year: bundle.base.model.metrics.netEbitda3Year,
      },
      {
        key: 'conservative' as const,
        label: 'Conservative',
        netEbitda3Year: bundle.conservative.model.metrics.netEbitda3Year,
      },
      {
        key: 'upside' as const,
        label: 'Upside',
        netEbitda3Year: bundle.upside.model.metrics.netEbitda3Year,
      },
    ],
    [bundle],
  )

  return (
    <article
      className="card scenario-comparison-card"
      onDoubleClick={() => onRequestAnnotation?.('Scenario comparison')}
    >
      <header>
        <h3>Scenario analysis</h3>
        <p className="scenario-comparison-lede">
          Base is the locked reference case. Conservative and Upside use the values stored when you
          click &quot;Save to …&quot; on the scenario bar (defaults load on first visit).
        </p>
      </header>

      <div className="scenario-comparison-chart-wrap">
        <h4 className="scenario-comparison-subhead">3-year net EBITDA by scenario</h4>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: 4, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d4d8e1" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => formatCompactCurrency(Number(v))}
              width={76}
            />
            <Tooltip
              formatter={(value) => [formatCurrency(Number(value ?? 0)), 'Net EBITDA']}
              labelFormatter={(_, p) => String(p?.[0]?.payload?.label ?? '')}
            />
            <Bar dataKey="netEbitda3Year" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={400}>
              {chartData.map((row) => (
                <Cell key={row.key} fill={barColors[row.key]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h4 className="scenario-comparison-subhead">Side-by-side comparison</h4>
      <div className="scenario-comparison-table-scroll">
        <table className="scenario-comparison-table">
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th
                scope="col"
                className={activeScenario === 'base' ? 'is-active-scenario' : ''}
              >
                Base
              </th>
              <th
                scope="col"
                className={activeScenario === 'conservative' ? 'is-active-scenario' : ''}
              >
                Conservative
              </th>
              <th
                scope="col"
                className={activeScenario === 'upside' ? 'is-active-scenario' : ''}
              >
                Upside
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, idx) => {
              if (row.kind === 'section') {
                return (
                  <tr key={`s-${row.label}`} className="scenario-comparison-section">
                    <th colSpan={4} scope="colgroup">
                      {row.label}
                    </th>
                  </tr>
                )
              }

              return (
                <tr key={`m-${row.label}-${idx}`}>
                  <th scope="row">{row.label}</th>
                  <td className={activeScenario === 'base' ? 'is-active-scenario' : ''}>
                    {row.format(bundle.base.assumptions, bundle.base.model)}
                  </td>
                  <td className={activeScenario === 'conservative' ? 'is-active-scenario' : ''}>
                    {row.format(bundle.conservative.assumptions, bundle.conservative.model)}
                  </td>
                  <td className={activeScenario === 'upside' ? 'is-active-scenario' : ''}>
                    {row.format(bundle.upside.assumptions, bundle.upside.model)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </article>
  )
}
