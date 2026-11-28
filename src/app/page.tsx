import { fetchRates } from '@/lib/fetch-rates';
import { CurrencyConverter } from '@/features/currency/components/CurrencyConverter';

export const revalidate = 3600; // 1 hour ISR

export default async function HomePage() {
  const rates = await fetchRates('EUR');

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <CurrencyConverter initialRates={rates} />
      </main>
    </div>
  );
}