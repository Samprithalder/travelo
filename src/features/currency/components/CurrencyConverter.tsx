'use client';

import { useCurrencyConversion } from '../hooks/useCurrencyConversion';
import { CurrencySelector } from './CurrencySelector';
import { QuickAmountGrid } from './QuickAmountGrid';
import { Pinboard } from './Pinboard';
import { OfflineBadge } from './OfflineBadge';
import { Button } from '@/components/ui/Button';
import { cn, formatNumber } from '@/lib/utils';
import { ArrowLeftRight, TrendingUp } from 'lucide-react';
import type { ExchangeRates } from '../types';
import { getCurrency } from '../lib/currency-meta';

interface CurrencyConverterProps {
  initialRates: ExchangeRates;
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-ink tracking-tight">
          Currency Converter
        </h1>
        <p className="text-ink-muted">
          Live mid-market rates • Updates hourly • Works offline
        </p>
        <div className="flex items-center justify-center gap-2">
          <OfflineBadge isOnline={isOnline} isCached={isCached} />
          <div className={cn('flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full', isCached ? 'bg-amber-100 text-amber-800' : isFallback ? 'bg-orange-100 text-orange-800' : 'bg-emerald-100 text-emerald-800')}>
            {isCached && <TrendingUp className="h-3 w-3" aria-hidden="true" />}
            {isCached ? 'Cached rate' : isFallback ? 'Fallback rate' : 'Live rate'}
          </div>
        </div>
      </div>

      {/* Main Converter Card */}
      <div className="bg-card border border-border rounded-xl shadow p-6 space-y-6">
        {/* Amount Input */}
        <div className="space-y-4">
          <label htmlFor="from-amount" className="sr-only">Amount to convert</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted font-mono tabular-nums">
              {fromCurrencyMeta?.symbol}
            </span>
            <input
              id="from-amount"
              type="number"
              value={fromAmount}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFromAmount(e.target.value === '' ? 0 : Number(e.target.value))}
              onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (e.target.value === '') setFromAmount(0); }}
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0.00"
              className={cn(
                'w-full bg-bg border border-border rounded-lg px-4 py-4 text-3xl sm:text-4xl font-mono tabular-nums text-ink',
                'placeholder:text-ink-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                'pl-10 pr-4'
              )}
              aria-label={`Amount in ${fromCurrencyMeta?.name}`}
              autoComplete="off"
            />
          </div>
        </div>

        {/* From Currency Selector */}
        <div className="space-y-2">
          <label htmlFor="from-currency" className="text-sm font-medium text-ink-muted">From</label>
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
            className="relative p-2 rounded-full hover:bg-border active:bg-border/80 transition-all duration-300"
          >
            <ArrowLeftRight className="h-5 w-5 text-ink-muted transition-transform duration-300" />
            <span className="sr-only">Swap currencies</span>
          </Button>
        </div>

        {/* To Currency Selector */}
        <div className="space-y-2">
          <label htmlFor="to-currency" className="text-sm font-medium text-ink-muted">To</label>
          <CurrencySelector
            value={toCurrency}
            onChange={setToCurrency}
            aria-label="Target currency"
          />
        </div>

        {/* Result Display */}
        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex items-baseline justify-between gap-4">
            <div className="flex-1 min-w-0">
              <span className="text-sm text-ink-muted">{toCurrencyMeta?.name}</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-mono tabular-nums font-semibold text-ink">
                  {formatNumber(toAmount, toCurrencyMeta?.decimals ?? 2)}
                </span>
                <span className="text-ink-muted font-mono tabular-nums">{toCurrencyMeta?.symbol}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xs text-ink-muted">Rate</div>
              <div className="font-mono tabular-nums text-sm font-medium text-ink">
                1 {fromCurrency} = {formatNumber(rate, 6)} {toCurrency}
              </div>
            </div>
          </div>
          <div className="text-xs text-ink-muted flex items-center justify-between">
            <span>1 {toCurrency} = {formatNumber(invertedRate, 6)} {fromCurrency}</span>
            <span className="font-mono tabular-nums">
              {source === 'api' ? 'Live' : source === 'cache' ? 'Cached' : 'Fallback'} • {new Date(initialRates.fetchedAt).toLocaleString()}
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