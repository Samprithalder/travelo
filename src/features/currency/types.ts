export interface Currency {
  code: string;
  name: string;
  flag: string;        // Emoji flag or CDN URL
  symbol: string;
  decimals: number;    // 0, 2, or 3
}

export interface ExchangeRates {
  base: string;
  date: string;
  rates: Record<string, number>;
  source: 'api' | 'fallback' | 'cache';
  fetchedAt: number;
}

export interface ConversionResult {
  fromAmount: number;
  fromCurrency: string;
  toAmount: number;
  toCurrency: string;
  rate: number;
  invertedRate: number;
  source: 'api' | 'fallback' | 'cache';
}