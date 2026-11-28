'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { CurrencySelector } from './CurrencySelector';
import { Plus, X, Pin } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CURRENCIES, getCurrency, formatNumberLocale } from '../lib/currency-meta';
import { getRate } from '../lib/conversion';
import type { ExchangeRates } from '../types';

const PINBOARD_STORAGE_KEY = 'travelo:pinned';
const MAX_PINS = 3;

interface PinboardProps {
  baseCurrency: string;
  targetCurrency: string;
  rate: number;
  baseDecimals: number;
  targetDecimals: number;
  rates: ExchangeRates;
}

export function Pinboard({
  baseCurrency,
  targetCurrency,
  rate,
  baseDecimals,
  targetDecimals,
  rates,
}: PinboardProps) {
  const [pinnedCurrencies, setPinnedCurrencies] = useLocalStorage<string[]>(PINBOARD_STORAGE_KEY, []);
  const [showAddDropdown, setShowAddDropdown] = useState(false);
  const [newPinCurrency, setNewPinCurrency] = useState('');

  // Filter out base and current target from available pins
  const availableCurrencies = CURRENCIES.filter(
    (c) => c.code !== baseCurrency && c.code !== targetCurrency && !pinnedCurrencies.includes(c.code)
  );

  const handleAddPin = () => {
    if (newPinCurrency && pinnedCurrencies.length < MAX_PINS && !pinnedCurrencies.includes(newPinCurrency)) {
      setPinnedCurrencies([...pinnedCurrencies, newPinCurrency]);
      setNewPinCurrency('');
      setShowAddDropdown(false);
    }
  };

  const handleRemovePin = (code: string) => {
    setPinnedCurrencies(pinnedCurrencies.filter((c) => c !== code));
  };

  const pinnedData = pinnedCurrencies
    .map((code) => {
      const currency = getCurrency(code);
      if (!currency) return null;
      const pinRate = getRate(baseCurrency, code, rates);
      return { currency, rate: pinRate };
    })
    .filter((item): item is { currency: NonNullable<ReturnType<typeof getCurrency>>; rate: number } => item !== null);

  return (
    <section className="bg-card border border-border rounded-lg p-5 sm:p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="flex items-center gap-2 text-sm font-medium text-ink-subtle uppercase tracking-wider">
          <Pin className="h-4 w-4 text-accent" aria-hidden="true" />
          Pinned Currencies
          <span className="text-xs font-normal text-ink-subtle">({pinnedCurrencies.length}/{MAX_PINS})</span>
        </h3>
        {pinnedCurrencies.length < MAX_PINS && (
          <Button variant="ghost" size="sm" onClick={() => setShowAddDropdown(true)} className="gap-1.5">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add</span>
          </Button>
        )}
      </div>

      {pinnedCurrencies.length === 0 ? (
        <div className="text-center py-8 text-ink-subtle border border-border/50 rounded-lg">
          <Pin className="h-8 w-8 mx-auto mb-2 text-border" aria-hidden="true" />
          <p className="text-sm text-ink-muted">Pin up to {MAX_PINS} currencies to track them at a glance</p>
          <p className="text-xs mt-1">Click "Add" to select a currency</p>
        </div>
      ) : (
        <div className="space-y-3" role="list" aria-label="Pinned currency conversions">
          {pinnedData.map(({ currency, rate: pinRate }) => (
            <article
              key={currency.code}
              className={cn(
                'flex items-center justify-between p-3 rounded-lg bg-bg border border-border transition-all duration-200',
                'hover:border-accent/50 hover:bg-card-hover hover:shadow-sm'
              )}
              role="listitem"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className="text-lg flex-shrink-0" aria-hidden="true">{currency.flag}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-ink truncate">{currency.code}</span>
                    <span className="text-xs text-ink-subtle px-2 py-0.5 bg-border rounded">{currency.name}</span>
                  </div>
                  <div className="font-mono tabular-nums text-sm text-ink mt-1">
                    1 {baseCurrency} = {formatNumberLocale(pinRate, currency.code, currency.decimals)} {currency.code}
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemovePin(currency.code)}
                aria-label={`Remove ${currency.code} from pinned`}
                className="text-ink-subtle hover:text-error hover:bg-error-bg transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </article>
          ))}
        </div>
      )}

      {showAddDropdown && (
        <div className="mt-4 animate-in fade-in-0 zoom-in-95 duration-150">
          <CurrencySelector
            value={newPinCurrency || availableCurrencies[0]?.code || ''}
            onChange={setNewPinCurrency}
            disabled={availableCurrencies.length === 0}
            aria-label="Select currency to pin"
          />
          <div className="flex gap-2 mt-3">
            <Button
              variant="primary"
              size="sm"
              onClick={handleAddPin}
              disabled={!newPinCurrency || pinnedCurrencies.length >= MAX_PINS}
            >
              Pin
            </Button>
            <Button variant="ghost" size="sm" onClick={() => { setShowAddDropdown(false); setNewPinCurrency(''); }}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}