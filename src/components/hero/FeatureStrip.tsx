'use client';

import { cn } from '@/lib/utils';
import { Globe, Zap, Shield, WifiOff, Calculator, Clock, Smartphone, Download } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant Conversion',
    desc: 'Client-side calculation means zero network delay. Type and see results instantly.',
  },
  {
    icon: Globe,
    title: '165+ Currencies',
    desc: 'Every world currency with flags, symbols, and correct decimal precision.',
  },
  {
    icon: Shield,
    title: 'Works Offline',
    desc: 'Rates cached for 24 hours. Convert at 35,000 feet with no signal.',
  },
  {
    icon: WifiOff,
    title: 'Privacy First',
    desc: 'No accounts, no tracking, no analytics. Your conversions stay yours.',
  },
  {
    icon: Calculator,
    title: 'Quick Reference Grid',
    desc: '8 common amounts (1–1000) in both directions at a glance.',
  },
  {
    icon: Clock,
    title: 'Pinboard',
    desc: 'Track up to 3 extra currencies simultaneously with live cross-rates.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Native',
    desc: 'Feels like an app at 375px. Responsive up to desktop with max-w-6xl.',
  },
  {
    icon: Download,
    title: 'Open Source',
    desc: 'Built in public. MIT licensed. Deploy your own in minutes.',
  },
];

export function FeatureStrip() {
  return (
    <section id="features" className="mt-16 pt-12 border-t border-border animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-ink tracking-tight mb-3">
          Built for the Road
        </h2>
        <p className="text-ink-muted max-w-xl mx-auto">
          Every feature designed for travelers who need reliable rates without the friction.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, index) => (
          <article
            key={feature.title}
            className={cn(
              'group bg-card border border-border rounded-lg p-5 hover:border-border-strong hover:bg-card-hover transition-all duration-300',
              'animate-slide-up'
            )}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded bg-accent-bg text-accent mb-4 group-hover:scale-105 transition-transform">
              <feature.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-medium text-ink mb-1.5">{feature.title}</h3>
            <p className="text-sm text-ink-subtle leading-relaxed">{feature.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}