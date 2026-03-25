/**
 * Currency formatting utilities.
 * All money values in the app must go through one of these functions.
 * To switch currencies in the future, change only this file.
 */

const IQD_FORMATTER = new Intl.NumberFormat('en-IQ', {
  style:                 'currency',
  currency:              'IQD',
  maximumFractionDigits: 0,
})

/**
 * Format a number as Iraqi Dinar.
 * @example formatIQD(15000) → "IQD 15,000"
 */
export function formatIQD(amount: number): string {
  return IQD_FORMATTER.format(Math.round(amount))
}

/**
 * Compact formatter — used in tight spaces (charts, badges).
 * @example fmtCompact(1500000) → "IQD 1.5M"
 */
export function formatIQDCompact(amount: number): string {
  return new Intl.NumberFormat('en-IQ', {
    style:                 'currency',
    currency:              'IQD',
    notation:              'compact',
    maximumFractionDigits: 1,
  }).format(Math.round(amount))
}
