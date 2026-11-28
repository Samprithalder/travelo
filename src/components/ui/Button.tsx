'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';
    
    const variants = {
      primary: 'bg-accent text-bg hover:bg-accent-dim active:bg-accent-dim',
      secondary: 'bg-bg-elevated text-ink hover:bg-card active:bg-card border border-border',
      ghost: 'text-ink-muted hover:text-ink hover:bg-bg-elevated active:bg-card',
      outline: 'border border-border bg-transparent text-ink hover:bg-card active:bg-card',
      danger: 'bg-error text-bg hover:bg-error/90 active:bg-error',
    };
    
    const sizes = {
      sm: 'px-3 py-1.5 text-sm gap-1.5 rounded',
      md: 'px-4 py-2 text-sm gap-2 rounded',
      lg: 'px-6 py-3 text-base gap-2 rounded-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M12 2a10 10 0 0 1 10 10" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';