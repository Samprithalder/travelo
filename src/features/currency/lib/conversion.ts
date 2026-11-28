import type { ConversionResult, ExchangeRates } from '../types';
import { getCurrency } from './currency-meta';

export type { ConversionResult, ExchangeRates };

/**
 * Convert amount from one currency to another using exchange rates.
 * Uses base currency (usually EUR) as pivot for cross-rate calculation.
 */
export function convert(
  amount: number,
  fromCode: string,
  toCode: string,
  rates: ExchangeRates
): ConversionResult {
  const fromRate = rates.rates[fromCode];
  const toRate = rates.rates[toCode];
  
  if (!fromRate || !toRate) {
    throw new Error(`Missing rate for ${fromCode} or ${toCode}`);
  }

  // Convert from -> base -> to
  const baseAmount = amount / fromRate;
  const toAmount = baseAmount * toRate;
  const rate = toRate / fromRate;
  const invertedRate = fromRate / toRate;

  const fromCurrency = getCurrency(fromCode);
  const toCurrency = getCurrency(toCode);
  const decimals = toCurrency?.decimals ?? 2;

  return {
    fromAmount: amount,
    fromCurrency: fromCode,
    toAmount: Number(toAmount.toFixed(decimals)),
    toCurrency: toCode,
    rate: Number(rate.toFixed(6)),
    invertedRate: Number(invertedRate.toFixed(6)),
    source: rates.source,
  };
}

/**
 * Invert a rate (1/rate)
 */
export function invertRate(rate: number): number {
  return rate === 0 ? 0 : 1 / rate;
}

/**
 * Get rate between two currencies from rates object
 */
export function getRate(fromCode: string, toCode: string, rates: ExchangeRates): number {
  const fromRate = rates.rates[fromCode];
  const toRate = rates.rates[toCode];
  
  if (!fromRate || !toRate) return 0;
  return toRate / fromRate;
}

/**
 * Format amount for display with currency's decimal places
 */
export function formatAmount(amount: number, currencyCode: string): string {
  const currency = getCurrency(currencyCode);
  const decimals = currency?.decimals ?? 2;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}