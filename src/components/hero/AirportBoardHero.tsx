'use client';

import { useEffect, useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { ArrowLeftRight, Globe, Shield, Zap, WifiOff } from 'lucide-react';

const FLIP_DELAY = 80; // ms between each character flip
const ROW_STAGGER = 120; // ms between rows

interface SplitFlapChar {
  char: string;
  isFlipping: boolean;
  targetChar: string;
}

function splitFlapText(text: string): SplitFlapChar[] {
  return text.split('').map((char) => ({
    char,
    isFlipping: false,
    targetChar: char,
  }));
}

function useSplitFlapAnimation(texts: string[], interval: number) {
  const [rows, setRows] = useState<SplitFlapChar[][]>(() =>
    texts.map(splitFlapText)
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRows((prev) => {
        const nextIndex = (currentIndex + 1) % texts.length;
        const currentRow = prev[currentIndex];
        const nextRow = prev[nextIndex];
        const targetText = texts[nextIndex];

        const newRows = [...prev];

        // Animate current row out
        newRows[currentIndex] = currentRow.map((c, i) => ({
          ...c,
          isFlipping: true,
          targetChar: targetText[i] ?? ' ',
        }));

        // Prepare next row
        setTimeout(() => {
          setRows((p) => {
            const updated = [...p];
            updated[nextIndex] = targetText.split('').map((char, i) => ({
              char,
              isFlipping: false,
              targetChar: char,
            }));
            return updated;
          });
          setCurrentIndex(nextIndex);
        }, FLIP_DELAY * Math.max(currentRow.length, targetText.length) + 50);

        return newRows;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, texts, interval]);

  return rows;
}

const DESTINATIONS = [
  { code: 'USD', city: 'NEW YORK', country: 'USA', flag: '🇺🇸' },
  { code: 'EUR', city: 'PARIS', country: 'FRA', flag: '🇫🇷' },
  { code: 'GBP', city: 'LONDON', country: 'GBR', flag: '🇬🇧' },
  { code: 'JPY', city: 'TOKYO', country: 'JPN', flag: '🇯🇵' },
  { code: 'CHF', city: 'ZURICH', country: 'CHE', flag: '🇨🇭' },
  { code: 'CAD', city: 'TORONTO', country: 'CAN', flag: '🇨🇦' },
  { code: 'AUD', city: 'SYDNEY', country: 'AUS', flag: '🇦🇺' },
  { code: 'SGD', city: 'SINGAPORE', country: 'SGP', flag: '🇸🇬' },
  { code: 'HKD', city: 'HONG KONG', country: 'HKG', flag: '🇭🇰' },
  { code: 'AED', city: 'DUBAI', country: 'ARE', flag: '🇦🇪' },
];

function formatBoardRow(dest: typeof DESTINATIONS[0]): string {
  return `${dest.code}  ${dest.city.padEnd(9)} ${dest.country}  ${dest.flag}`;
}

const BOARD_TEXTS = DESTINATIONS.map(formatBoardRow);

export function AirportBoardHero() {
  const animatedRows = useSplitFlapAnimation(BOARD_TEXTS, 2800);

  const features = [
    { icon: Zap, label: 'Instant', desc: 'Zero-latency conversion' },
    { icon: Globe, label: '165+ Currencies', desc: 'Every destination covered' },
    { icon: Shield, label: 'Works Offline', desc: 'Cached rates, no signal needed' },
    { icon: WifiOff, label: 'Privacy First', desc: 'No tracking, no accounts' },
  ];

  return (
    <section className="relative w-full min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-bg via-bg to-bg-elevated">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent-bg)_0%,_transparent_70%)] opacity-30" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/5 blur-[200px] rounded-full" aria-hidden="true" />

      {/* Airport Board */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6">
        <div className="bg-card border border-border rounded-lg shadow-lg overflow-hidden animate-slide-up">
          {/* Board Header */}
          <div className="bg-bg-elevated border-b border-border px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium text-ink-subtle uppercase tracking-wider text-accent">
                DEPARTURES
              </span>
              <div className="w-px h-6 bg-border" aria-hidden="true" />
              <span className="text-[11px] font-mono text-ink-muted tabular-nums">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-mono text-ink-subtle">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                LIVE
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                MID-MARKET
              </span>
            </div>
          </div>

          {/* Board Rows */}
          <div className="p-6 space-y-3 max-h-[420px] overflow-y-auto custom-scrollbar">
            {animatedRows.map((rowChars, rowIndex) => (
              <div
                key={rowIndex}
                className={cn(
                  'flex items-center gap-3 px-2 py-3 rounded transition-colors',
                  'hover:bg-bg-elevated',
                  'animate-slide-up'
                )}
                style={{ animationDelay: `${rowIndex * ROW_STAGGER}ms` }}
              >
                <span className="flex items-center gap-2 text-[12px] font-mono text-ink-muted w-12 flex-shrink-0">
                  <span className="w-2 h-2 rounded-full bg-border" aria-hidden="true" />
                  {rowIndex + 1}. 
                </span>
                <div className="flex items-center gap-1 font-mono text-base split-flap overflow-hidden" style={{ minWidth: '380px' }}>
                  {rowChars.map((charData, charIndex) => (
                    <span
                      key={charIndex}
                      className={cn(
                        'inline-block transition-all',
                        'transform-origin-center',
                        charData.isFlipping && 'animate-flip'
                      )}
                      style={{
                        display: 'inline-block',
                        minWidth: '0.6em',
                        textAlign: 'center',
                      }}
                    >
                      {charData.char === ' ' ? '\u00A0' : charData.char}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Copy */}
        <div className="mt-8 text-center animate-slide-up" style={{ animationDelay: `${DESTINATIONS.length * ROW_STAGGER + 100}ms` }}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-semibold text-ink tracking-tight mb-4">
            Currency Converter
            <br />
            <span className="text-accent font-medium">For Travelers</span>
          </h1>
          <p className="text-lg sm:text-xl text-ink-muted max-w-2xl mx-auto mb-8 leading-relaxed">
            Live mid-market rates. Instant conversion. Works offline when you&apos;re over the Atlantic.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#converter"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-bg bg-accent rounded-lg hover:bg-accent-dim transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              Start Converting
              <ArrowLeftRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-ink-muted bg-bg-elevated border border-border rounded-lg hover:bg-card hover:border-border-strong hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              See Features
            </a>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 animate-slide-up" style={{ animationDelay: `${DESTINATIONS.length * ROW_STAGGER + 200}ms` }}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {features.map((feature, i) => (
              <div
                key={feature.label}
                className="bg-card border border-border rounded-lg p-4 text-center hover:border-border-strong hover:bg-card-hover transition-colors"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <feature.icon className="h-6 w-6 mx-auto mb-2 text-accent" aria-hidden="true" />
                <div className="text-sm font-medium text-ink">{feature.label}</div>
                <div className="text-[12px] text-ink-subtle mt-1">{feature.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}