import { useMemo } from 'react'

import { HealthBar } from './components/HealthBar'
import { ResultsPanel } from './components/ResultsPanel'
import { ScenarioBar } from './components/ScenarioBar'
import { computeModel } from './model/engine'
import { useModelStore } from './state/store'

function App() {
  const {
    assumptions,
    activeScenario,
    scenarioSlots,
    annotations,
    resetToBaseCase,
    loadScenario,
    saveCurrentToScenario,
    addAnnotation,
    removeAnnotation,
  } = useModelStore()

  const model = useMemo(() => computeModel(assumptions), [assumptions])

  const handleAnnotationRequest = (target: string) => {
    if (annotations.length >= 3) {
      window.alert('Maximum of three annotations reached. Remove one to add another.')
      return
    }

    const note = window.prompt(`Add annotation for ${target}:`)
    if (note && note.trim()) {
      addAnnotation(target, note.trim())
    }
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <h1>UNITY &quot;HANDLED IT&quot; · BUSINESS CASE MODELLER</h1>
        <button type="button" className="reset-button" onClick={resetToBaseCase}>
          Reset to base case
        </button>
      </header>

      <ScenarioBar
        activeScenario={activeScenario}
        onLoadScenario={loadScenario}
        onSaveScenario={saveCurrentToScenario}
      />

      <main className="content-grid">
        <section className="right-panel">
          <h2>Results</h2>
          <ResultsPanel
            model={model}
            scenarioSlots={scenarioSlots}
            activeScenario={activeScenario}
            onRequestAnnotation={handleAnnotationRequest}
          />
        </section>
      </main>

      <div className="app-footer-stack">
        {annotations.length > 0 ? (
          <section className="annotations-strip">
            {annotations.map((annotation) => (
              <div key={annotation.id} className="annotation-pill">
                <strong>{annotation.target}</strong>
                <span>{annotation.text}</span>
                <button type="button" onClick={() => removeAnnotation(annotation.id)}>
                  Remove
                </button>
              </div>
            ))}
          </section>
        ) : null}
        <HealthBar
          health={model.health}
          paybackMonths={model.metrics.paybackMonths}
          breakEvenConversion={model.metrics.breakEvenConversionRate}
        />
      </div>
    </div>
  )
}

export default App
