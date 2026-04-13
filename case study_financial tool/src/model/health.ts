import { BASE_CASE_ASSUMPTIONS } from './defaults'
import type { Assumptions, ModelHealth } from './types'

const isBaseCase = (assumptions: Assumptions): boolean =>
  Object.entries(BASE_CASE_ASSUMPTIONS).every(([key, value]) => {
    const assumptionValue = assumptions[key as keyof Assumptions]
    return assumptionValue === value
  })

export const evaluateModelHealth = (
  assumptions: Assumptions,
  netEbitda: number,
): ModelHealth => {
  if (assumptions.monthlyChurnRate > 0.035) {
    return {
      state: 'marginal',
      title: 'MARGINAL',
      message:
        'Churn above 3.5% collapses retention value — the single assumption that most threatens the model.',
    }
  }

  if (assumptions.claimsAvoidanceFactor < 0.4) {
    return {
      state: 'marginal',
      title: 'MARGINAL',
      message:
        'At this level, subscription alone cannot cover operating costs.',
    }
  }

  if (netEbitda < 0) {
    return {
      state: 'marginal',
      title: 'MARGINAL',
      message:
        'Current assumptions make the model marginal. Adjust conversion or cost levers to restore positive returns.',
    }
  }

  if (assumptions.year3ConversionRate < 0.05) {
    return {
      state: 'sensitive',
      title: 'SENSITIVE',
      message:
        'Below industry benchmark for comparable services. Recommend pilot validation before committing.',
    }
  }

  const totalInvestment =
    assumptions.technologyInvestment +
    assumptions.reskillingInvestment +
    assumptions.partnerNetworkInvestment
  if (totalInvestment > 10_000_000) {
    return {
      state: 'sensitive',
      title: 'SENSITIVE',
      message:
        'Payback extends beyond 36 months at this investment level.',
    }
  }

  if (
    assumptions.b2bIntelligenceRevenuePerMemberYear === 0 &&
    assumptions.year1ConversionRate < 0.1
  ) {
    return {
      state: 'sensitive',
      title: 'SENSITIVE',
      message:
        'Conservative scenario — model still holds but with reduced headroom.',
    }
  }

  if (isBaseCase(assumptions)) {
    return {
      state: 'robust',
      title: 'ROBUST',
      message:
        'Model generates positive returns across all three years. Assumptions are within validated industry ranges.',
    }
  }

  return {
    state: 'robust',
    title: 'ROBUST',
    message:
      'Model remains viable under current assumptions with a positive 3-year contribution.',
  }
}
