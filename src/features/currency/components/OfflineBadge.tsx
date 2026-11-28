'use client';

import { cn } from '@/lib/utils';
import { WifiOff, HardDrive } from 'lucide-react';

interface OfflineBadgeProps {
  isOnline: boolean;
  isCached: boolean;
}

export function OfflineBadge({ isOnline, isCached }: OfflineBadgeProps) {
  if (isOnline && !isCached) return null;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full',
        !isOnline
          ? 'bg-error-bg text-error border border-error/30'
          : 'bg-warning-bg text-warning border border-warning/30'
      )}
      role="status"
      aria-live="polite"
    >
      {!isOnline ? (
        <>
          <WifiOff className="h-3 w-3" aria-hidden="true" />
          <span>Offline</span>
        </>
      ) : isCached ? (
        <>
          <HardDrive className="h-3 w-3" aria-hidden="true" />
          <span>Cached rate</span>
        </>
      ) : null}
    </div>
  );
}