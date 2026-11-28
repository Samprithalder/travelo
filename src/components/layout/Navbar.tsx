'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { navigation, type NavItem } from '@/config/navigation';
import { Plane, LayoutDashboard, Hotel } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Currency: LayoutDashboard,
  Flights: Plane,
  Stays: Hotel,
};

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className="sticky top-0 z-40 w-full border-b border-border bg-bg/95 backdrop-blur-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Travelo Home"
          >
            <span className="text-lg sm:text-xl font-heading font-semibold text-ink tracking-tight">
              Travelo
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-medium text-accent bg-accent-bg rounded-full uppercase tracking-wider">
              Beta
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex flex-1 items-center justify-center gap-1">
            {navigation.map((item: NavItem) => {
              const Icon = ICON_MAP[item.label] || LayoutDashboard;
              const isActive = pathname === item.href;
              const isDisabled = item.disabled;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  aria-disabled={isDisabled}
                  className={cn(
                    'relative flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors rounded-lg',
                    isDisabled
                      ? 'text-ink-subtle cursor-not-allowed'
                      : isActive
                      ? 'text-accent bg-accent-bg'
                      : 'text-ink-muted hover:text-ink hover:bg-bg-elevated',
                    item.comingSoon && 'pr-8'
                  )}
                  tabIndex={isDisabled ? -1 : undefined}
                  onClick={isDisabled ? (e) => e.preventDefault() : undefined}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.comingSoon && (
                    <span className="absolute -right-1 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-medium text-ink-subtle bg-border rounded-full uppercase tracking-wider">
                      Soon
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Spacer for symmetry */}
          <div className="w-10" />
        </div>
      </div>
    </nav>
  );
}