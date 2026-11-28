import type { ExchangeRates } from '../types';

interface CurrencyConverterProps {
  initialRates: ExchangeRates;
}

export function CurrencyConverter({ initialRates }: CurrencyConverterProps) {
  // Minimal stub - will be replaced in Task 10
  return (
    <div className="p-4 text-center text-muted-foreground">
      CurrencyConverter (stub) — rates loaded from {initialRates.source} at {new Date(initialRates.fetchedAt).toLocaleTimeString()}
    </div>
  );
}