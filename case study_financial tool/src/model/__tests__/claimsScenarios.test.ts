import { describe, expect, test } from 'vitest'

import { MODEL_CONSTANTS } from '../defaults'
import { totalAnnualClaimsExpectedValueChf } from '../claimsScenarios'

describe('claimsScenarios', () => {
  test('annual expected values sum to the engine base claims avoidance (×12)', () => {
    const totalAnnual = totalAnnualClaimsExpectedValueChf()
    expect(totalAnnual).toBe(566)
    expect(MODEL_CONSTANTS.baseClaimsAvoidancePerSubscriberMonth * 12).toBeCloseTo(totalAnnual, 1)
  })
})
