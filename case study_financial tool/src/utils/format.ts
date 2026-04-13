const swissNumberFormat = { locale: 'de-CH', currency: 'CHF' as const }

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat(swissNumberFormat.locale, {
    style: 'currency',
    currency: swissNumberFormat.currency,
    maximumFractionDigits: 2,
  }).format(value)

export const formatCompactCurrency = (value: number): string =>
  new Intl.NumberFormat(swissNumberFormat.locale, {
    style: 'currency',
    currency: swissNumberFormat.currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)

export const formatPercent = (value: number, digits = 1): string =>
  `${(value * 100).toFixed(digits)}%`

export const formatNumber = (value: number): string =>
  new Intl.NumberFormat(swissNumberFormat.locale, {
    maximumFractionDigits: 0,
  }).format(value)
