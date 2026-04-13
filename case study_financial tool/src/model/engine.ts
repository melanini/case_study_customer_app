import { MODEL_CONSTANTS } from './defaults'
import { evaluateModelHealth } from './health'
import type { Assumptions, ModelOutput, MonthlyModelRow, UnitEconomics } from './types'

const MONTHS = 36

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const getModelYear = (month: number): 1 | 2 | 3 => {
  if (month <= 12) return 1
  if (month <= 24) return 2
  return 3
}

const getYearConversionRate = (month: number, assumptions: Assumptions): number => {
  const modelYear = getModelYear(month)
  if (modelYear === 1) return assumptions.year1ConversionRate
  if (modelYear === 2) return assumptions.year2ConversionRate
  return assumptions.year3ConversionRate
}

const getRampMultiplier = (month: number): number => {
  if (month <= 3) return 0.4
  if (month <= 6) return 0.7
  return 1
}

const getB2bMonthlyPerSubscriber = (month: number, assumptions: Assumptions): number => {
  if (month < 13) {
    return 0
  }

  return (
    (assumptions.b2bIntelligenceRevenuePerMemberYear * MODEL_CONSTANTS.exchangeOptInRate) /
    12
  )
}

const buildUnitEconomics = (assumptions: Assumptions): UnitEconomics => {
  const subscriptionFee = assumptions.monthlySubscriptionPrice
  const claimsAvoidance =
    MODEL_CONSTANTS.baseClaimsAvoidancePerSubscriberMonth * assumptions.claimsAvoidanceFactor
  const retentionUplift =
    MODEL_CONSTANTS.baseRetentionValuePerSubscriberMonth * assumptions.retentionValueFactor
  const crossSellUplift =
    MODEL_CONSTANTS.baseCrossSellUpliftPerSubscriberMonth * assumptions.crossSellUpliftFactor
  const b2bIntelligenceYear2Plus =
    (assumptions.b2bIntelligenceRevenuePerMemberYear * MODEL_CONSTANTS.exchangeOptInRate) / 12

  const interventions =
    (assumptions.avgInterventionCost * assumptions.interventionsPerSubscriberPerYear) / 12
  const wellbeingCredits =
    (MODEL_CONSTANTS.wellbeingCostPerSession *
      assumptions.wellbeingRedemptionRate *
      MODEL_CONSTANTS.wellbeingSessionsPerYear) /
    12
  const platformInfrastructure = assumptions.monthlyPlatformCostPerSubscriber
  const customerService = assumptions.monthlyServiceCostPerSubscriber
  const nudgeSystem = MODEL_CONSTANTS.nudgeSystemCostPerSubscriberMonth

  const totalValue =
    subscriptionFee +
    claimsAvoidance +
    retentionUplift +
    crossSellUplift +
    b2bIntelligenceYear2Plus
  const totalCosts =
    interventions + wellbeingCredits + platformInfrastructure + customerService + nudgeSystem
  const netMonthlyValue = totalValue - totalCosts
  const netYearlyValue = netMonthlyValue * 12

  const driverPairs = [
    ['Trades interventions', interventions],
    ['Wellbeing credits', wellbeingCredits],
    ['Platform & infrastructure', platformInfrastructure],
    ['Customer service', customerService],
    ['Nudge system', nudgeSystem],
  ] as const

  const topDriver = driverPairs.reduce((highest, current) =>
    current[1] > highest[1] ? current : highest,
  )

  return {
    subscriptionFee,
    claimsAvoidance,
    retentionUplift,
    crossSellUplift,
    b2bIntelligenceYear2Plus,
    totalValue,
    interventions,
    wellbeingCredits,
    platformInfrastructure,
    customerService,
    nudgeSystem,
    totalCosts,
    netMonthlyValue,
    netYearlyValue,
    negativeDriver:
      netMonthlyValue < 0 ? `${topDriver[0]} is the dominant cost driver.` : undefined,
  }
}

const computeSeriesAndTotals = (assumptions: Assumptions) => {
  const monthlySeries: MonthlyModelRow[] = []
  let subscribers = 0
  let cumulativeContribution = 0
  let cumulativeChurnedSubscribers = 0
  const unitEconomics = buildUnitEconomics(assumptions)

  let subscriptionRevenue = 0
  let claimsAvoidanceRevenue = 0
  let retentionRevenue = 0
  let crossSellRevenue = 0
  let b2bRevenue = 0
  let interventionsCosts = 0
  let wellbeingCosts = 0
  let platformCosts = 0
  let serviceCosts = 0
  let nudgeCosts = 0

  let paybackMonth: number | null = null
  const totalInvestment =
    assumptions.technologyInvestment +
    assumptions.reskillingInvestment +
    assumptions.partnerNetworkInvestment

  for (let month = 1; month <= MONTHS; month += 1) {
    const conversionRate = getYearConversionRate(month, assumptions)
    const ramp = getRampMultiplier(month)
    const newSubscribersRaw =
      assumptions.eligiblePolicyholderBase * (conversionRate / 12) * ramp
    const churnedSubscribers = subscribers * assumptions.monthlyChurnRate
    const nextSubscribers = clamp(
      subscribers + newSubscribersRaw - churnedSubscribers,
      0,
      assumptions.eligiblePolicyholderBase,
    )
    const netNewSubscribers = nextSubscribers - subscribers
    subscribers = nextSubscribers
    cumulativeChurnedSubscribers += churnedSubscribers

    const b2bMonthlyPerSubscriber = getB2bMonthlyPerSubscriber(month, assumptions)
    const monthlyRevenuePerSubscriber =
      assumptions.monthlySubscriptionPrice +
      MODEL_CONSTANTS.baseClaimsAvoidancePerSubscriberMonth * assumptions.claimsAvoidanceFactor +
      MODEL_CONSTANTS.baseRetentionValuePerSubscriberMonth * assumptions.retentionValueFactor +
      MODEL_CONSTANTS.baseCrossSellUpliftPerSubscriberMonth * assumptions.crossSellUpliftFactor +
      b2bMonthlyPerSubscriber
    const monthlyCostPerSubscriber =
      (assumptions.avgInterventionCost * assumptions.interventionsPerSubscriberPerYear) / 12 +
      (MODEL_CONSTANTS.wellbeingCostPerSession *
        assumptions.wellbeingRedemptionRate *
        MODEL_CONSTANTS.wellbeingSessionsPerYear) /
        12 +
      assumptions.monthlyPlatformCostPerSubscriber +
      assumptions.monthlyServiceCostPerSubscriber +
      MODEL_CONSTANTS.nudgeSystemCostPerSubscriberMonth

    const monthlyRevenue = subscribers * monthlyRevenuePerSubscriber
    const monthlyCosts = subscribers * monthlyCostPerSubscriber
    const monthlyContribution = monthlyRevenue - monthlyCosts
    cumulativeContribution += monthlyContribution

    subscriptionRevenue += subscribers * assumptions.monthlySubscriptionPrice
    claimsAvoidanceRevenue +=
      subscribers *
      MODEL_CONSTANTS.baseClaimsAvoidancePerSubscriberMonth *
      assumptions.claimsAvoidanceFactor
    retentionRevenue +=
      subscribers * MODEL_CONSTANTS.baseRetentionValuePerSubscriberMonth * assumptions.retentionValueFactor
    crossSellRevenue +=
      subscribers * MODEL_CONSTANTS.baseCrossSellUpliftPerSubscriberMonth * assumptions.crossSellUpliftFactor
    b2bRevenue += subscribers * b2bMonthlyPerSubscriber
    interventionsCosts +=
      subscribers * ((assumptions.avgInterventionCost * assumptions.interventionsPerSubscriberPerYear) / 12)
    wellbeingCosts +=
      subscribers *
      ((MODEL_CONSTANTS.wellbeingCostPerSession *
        assumptions.wellbeingRedemptionRate *
        MODEL_CONSTANTS.wellbeingSessionsPerYear) /
        12)
    platformCosts += subscribers * assumptions.monthlyPlatformCostPerSubscriber
    serviceCosts += subscribers * assumptions.monthlyServiceCostPerSubscriber
    nudgeCosts += subscribers * MODEL_CONSTANTS.nudgeSystemCostPerSubscriberMonth

    if (paybackMonth === null && cumulativeContribution > totalInvestment) {
      paybackMonth = month
    }

    monthlySeries.push({
      month,
      modelYear: getModelYear(month),
      activeSubscribers: subscribers,
      newSubscribers: Math.max(0, netNewSubscribers),
      churnedSubscribers,
      cumulativeChurnedSubscribers,
      monthlyRevenue,
      monthlyCosts,
      monthlyContribution,
      cumulativeContribution,
    })
  }

  const totalRevenue =
    subscriptionRevenue + claimsAvoidanceRevenue + retentionRevenue + crossSellRevenue + b2bRevenue
  const totalCosts = interventionsCosts + wellbeingCosts + platformCosts + serviceCosts + nudgeCosts
  const grossContribution = totalRevenue - totalCosts
  const netEbitda = grossContribution - totalInvestment

  return {
    monthlySeries,
    paybackMonth,
    totals: {
      revenue: {
        subscription: subscriptionRevenue,
        claimsAvoidance: claimsAvoidanceRevenue,
        retentionUplift: retentionRevenue,
        crossSellUplift: crossSellRevenue,
        b2bIntelligence: b2bRevenue,
        total: totalRevenue,
      },
      costs: {
        interventions: interventionsCosts,
        wellbeingCredits: wellbeingCosts,
        platformInfrastructure: platformCosts,
        customerService: serviceCosts,
        nudgeSystem: nudgeCosts,
        total: totalCosts,
      },
      investments: {
        technology: assumptions.technologyInvestment,
        reskilling: assumptions.reskillingInvestment,
        partnerNetwork: assumptions.partnerNetworkInvestment,
        total: totalInvestment,
      },
      grossContribution,
      netEbitda,
    },
    unitEconomics,
  }
}

const netEbitdaAtYear1Conversion = (
  assumptions: Assumptions,
  conversionRate: number,
): number => {
  const result = computeSeriesAndTotals({ ...assumptions, year1ConversionRate: conversionRate })
  return result.totals.netEbitda
}

const computeBreakEvenConversion = (assumptions: Assumptions): number | null => {
  const min = 0.01
  const max = 0.25
  const epsilon = 0.0005
  const lowerValue = netEbitdaAtYear1Conversion(assumptions, min)
  const upperValue = netEbitdaAtYear1Conversion(assumptions, max)

  if (lowerValue >= 0) {
    return 0.01
  }

  if (upperValue < 0) {
    return null
  }

  let low = min
  let high = max
  let iteration = 0

  while (iteration < 40) {
    const mid = (low + high) / 2
    const result = netEbitdaAtYear1Conversion(assumptions, mid)

    if (Math.abs(result) <= epsilon) {
      return mid
    }

    if (result > 0) {
      high = mid
    } else {
      low = mid
    }

    iteration += 1
  }

  return (low + high) / 2
}

const computeLtvUplift = (unitEconomics: UnitEconomics, monthlyChurnRate: number): number => {
  const safeMonthlyChurn = Math.max(monthlyChurnRate, 0.0001)
  const ltv = unitEconomics.netMonthlyValue * (1 / safeMonthlyChurn)
  const monthlyStandardChurn = MODEL_CONSTANTS.standardPolicyholderAnnualChurn / 12
  const standardLtv =
    MODEL_CONSTANTS.standardPolicyholderValue * (1 / Math.max(monthlyStandardChurn, 0.0001))
  return ltv / standardLtv
}

export const computeModel = (assumptions: Assumptions): ModelOutput => {
  const { monthlySeries, paybackMonth, totals, unitEconomics } = computeSeriesAndTotals(assumptions)
  const breakEvenConversionRate = computeBreakEvenConversion(assumptions)
  const ltvUpliftVsStandard = computeLtvUplift(unitEconomics, assumptions.monthlyChurnRate)

  return {
    monthlySeries,
    waterfall: totals,
    unitEconomics,
    metrics: {
      netEbitda3Year: totals.netEbitda,
      paybackMonths: paybackMonth,
      breakEvenConversionRate,
      ltvUpliftVsStandard,
    },
    health: evaluateModelHealth(assumptions, totals.netEbitda),
  }
}
