import type { ExchangeRates } from '@/features/currency/types';
import { getFallbackRates } from '@/features/currency/lib/rates-fallback';

const FRANKFURTER_URL = 'https://api.frankfurter.dev/v2/rates';
const REVALIDATE_SECONDS = 3600; // 1 hour

export async function fetchRates(base = 'EUR'): Promise<ExchangeRates> {
  try {
    const response = await fetch(`${FRANKFURTER_URL}?base=${base}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Travelo/1.0 (+https://travelo.app)',
      },
    });

    if (!response.ok) {
      throw new Error(`Frankfurter API error: ${response.status}`);
    }

    const data = await response.json();

    // Frankfurter returns: { base, date, rates: { ... } }
    if (!data.rates || typeof data.rates !== 'object') {
      throw new Error('Invalid response format from Frankfurter');
    }

    return {
      base: data.base,
      date: data.date,
      rates: data.rates,
      source: 'api',
      fetchedAt: Date.now(),
    };
  } catch (error) {
    console.warn('[Travelo] Rate fetch failed, using fallback:', error);
    return getFallbackRates();
  }
}