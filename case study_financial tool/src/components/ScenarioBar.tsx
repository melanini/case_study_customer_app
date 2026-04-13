import type { ScenarioSlot } from '../state/store'

type Props = {
  activeScenario: ScenarioSlot
  onLoadScenario: (slot: ScenarioSlot) => void
  onSaveScenario: (slot: 'conservative' | 'upside') => void
}

export function ScenarioBar({ activeScenario, onLoadScenario, onSaveScenario }: Props) {
  return (
    <div className="scenario-bar">
      <div className="scenario-tabs">
        {(['base', 'conservative', 'upside'] as const).map((slot) => (
          <button
            key={slot}
            type="button"
            className={activeScenario === slot ? 'is-active' : ''}
            onClick={() => onLoadScenario(slot)}
          >
            {slot === 'base' ? 'Base Case' : slot === 'conservative' ? 'Conservative' : 'Upside'}
            {slot === 'base' ? ' (locked)' : ''}
          </button>
        ))}
      </div>
      <div className="scenario-actions">
        <button type="button" onClick={() => onSaveScenario('conservative')}>
          Save to Conservative
        </button>
        <button type="button" onClick={() => onSaveScenario('upside')}>
          Save to Upside
        </button>
      </div>
    </div>
  )
}
