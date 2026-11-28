'use client';

import { Dropdown } from '@/components/ui/Dropdown';
import { CURRENCIES, getCurrency } from '@/features/currency/lib/currency-meta';
import type { Currency } from '@/features/currency/types';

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
  const options = CURRENCIES.map((c: Currency) => ({
    value: c.code,
    label: `${c.flag} ${c.code}`,
    description: `${c.name} (${c.symbol})`,
    icon: <span className="text-base">{c.flag}</span>,
  }));

  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-ink-muted">{label}</label>
      )}
      <Dropdown
        options={options}
        value={value}
        onChange={onChange}
        searchable
        searchKey={opt => `${opt.label} ${opt.description}`}
        disabled={disabled}
        aria-label={ariaLabel || label || 'Select currency'}
      />
    </div>
  );
}