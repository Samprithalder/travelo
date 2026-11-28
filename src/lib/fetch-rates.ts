import type { ExchangeRates } from '@/features/currency/types';
import { getFallbackRates } from '@/features/currency/lib/rates-fallback';

const FRANKFURTER_URL = 'https://api.frankfurter.dev/v2/rates';
const REVALIDATE_SECONDS = 3600; // 1 hour

interface FrankfurterV2Rate {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

/**
 * Frankfurter v2 returns a flat array of quote rows, e.g.
 *   [{ date, base, quote: 'USD', rate: 1.16 }, ...]
 * Older deployments returned `{ base, date, rates: { USD: 1.16 } }`.
 * Normalise both shapes into our `ExchangeRates` object.
 */
function normalise(data: unknown, fallbackBase: string): ExchangeRates | null {
  if (Array.isArray(data)) {
    const rows = data as FrankfurterV2Rate[];
    const latestByQuote = new Map<string, FrankfurterV2Rate>();

    for (const row of rows) {
      if (!row || typeof row.quote !== 'string' || typeof row.rate !== 'number') continue;
      const existing = latestByQuote.get(row.quote);
      if (!existing || row.date >= existing.date) {
        latestByQuote.set(row.quote, row);
      }
    }

    if (latestByQuote.size === 0) return null;

    const rates: Record<string, number> = {};
    let latestDate = '';
    for (const [quote, row] of latestByQuote) {
      rates[quote] = row.rate;
      if (row.date > latestDate) latestDate = row.date;
    }

    return {
      base: rows[0]?.base ?? fallbackBase,
      date: latestDate,
      rates,
      source: 'api',
      fetchedAt: Date.now(),
    };
  }

  if (data && typeof data === 'object') {
    const obj = data as {
      base?: string;
      date?: string;
      rates?: Record<string, number>;
    };
    if (obj.rates && typeof obj.rates === 'object') {
      return {
        base: obj.base ?? fallbackBase,
        date: obj.date ?? new Date().toISOString().slice(0, 10),
        rates: obj.rates,
        source: 'api',
        fetchedAt: Date.now(),
      };
    }
  }

  return null;
}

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
    const normalised = normalise(data, base);

    if (!normalised) {
      throw new Error('Invalid response format from Frankfurter');
    }

    return normalised;
  } catch (error) {
    console.warn('[Travelo] Rate fetch failed, using fallback:', error);
    return getFallbackRates();
  }
}
