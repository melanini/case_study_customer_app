import type { Assumptions } from './types'

/** Annual B2B revenue per opt-in member such that monthly line = CHF 3.50 at 45% opt-in. */
const B2B_REVENUE_PER_MEMBER_YEAR_CHF = (3.5 * 12) / 0.45

export const BASE_CASE_ASSUMPTIONS: Assumptions = {
  eligiblePolicyholderBase: 100_000,
  year1ConversionRate: 0.08,
  year2ConversionRate: 0.15,
  year3ConversionRate: 0.22,
  monthlyChurnRate: 0.012,
  monthlySubscriptionPrice: 35,
  claimsAvoidanceFactor: 1,
  retentionValueFactor: 1,
  crossSellUpliftFactor: 1,
  b2bIntelligenceRevenuePerMemberYear: B2B_REVENUE_PER_MEMBER_YEAR_CHF,
  avgInterventionCost: 240,
  interventionsPerSubscriberPerYear: 1.1,
  wellbeingRedemptionRate: 0.22,
  monthlyPlatformCostPerSubscriber: 4,
  monthlyServiceCostPerSubscriber: 5,
  technologyInvestment: 4_800_000,
  reskillingInvestment: 2_200_000,
  partnerNetworkInvestment: 1_000_000,
}

export const CONSERVATIVE_CASE_ASSUMPTIONS: Assumptions = {
  ...BASE_CASE_ASSUMPTIONS,
  year1ConversionRate: 0.05,
  year3ConversionRate: 0.14,
  monthlyChurnRate: 0.025,
  claimsAvoidanceFactor: 0.5,
  b2bIntelligenceRevenuePerMemberYear: 0,
  avgInterventionCost: 300,
  interventionsPerSubscriberPerYear: 1.1,
}

export const UPSIDE_CASE_ASSUMPTIONS: Assumptions = {
  ...BASE_CASE_ASSUMPTIONS,
  year1ConversionRate: 0.12,
  year3ConversionRate: 0.3,
  monthlyChurnRate: 0.008,
  claimsAvoidanceFactor: 1.3,
  b2bIntelligenceRevenuePerMemberYear: 120,
}

export const MODEL_CONSTANTS = {
  baseClaimsAvoidancePerSubscriberMonth: 47.17,
  baseRetentionValuePerSubscriberMonth: 9.33,
  baseCrossSellUpliftPerSubscriberMonth: 3.4,
  exchangeOptInRate: 0.45,
  nudgeSystemCostPerSubscriberMonth: 2.5,
  wellbeingCostPerSession: 110,
  wellbeingSessionsPerYear: 3,
  standardPolicyholderValue: 1400,
  standardPolicyholderAnnualChurn: 0.14,
} as const
