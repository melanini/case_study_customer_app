import type { ModelHealth } from '../model/types'

type Props = {
  health: ModelHealth
  paybackMonths: number | null
  breakEvenConversion: number | null
}

export function HealthBar({ health, paybackMonths, breakEvenConversion }: Props) {
  return (
    <footer className={`health-bar health-${health.state}`}>
      <div>
        <strong>MODEL HEALTH {health.state === 'robust' ? '🟢' : health.state === 'sensitive' ? '🟡' : '🔴'}</strong>
        <p>{health.message}</p>
      </div>
      <div className="health-metrics">
        <span>Payback: {paybackMonths ? `${paybackMonths} months` : 'Beyond 36 months'}</span>
        <span>
          Break-even:{' '}
          {breakEvenConversion === null ? '>25%' : `${(breakEvenConversion * 100).toFixed(1)}%`}
        </span>
      </div>
    </footer>
  )
}
