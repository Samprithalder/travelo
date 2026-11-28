import { fetchRates } from '@/lib/fetch-rates';
import { CurrencyConverter } from '@/features/currency/components/CurrencyConverter';
import { AirportBoardHero } from '@/components/hero/AirportBoardHero';
import { FeatureStrip } from '@/components/hero/FeatureStrip';

export const revalidate = 3600; // 1 hour ISR

export default async function HomePage() {
  const rates = await fetchRates('EUR');

  return (
    <div className="flex min-h-screen flex-col">
      <AirportBoardHero />
      <section className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <CurrencyConverter initialRates={rates} />
        <FeatureStrip />
      </section>
    </div>
  );
}