'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { navigation, type NavItem } from '@/config/navigation';
import { Plane, Home, Hotel } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Currency: Home,
  Flights: Plane,
  Stays: Hotel,
};

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur-sm" role="navigation" aria-label="Main navigation">
      <div className="mx-auto max-w-3xl px-4">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2" aria-label="Travelo Home">
            <span className="text-xl font-heading font-bold text-ink">Travelo</span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-medium text-accent bg-accent/10 rounded-full uppercase tracking-wider">
              Beta
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex flex-1 items-center justify-center gap-1">
            {navigation.map((item: NavItem) => {
              const Icon = ICON_MAP[item.label] || Home;
              const isActive = pathname === item.href;
              const isDisabled = item.disabled;

              const baseClass = cn(
                'relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors rounded-lg',
                isDisabled
                  ? 'text-ink-muted/50 cursor-not-allowed'
                  : isActive
                  ? 'text-accent bg-accent/10'
                  : 'text-ink-muted hover:text-ink hover:bg-border/50',
                item.comingSoon && 'pr-8'
              );

              const NavLink = isDisabled ? 'a' : Link;

              return (
                <NavLink
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  aria-disabled={isDisabled}
                  className={baseClass}
                  onClick={isDisabled ? (e) => e.preventDefault() : undefined}
                  tabIndex={isDisabled ? -1 : undefined}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.comingSoon && (
                    <span className="absolute -right-1 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted/60 bg-border rounded-full uppercase tracking-wider">
                      Soon
                    </span>
                  )}
                </NavLink>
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