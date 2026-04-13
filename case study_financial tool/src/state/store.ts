import { create } from 'zustand'

import {
  BASE_CASE_ASSUMPTIONS,
  CONSERVATIVE_CASE_ASSUMPTIONS,
  UPSIDE_CASE_ASSUMPTIONS,
} from '../model/defaults'
import type { Assumptions } from '../model/types'

export type ScenarioSlot = 'base' | 'conservative' | 'upside'

type Annotation = {
  id: string
  target: string
  text: string
}

type ModelStore = {
  assumptions: Assumptions
  activeScenario: ScenarioSlot
  scenarioSlots: Record<'conservative' | 'upside', Assumptions>
  annotations: Annotation[]
  setAssumption: <K extends keyof Assumptions>(key: K, value: Assumptions[K]) => void
  resetToBaseCase: () => void
  loadScenario: (slot: ScenarioSlot) => void
  saveCurrentToScenario: (slot: 'conservative' | 'upside') => void
  addAnnotation: (target: string, text: string) => void
  removeAnnotation: (id: string) => void
}

export const useModelStore = create<ModelStore>((set) => ({
  assumptions: { ...BASE_CASE_ASSUMPTIONS },
  activeScenario: 'base',
  scenarioSlots: {
    conservative: { ...CONSERVATIVE_CASE_ASSUMPTIONS },
    upside: { ...UPSIDE_CASE_ASSUMPTIONS },
  },
  annotations: [],
  setAssumption: (key, value) =>
    set((state) => ({
      assumptions: {
        ...state.assumptions,
        [key]: value,
      },
      activeScenario: 'base',
    })),
  resetToBaseCase: () =>
    set(() => ({
      assumptions: { ...BASE_CASE_ASSUMPTIONS },
      activeScenario: 'base',
    })),
  loadScenario: (slot) =>
    set((state) => {
      if (slot === 'base') {
        return {
          assumptions: { ...BASE_CASE_ASSUMPTIONS },
          activeScenario: 'base' as ScenarioSlot,
        }
      }

      return {
        assumptions: { ...state.scenarioSlots[slot] },
        activeScenario: slot,
      }
    }),
  saveCurrentToScenario: (slot) =>
    set((state) => ({
      scenarioSlots: {
        ...state.scenarioSlots,
        [slot]: { ...state.assumptions },
      },
      activeScenario: slot,
    })),
  addAnnotation: (target, text) =>
    set((state) => {
      if (state.annotations.length >= 3) {
        return state
      }

      return {
        annotations: [
          ...state.annotations,
          {
            id: crypto.randomUUID(),
            target,
            text,
          },
        ],
      }
    }),
  removeAnnotation: (id) =>
    set((state) => ({
      annotations: state.annotations.filter((annotation) => annotation.id !== id),
    })),
}))
