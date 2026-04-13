import { describe, expect, test } from 'vitest'

import {
  BASE_CASE_ASSUMPTIONS,
  CONSERVATIVE_CASE_ASSUMPTIONS,
  UPSIDE_CASE_ASSUMPTIONS,
} from '../defaults'
import { computeModel } from '../engine'

describe('computeModel', () => {
  test('returns a 36 month series and positive base case output', () => {
    const model = computeModel(BASE_CASE_ASSUMPTIONS)

    expect(model.monthlySeries).toHaveLength(36)
    expect(model.metrics.netEbitda3Year).toBeGreaterThan(0)
    expect(model.metrics.paybackMonths).not.toBeNull()
    expect(model.metrics.breakEvenConversionRate).not.toBeNull()
    expect(model.health.state).toBe('robust')
  })

  test('conservative scenario remains stable and finite', () => {
    const model = computeModel(CONSERVATIVE_CASE_ASSUMPTIONS)

    expect(Number.isFinite(model.metrics.netEbitda3Year)).toBe(true)
    expect(model.metrics.netEbitda3Year).toBeLessThan(
      computeModel(BASE_CASE_ASSUMPTIONS).metrics.netEbitda3Year,
    )
  })

  test('upside scenario outperforms base case', () => {
    const baseModel = computeModel(BASE_CASE_ASSUMPTIONS)
    const upsideModel = computeModel(UPSIDE_CASE_ASSUMPTIONS)

    expect(upsideModel.metrics.netEbitda3Year).toBeGreaterThan(
      baseModel.metrics.netEbitda3Year,
    )
    expect(upsideModel.metrics.paybackMonths).toBeLessThan(
      baseModel.metrics.paybackMonths ?? Number.POSITIVE_INFINITY,
    )
  })

  test('flags marginal state for high churn', () => {
    const model = computeModel({
      ...BASE_CASE_ASSUMPTIONS,
      monthlyChurnRate: 0.04,
    })

    expect(model.health.state).toBe('marginal')
  })
})
