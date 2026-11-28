'use client';

import { cn } from '@/lib/utils';
import { getCurrency, formatNumberLocale } from '../lib/currency-meta';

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
    <section className="bg-card border border-border rounded-lg p-5 sm:p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-ink-subtle uppercase tracking-wider">Quick Reference</h3>
        <span className="text-xs text-ink-muted font-mono tabular-nums">
          Rate: {formatNumberLocale(rate, toCurrency, 4)}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {QUICK_AMOUNTS.map(amount => {
          const toAmount = amount * rate;
          const fromAmount = amount * invertedRate;

          return (
            <article
              key={amount}
              className={cn(
                'p-3 sm:p-4 text-center rounded-lg bg-bg border border-border transition-all duration-200',
                'hover:border-accent/50 hover:bg-card-hover hover:shadow-sm'
              )}
            >
              <div className="font-mono tabular-nums text-lg sm:text-xl font-semibold text-ink">
                {formatNumberLocale(toAmount, toCurrency, toDecimals)}
              </div>
              <div className="text-[10px] text-ink-subtle uppercase tracking-wider font-medium mt-1">
                {amount} {fromCurrency} → {toCurrency}
              </div>
              <div className="mt-2 pt-2 border-t border-border/50">
                <div className="font-mono tabular-nums text-sm text-ink-muted">
                  {formatNumberLocale(fromAmount, fromCurrency, fromDecimals)}
                </div>
                <div className="text-[10px] text-ink-subtle uppercase tracking-wider mt-0.5">
                  {amount} {toCurrency} → {fromCurrency}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}