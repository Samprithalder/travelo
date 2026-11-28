'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { convert, type ConversionResult, type ExchangeRates } from '../lib/conversion';
import { useLocalStorage } from './useLocalStorage';

const RATES_STORAGE_KEY = 'travelo:rates';
const PAIR_STORAGE_KEY = 'travelo:pair';
const RATES_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface CachedRates {
  rates: ExchangeRates;
  timestamp: number;
}

interface CurrencyPair {
  from: string;
  to: string;
}

export function useCurrencyConversion(initialRates: ExchangeRates) {
  // Load cached rates or use initial
  const [cachedRates, setCachedRates] = useLocalStorage<CachedRates | null>(RATES_STORAGE_KEY, null);
  const [pair, setPair] = useLocalStorage<CurrencyPair>(PAIR_STORAGE_KEY, { from: 'EUR', to: 'USD' });
  const [fromAmount, setFromAmount] = useState(1);
  const [isOnline, setIsOnline] = useState(true);
  const [lastFetchSource, setLastFetchSource] = useState<'api' | 'fallback' | 'cache'>(initialRates.source);

  // Determine effective rates: cached (if fresh) > initial
  const effectiveRates = useMemo((): ExchangeRates => {
    if (cachedRates && Date.now() - cachedRates.timestamp < RATES_TTL_MS) {
      return { ...cachedRates.rates, source: 'cache' };
    }
    return initialRates;
  }, [cachedRates, initialRates]);

  // Conversion result
  const conversion = useMemo((): ConversionResult => {
    return convert(fromAmount, pair.from, pair.to, effectiveRates);
  }, [fromAmount, pair.from, pair.to, effectiveRates]);

  // Online/offline detection
  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, []);

  // Persist rates when they come from API
  useEffect(() => {
    if (initialRates.source === 'api') {
      setCachedRates({ rates: initialRates, timestamp: Date.now() });
      setLastFetchSource('api');
    }
  }, [initialRates, setCachedRates]);

  const handleFromAmountChange = useCallback((amount: number) => {
    setFromAmount(Math.max(0, amount));
  }, []);

  const handleFromCurrencyChange = useCallback((code: string) => {
    setPair(prev => ({ ...prev, from: code }));
  }, [setPair]);

  const handleToCurrencyChange = useCallback((code: string) => {
    setPair(prev => ({ ...prev, to: code }));
  }, [setPair]);

  const handleSwap = useCallback(() => {
    setPair(prev => ({ from: prev.to, to: prev.from }));
  }, [setPair]);

  return {
    // State
    fromAmount,
    setFromAmount: handleFromAmountChange,
    fromCurrency: pair.from,
    setFromCurrency: handleFromCurrencyChange,
    toCurrency: pair.to,
    setToCurrency: handleToCurrencyChange,
    conversion,
    isOnline,
    ratesSource: effectiveRates.source,
    effectiveRates,
    // Actions
    swap: handleSwap,
  };
}