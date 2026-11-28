'use client';

import { cn, formatNumber } from '@/lib/utils';
import { getCurrency } from '../lib/currency-meta';

const QUICK_AMOUNTS = [1, 5, 10, 25, 50, 100, 500, 1000];

interface QuickAmountGridProps {
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  invertedRate: number;
  fromDecimals: number;
  toDecimals: number;
}

export function QuickAmountGrid({
  fromCurrency,
  toCurrency,
  rate,
  invertedRate,
  fromDecimals,
  toDecimals,
}: QuickAmountGridProps) {
  const fromCurrencyMeta = getCurrency(fromCurrency);
  const toCurrencyMeta = getCurrency(toCurrency);

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <h3 className="mb-3 text-sm font-medium text-ink-muted uppercase tracking-wider">
        Quick Reference
      </h3>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {QUICK_AMOUNTS.map(amount => {
          const toAmount = amount * rate;
          const fromAmount = amount * invertedRate;

          return (
            <div
              key={amount}
              className={cn(
                'p-3 text-center rounded-lg bg-bg border border-border/50',
                'hover:border-accent/50 transition-colors'
              )}
            >
              <div className="font-mono tabular-nums text-lg font-semibold text-ink">
                {formatNumber(toAmount, toDecimals)}
              </div>
              <div className="text-[10px] text-ink-muted uppercase tracking-wider font-medium">
                {amount} {fromCurrency} → {toCurrency}
              </div>
              <div className="mt-1 pt-1 border-t border-border/50">
                <div className="font-mono tabular-nums text-sm text-ink-muted">
                  {formatNumber(fromAmount, fromDecimals)}
                </div>
                <div className="text-[10px] text-ink-muted uppercase tracking-wider">
                  {amount} {toCurrency} → {fromCurrency}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}