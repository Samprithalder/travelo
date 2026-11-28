'use client';

import { useState, useEffect } from 'react';
import { Dropdown } from '@/components/ui/Dropdown';
import { CURRENCIES, getCurrency } from '@/features/currency/lib/currency-meta';
import type { Currency } from '@/features/currency/types';
import { cn } from '@/lib/utils';

interface CurrencySelectorProps {
  value: string;
  onChange: (code: string) => void;
  label?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export function CurrencySelector({
  value,
  onChange,
  label,
  disabled,
  'aria-label': ariaLabel,
}: CurrencySelectorProps) {
  const currency = getCurrency(value);
  const [displayValue, setDisplayValue] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);

  // Trigger flip animation when value changes
  useEffect(() => {
    if (displayValue !== value) {
      setIsFlipping(true);
      setDisplayValue(value);
      setTimeout(() => setIsFlipping(false), 300);
    }
  }, [value, displayValue]);

  const options = CURRENCIES.map((c: Currency) => ({
    value: c.code,
    label: `${c.flag} ${c.code}`,
    description: `${c.name} (${c.symbol})`,
    icon: <span className="text-base" aria-hidden="true">{c.flag}</span>,
  }));

  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-ink-subtle uppercase tracking-wider">{label}</label>
      )}
      <div className="relative">
        <Dropdown
          options={options}
          value={displayValue}
          onChange={onChange}
          searchable
          searchKey={opt => `${opt.label} ${opt.description}`}
          disabled={disabled}
          aria-label={ariaLabel || label || 'Select currency'}
          className={cn(isFlipping && 'animate-flip')}
        />
        {isFlipping && (
          <div className="absolute inset-0 bg-card/80 rounded-lg animate-flip" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}