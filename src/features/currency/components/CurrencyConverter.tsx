'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useCurrencyConversion } from '../hooks/useCurrencyConversion';
import { CurrencySelector } from './CurrencySelector';
import { QuickAmountGrid } from './QuickAmountGrid';
import { Pinboard } from './Pinboard';
import { OfflineBadge } from './OfflineBadge';
import { Button } from '@/components/ui/Button';
import { cn, formatNumber } from '@/lib/utils';
import { ArrowLeftRight, TrendingUp, RotateCcw } from 'lucide-react';
import type { ExchangeRates } from '../types';
import { getCurrency } from '../lib/currency-meta';

// Locale mapping for major currencies (BCP 47 locale codes)
const CURRENCY_LOCALES: Record<string, string> = {
  USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB', JPY: 'ja-JP', CHF: 'de-CH',
  CAD: 'en-CA', AUD: 'en-AU', CNY: 'zh-CN', INR: 'en-IN', BRL: 'pt-BR',
  MXN: 'es-MX', KRW: 'ko-KR', SGD: 'en-SG', HKD: 'zh-HK', NZD: 'en-NZ',
  SEK: 'sv-SE', NOK: 'nb-NO', DKK: 'da-DK', PLN: 'pl-PL', CZK: 'cs-CZ',
  HUF: 'hu-HU', RON: 'ro-RO', BGN: 'bg-BG', HRK: 'hr-HR', RUB: 'ru-RU',
  TRY: 'tr-TR', ZAR: 'en-ZA', ILS: 'he-IL', AED: 'ar-AE', SAR: 'ar-SA',
  THB: 'th-TH', MYR: 'ms-MY', IDR: 'id-ID', PHP: 'en-PH', VND: 'vi-VN',
  TWD: 'zh-TW', CLP: 'es-CL', COP: 'es-CO', PEN: 'es-PE', ARS: 'es-AR',
};

function getLocaleForCurrency(code: string): string {
  return CURRENCY_LOCALES[code] || 'en-US';
}

function formatNumberLocale(value: number, currencyCode: string, decimals?: number): string {
  const locale = getLocaleForCurrency(currencyCode);
  const meta = getCurrency(currencyCode);
  const d = decimals ?? meta?.decimals ?? 2;
  
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
      useGrouping: true,
    }).format(value);
  } catch {
    // Fallback
    return formatNumber(value, d);
  }
}

function parseNumberLocale(value: string, currencyCode: string): number {
  const locale = getLocaleForCurrency(currencyCode);
  try {
    // Determine the decimal separator for this locale
    const decimalSep = locale === 'en-US' || locale === 'en-GB' || locale === 'en-CA' || locale === 'en-AU' || locale === 'en-NZ' || locale === 'en-IN' || locale === 'en-SG' || locale === 'en-ZA' || locale === 'en-PH' ? '.' : ',';
    
    // Normalize: remove group separators (spaces, thin spaces, commas for dot-decimal locales, dots for comma-decimal locales)
    // Then convert the locale's decimal separator to a dot for parseFloat
    let cleaned = value;
    
    if (decimalSep === '.') {
      // US-style: 1,234.56 → remove commas (group separators)
      cleaned = cleaned.replace(/[,\s\u00A0]/g, '');
    } else {
      // EU-style: 1.234,56 → remove dots (group separators), then replace comma with dot
      cleaned = cleaned.replace(/[.\s\u00A0]/g, '').replace(',', '.');
    }
    
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  } catch {
    const parsed = parseFloat(value.replace(/[^\d.-]/g, ''));
    return isNaN(parsed) ? 0 : parsed;
  }
}

function SplitFlapAmount({ 
  value, 
  currency, 
  decimals = 2,
  className 
}: { 
  value: number; 
  currency: string; 
  decimals?: number;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const [flippingDigits, setFlippingDigits] = useState<Set<number>>(new Set());
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (value !== prevValueRef.current && prevValueRef.current !== 0) {
      const formattedPrev = formatNumberLocale(prevValueRef.current, currency, decimals);
      const formattedNew = formatNumberLocale(value, currency, decimals);
      
      const changedIndices = new Set<number>();
      for (let i = 0; i < Math.max(formattedPrev.length, formattedNew.length); i++) {
        if (formattedPrev[i] !== formattedNew[i]) {
          changedIndices.add(i);
        }
      }
      
      if (changedIndices.size > 0) {
        setFlippingDigits(changedIndices);
        setDisplayValue(prevValueRef.current);
        setTimeout(() => {
          setDisplayValue(value);
          setTimeout(() => setFlippingDigits(new Set()), 300);
        }, 50);
      }
    }
    prevValueRef.current = value;
    setPrevValue(value);
  }, [value, currency, decimals]);

  const currencyMeta = getCurrency(currency);
  const formatted = formatNumberLocale(displayValue, currency, decimals);
  const chars = formatted.split('');

  return (
    <span className={cn('font-mono tabular-nums split-flap', className)} aria-live="polite">
      {currencyMeta?.symbol && (
        <span className="text-ink-muted mr-2" aria-hidden="true">{currencyMeta.symbol}</span>
      )}
      <span className="flex gap-0.5" role="img" aria-label={`${currency} ${formatted}`}>
        {chars.map((char, index) => (
          <span
            key={index}
            className={cn(
              'inline-block min-w-[0.6em] text-center transition-all duration-300 ease-out',
              flippingDigits.has(index) && 'animate-flip'
            )}
            style={{ 
              display: 'inline-block',
              minWidth: '0.6em',
              textAlign: 'center',
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export function CurrencyConverter({ initialRates }: CurrencyConverterProps) {
  const {
    fromAmount,
    setFromAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    conversion,
    isOnline,
    ratesSource,
    swap,
    effectiveRates,
  } = useCurrencyConversion(initialRates);

  const { toAmount, rate, invertedRate, source } = conversion;
  const fromCurrencyMeta = getCurrency(fromCurrency);
  const toCurrencyMeta = getCurrency(toCurrency);

  const isCached = source === 'cache' || ratesSource === 'cache';
  const isFallback = source === 'fallback' || ratesSource === 'fallback';

  // Local string state for free typing
  const [inputValue, setInputValue] = useState(() => formatNumberLocale(fromAmount, fromCurrency, fromCurrencyMeta?.decimals ?? 2));
  const [isFocused, setIsFocused] = useState(false);

  // Sync inputValue when fromAmount changes externally (e.g., quick grid click)
  useEffect(() => {
    if (!isFocused) {
      setInputValue(formatNumberLocale(fromAmount, fromCurrency, fromCurrencyMeta?.decimals ?? 2));
    }
  }, [fromAmount, fromCurrency, fromCurrencyMeta?.decimals, isFocused]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setInputValue(rawValue);
    
    // Parse and update the actual amount (debounced-ish via state)
    const parsed = parseNumberLocale(rawValue, fromCurrency);
    if (rawValue === '' || rawValue === '-' || rawValue.endsWith('.')) {
      // Allow intermediate states: empty, negative sign, trailing decimal
      setFromAmount(parsed);
    } else {
      setFromAmount(parsed);
    }
  }, [fromCurrency, setFromAmount]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    const parsed = parseNumberLocale(inputValue, fromCurrency);
    // Only reset to 0 if truly empty, otherwise keep the parsed value
    if (inputValue.trim() === '') {
      setFromAmount(0);
      setInputValue(formatNumberLocale(0, fromCurrency, fromCurrencyMeta?.decimals ?? 2));
    } else {
      setFromAmount(parsed);
      setInputValue(formatNumberLocale(parsed, fromCurrency, fromCurrencyMeta?.decimals ?? 2));
    }
  }, [inputValue, fromCurrency, fromCurrencyMeta?.decimals, setFromAmount]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    // Show raw number without grouping for easier editing
    setInputValue(String(fromAmount));
  }, [fromAmount]);

  return (
    <div id="converter" className="space-y-8 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-heading font-semibold text-ink tracking-tight">
          Convert Currency
        </h1>
        <p className="text-ink-subtle">
          Live mid-market rates • Updates hourly • Works offline
        </p>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <OfflineBadge isOnline={isOnline} isCached={isCached} />
          <div className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full',
            isCached ? 'bg-warning-bg text-warning border border-warning/30' : 
            isFallback ? 'bg-error-bg text-error border border-error/30' : 
            'bg-success-bg text-success border border-success/30'
          )}>
            {isCached && <TrendingUp className="h-3 w-3" aria-hidden="true" />}
            {isCached ? 'Cached rate' : isFallback ? 'Fallback rate' : 'Live rate'}
          </div>
        </div>
      </div>

      {/* Main Converter Card */}
      <div className="bg-card border border-border rounded-lg shadow p-6 sm:p-8 space-y-6">
        {/* Amount Input */}
        <div className="space-y-4">
          <label htmlFor="from-amount" className="sr-only">Amount to convert</label>
          <div className="relative">
            <span
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 select-none font-mono text-2xl sm:text-3xl text-ink-muted"
              aria-hidden="true"
            >
              {fromCurrencyMeta?.symbol ?? fromCurrency}
            </span>
            <input
              id="from-amount"
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleBlur}
              onFocus={handleFocus}
              inputMode="decimal"
              placeholder="0"
              className={cn(
                'w-full bg-bg border border-border rounded-lg px-4 py-5 text-3xl sm:text-4xl font-mono tabular-nums text-ink',
                'placeholder:text-ink-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                'pl-16 pr-4',
                isFocused && 'border-accent'
              )}
              aria-label={`Amount in ${fromCurrencyMeta?.name}`}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>

        {/* From Currency Selector */}
        <div className="space-y-2">
          <label htmlFor="from-currency" className="text-sm font-medium text-ink-subtle uppercase tracking-wider">From</label>
          <CurrencySelector
            value={fromCurrency}
            onChange={setFromCurrency}
            aria-label="Source currency"
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={swap}
            aria-label="Swap currencies"
            className="relative p-2 rounded-full hover:bg-border active:bg-border/80 transition-all duration-300 group"
          >
            <ArrowLeftRight className="h-5 w-5 text-ink-muted transition-transform duration-300 group-hover:rotate-180" />
            <span className="sr-only">Swap currencies</span>
            <RotateCcw className="absolute inset-0 h-5 w-5 text-accent/50 opacity-0 group-hover:opacity-100 transition-opacity animate-spin" aria-hidden="true" />
          </Button>
        </div>

        {/* To Currency Selector */}
        <div className="space-y-2">
          <label htmlFor="to-currency" className="text-sm font-medium text-ink-subtle uppercase tracking-wider">To</label>
          <CurrencySelector
            value={toCurrency}
            onChange={setToCurrency}
            aria-label="Target currency"
          />
        </div>

        {/* Result Display */}
        <div className="space-y-4 pt-4 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-sm text-ink-subtle mb-2">
                <span>{toCurrencyMeta?.name}</span>
                <span className="w-px h-4 bg-border" aria-hidden="true" />
                <span className="font-mono text-ink-muted">{toCurrencyMeta?.code}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <SplitFlapAmount 
                  value={toAmount} 
                  currency={toCurrency} 
                  decimals={toCurrencyMeta?.decimals ?? 2}
                  className="text-4xl sm:text-5xl font-semibold text-ink"
                />
              </div>
            </div>
            <div className="text-right flex-shrink-0 sm:w-64">
              <div className="text-xs text-ink-subtle uppercase tracking-wider mb-1">Rate</div>
              <div className="font-mono tabular-nums text-sm font-medium text-ink">
                1 {fromCurrency} = {formatNumberLocale(rate, toCurrency, 6)} {toCurrency}
              </div>
              <div className="text-xs text-ink-muted mt-2">
                1 {toCurrency} = {formatNumberLocale(invertedRate, fromCurrency, 6)} {fromCurrency}
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ink-subtle">
            <span className="font-mono tabular-nums">
              {source === 'api' ? 'Live' : source === 'cache' ? 'Cached' : 'Fallback'} • {new Date(initialRates.fetchedAt).toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full" 
                style={{ 
                  backgroundColor: 
                    source === 'api' ? 'var(--success)' : 
                    source === 'cache' ? 'var(--warning)' : 'var(--error)'
                }} 
                aria-hidden="true" 
              />
              {source === 'api' ? 'Mid-market rate' : source === 'cache' ? 'Cached offline' : 'Static fallback'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Amount Grid */}
      <QuickAmountGrid
        fromCurrency={fromCurrency}
        toCurrency={toCurrency}
        rate={rate}
        invertedRate={invertedRate}
        fromDecimals={fromCurrencyMeta?.decimals ?? 2}
        toDecimals={toCurrencyMeta?.decimals ?? 2}
      />

      {/* Pinboard */}
      <Pinboard
        baseCurrency={fromCurrency}
        targetCurrency={toCurrency}
        rate={rate}
        baseDecimals={fromCurrencyMeta?.decimals ?? 2}
        targetDecimals={toCurrencyMeta?.decimals ?? 2}
        rates={effectiveRates}
      />
    </div>
  );
}

interface CurrencyConverterProps {
  initialRates: ExchangeRates;
}