import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import type { Assumptions, ModelOutput } from '../model/types'
import type { ScenarioSlot } from '../state/store'
import { formatCompactCurrency, formatCurrency, formatNumber, formatPercent } from '../utils/format'
import { ScenarioComparisonPanel } from './ScenarioComparisonPanel'

type SectionProps = {
  model: ModelOutput
  onRequestAnnotation: (target: string) => void
}

type ResultsPanelProps = SectionProps & {
  scenarioSlots: Record<'conservative' | 'upside', Assumptions>
  activeScenario: ScenarioSlot
}

export function ResultsPanel({
  model,
  scenarioSlots,
  activeScenario,
  onRequestAnnotation,
}: ResultsPanelProps) {
  return (
    <section className="results-panel">
      <SubscriberGrowthChart model={model} onRequestAnnotation={onRequestAnnotation} />
      <ScenarioComparisonPanel
        scenarioSlots={scenarioSlots}
        activeScenario={activeScenario}
        onRequestAnnotation={onRequestAnnotation}
      />
      <PnLWaterfall model={model} onRequestAnnotation={onRequestAnnotation} />
      <UnitEconomicsTable model={model} onRequestAnnotation={onRequestAnnotation} />
      <KeyMetricsStrip model={model} onRequestAnnotation={onRequestAnnotation} />
    </section>
  )
}

function SubscriberGrowthChart({ model, onRequestAnnotation }: SectionProps) {
  const year1End = model.monthlySeries[11]
  const year3End = model.monthlySeries[35]
  const peakGrowth = model.monthlySeries.reduce((peak, row) =>
    row.newSubscribers > peak.newSubscribers ? row : peak,
  )

  return (
    <article className="card chart-card" onDoubleClick={() => onRequestAnnotation('Subscriber Growth')}>
      <header>
        <h3>Subscriber Growth Chart</h3>
      </header>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={model.monthlySeries}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d4d8e1" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => {
                const numeric = Number(value ?? 0)
                if (
                  name === 'newSubscribers' ||
                  name === 'activeSubscribers' ||
                  name === 'cumulativeChurnedSubscribers'
                ) {
                  return formatNumber(numeric)
                }
                return formatCurrency(numeric)
              }}
            />
            <Area
              type="monotone"
              dataKey="activeSubscribers"
              stackId="subs"
              stroke="#0f2747"
              fill="#0f2747"
              fillOpacity={0.7}
              isAnimationActive
              animationDuration={400}
            />
            <Area
              type="monotone"
              dataKey="cumulativeChurnedSubscribers"
              stackId="subs"
              stroke="#9db4d8"
              fill="#9db4d8"
              fillOpacity={0.35}
              isAnimationActive
              animationDuration={400}
            />
            <Line
              type="monotone"
              dataKey="newSubscribers"
              stroke="#f59e0b"
              dot={false}
              isAnimationActive
              animationDuration={400}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-callouts">
        <span>Year 1 end: {formatNumber(year1End.activeSubscribers)}</span>
        <span>Year 3 end: {formatNumber(year3End.activeSubscribers)}</span>
        <span>Peak growth month: M{peakGrowth.month}</span>
      </div>
    </article>
  )
}

function PnLWaterfall({ model, onRequestAnnotation }: SectionProps) {
  const { waterfall } = model

  const bars = [
    ['Subscription Revenue', waterfall.revenue.subscription, 'revenue'],
    ['Claims Avoidance Value', waterfall.revenue.claimsAvoidance, 'revenue'],
    ['Retention Uplift Value', waterfall.revenue.retentionUplift, 'revenue'],
    ['Cross-sell Uplift', waterfall.revenue.crossSellUplift, 'revenue'],
    ['B2B Intelligence Revenue', waterfall.revenue.b2bIntelligence, 'revenue'],
    ['Trades Intervention Costs', -waterfall.costs.interventions, 'cost'],
    ['Wellbeing Credit Costs', -waterfall.costs.wellbeingCredits, 'cost'],
    ['Platform & Infrastructure', -waterfall.costs.platformInfrastructure, 'cost'],
    ['Customer Service Costs', -waterfall.costs.customerService, 'cost'],
    ['Technology Investment', -waterfall.investments.technology, 'investment'],
    ['Reskilling Investment', -waterfall.investments.reskilling, 'investment'],
    ['Partner Network Investment', -waterfall.investments.partnerNetwork, 'investment'],
  ] as const

  const maxMagnitude = Math.max(
    ...bars.map(([, value]) => Math.abs(value)),
    Math.abs(waterfall.netEbitda),
  )

  return (
    <article className="card" onDoubleClick={() => onRequestAnnotation('P&L Waterfall')}>
      <header>
        <h3>3-Year P&amp;L Waterfall</h3>
      </header>
      <div className="waterfall-list">
        {bars.map(([label, value, tone]) => (
          <div className="waterfall-row" key={label}>
            <span>{label}</span>
            <div className="waterfall-bar-wrap">
              <div
                className={`waterfall-bar tone-${tone}`}
                style={{ width: `${(Math.abs(value) / maxMagnitude) * 100}%` }}
              />
            </div>
            <strong>{formatCompactCurrency(value)}</strong>
          </div>
        ))}
        <div className="waterfall-row total-row">
          <span>NET 3-YEAR EBITDA</span>
          <div className="waterfall-bar-wrap">
            <div
              className={`waterfall-bar ${waterfall.netEbitda >= 0 ? 'tone-net-positive pulse' : 'tone-net-negative'}`}
              style={{ width: `${(Math.abs(waterfall.netEbitda) / maxMagnitude) * 100}%` }}
            />
          </div>
          <strong>{formatCompactCurrency(waterfall.netEbitda)}</strong>
        </div>
      </div>
    </article>
  )
}

function UnitEconomicsTable({ model, onRequestAnnotation }: SectionProps) {
  const u = model.unitEconomics

  return (
    <article className="card" onDoubleClick={() => onRequestAnnotation('Unit Economics')}>
      <header>
        <h3>Unit Economics Breakdown</h3>
      </header>
      <table className="economics-table">
        <tbody>
          <tr>
            <th>Subscription fee</th>
            <td>{formatCurrency(u.subscriptionFee)}</td>
          </tr>
          <tr>
            <th>Claims avoidance</th>
            <td>{formatCurrency(u.claimsAvoidance)}</td>
          </tr>
          <tr>
            <th>Retention uplift</th>
            <td>{formatCurrency(u.retentionUplift)}</td>
          </tr>
          <tr>
            <th>Cross-sell uplift</th>
            <td>{formatCurrency(u.crossSellUplift)}</td>
          </tr>
          <tr>
            <th>B2B intelligence (Yr 2+)</th>
            <td>
              {formatCurrency(u.b2bIntelligenceYear2Plus)}
            </td>
          </tr>
          <tr className="group-row">
            <th>Total value</th>
            <td>{formatCurrency(u.totalValue)}</td>
          </tr>
          <tr>
            <th>Trades interventions</th>
            <td>{formatCurrency(u.interventions)}</td>
          </tr>
          <tr>
            <th>Wellbeing credits</th>
            <td>{formatCurrency(u.wellbeingCredits)}</td>
          </tr>
          <tr>
            <th>Platform &amp; infrastructure</th>
            <td>
              {formatCurrency(u.platformInfrastructure)}
            </td>
          </tr>
          <tr>
            <th>Customer service</th>
            <td>{formatCurrency(u.customerService)}</td>
          </tr>
          <tr>
            <th>Nudge system</th>
            <td>{formatCurrency(u.nudgeSystem)}</td>
          </tr>
          <tr className="group-row">
            <th>Total costs</th>
            <td>{formatCurrency(u.totalCosts)}</td>
          </tr>
          <tr className={u.netMonthlyValue < 0 ? 'negative' : 'positive'}>
            <th>NET VALUE / SUBSCRIBER</th>
            <td>
              {formatCurrency(u.netMonthlyValue)}
            </td>
          </tr>
          <tr className={u.netMonthlyValue < 0 ? 'negative' : 'positive'}>
            <th>NET VALUE / YEAR</th>
            <td>
              {formatCurrency(u.netYearlyValue)}
            </td>
          </tr>
        </tbody>
      </table>
      {u.negativeDriver && <p className="warning-note">{u.negativeDriver}</p>}
    </article>
  )
}

function KeyMetricsStrip({ model, onRequestAnnotation }: SectionProps) {
  return (
    <article className="card metrics-strip" onDoubleClick={() => onRequestAnnotation('Key Metrics')}>
      <div className="metric">
        <span>3-YEAR NET EBITDA</span>
        <strong>{formatCompactCurrency(model.metrics.netEbitda3Year)}</strong>
      </div>
      <div className="metric">
        <span>PAYBACK PERIOD</span>
        <strong>
          {model.metrics.paybackMonths === null
            ? 'Beyond 36m'
            : `${model.metrics.paybackMonths} months`}
        </strong>
      </div>
      <div className="metric">
        <span>BREAK-EVEN CONVERSION</span>
        <strong>
          {model.metrics.breakEvenConversionRate === null
            ? '>25%'
            : formatPercent(model.metrics.breakEvenConversionRate, 1)}
        </strong>
      </div>
      <div className="metric">
        <span>LTV UPLIFT vs STANDARD POLICYHOLDER</span>
        <strong>{`${model.metrics.ltvUpliftVsStandard.toFixed(1)}x`}</strong>
      </div>
    </article>
  )
}
