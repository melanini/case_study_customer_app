export type Assumptions = {
  eligiblePolicyholderBase: number
  year1ConversionRate: number
  year2ConversionRate: number
  year3ConversionRate: number
  monthlyChurnRate: number
  monthlySubscriptionPrice: number
  claimsAvoidanceFactor: number
  retentionValueFactor: number
  crossSellUpliftFactor: number
  b2bIntelligenceRevenuePerMemberYear: number
  avgInterventionCost: number
  interventionsPerSubscriberPerYear: number
  wellbeingRedemptionRate: number
  monthlyPlatformCostPerSubscriber: number
  monthlyServiceCostPerSubscriber: number
  technologyInvestment: number
  reskillingInvestment: number
  partnerNetworkInvestment: number
}

export type HealthState = 'robust' | 'sensitive' | 'marginal'

export type MonthlyModelRow = {
  month: number
  modelYear: 1 | 2 | 3
  activeSubscribers: number
  newSubscribers: number
  churnedSubscribers: number
  cumulativeChurnedSubscribers: number
  monthlyRevenue: number
  monthlyCosts: number
  monthlyContribution: number
  cumulativeContribution: number
}

export type WaterfallTotals = {
  revenue: {
    subscription: number
    claimsAvoidance: number
    retentionUplift: number
    crossSellUplift: number
    b2bIntelligence: number
    total: number
  }
  costs: {
    interventions: number
    wellbeingCredits: number
    platformInfrastructure: number
    customerService: number
    nudgeSystem: number
    total: number
  }
  investments: {
    technology: number
    reskilling: number
    partnerNetwork: number
    total: number
  }
  grossContribution: number
  netEbitda: number
}

export type UnitEconomics = {
  subscriptionFee: number
  claimsAvoidance: number
  retentionUplift: number
  crossSellUplift: number
  b2bIntelligenceYear2Plus: number
  totalValue: number
  interventions: number
  wellbeingCredits: number
  platformInfrastructure: number
  customerService: number
  nudgeSystem: number
  totalCosts: number
  netMonthlyValue: number
  netYearlyValue: number
  negativeDriver?: string
}

export type MetricsStrip = {
  netEbitda3Year: number
  paybackMonths: number | null
  breakEvenConversionRate: number | null
  ltvUpliftVsStandard: number
}

export type ModelHealth = {
  state: HealthState
  title: string
  message: string
}

export type ModelOutput = {
  monthlySeries: MonthlyModelRow[]
  waterfall: WaterfallTotals
  unitEconomics: UnitEconomics
  metrics: MetricsStrip
  health: ModelHealth
}
