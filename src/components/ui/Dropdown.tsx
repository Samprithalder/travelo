'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Search, X } from 'lucide-react';

interface DropdownOption<T> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

interface DropdownProps<T> {
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  searchable?: boolean;
  searchKey?: (option: DropdownOption<T>) => string;
  className?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export function Dropdown<T>({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchable = false,
  searchKey = (o) => o.label,
  className,
  disabled,
  'aria-label': ariaLabel,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredOptions = searchable && searchQuery
    ? options.filter(opt => searchKey(opt).toLowerCase().includes(searchQuery.toLowerCase()))
    : options;

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable && inputRef.current) {
      inputRef.current.focus();
    }
    setHighlightedIndex(-1);
  }, [isOpen, searchable]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setHighlightedIndex(prev => Math.min(prev + 1, filteredOptions.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setHighlightedIndex(prev => Math.max(prev - 1, -1));
        break;
      case 'Enter':
        event.preventDefault();
        if (highlightedIndex >= 0) {
          onChange(filteredOptions[highlightedIndex].value);
          setIsOpen(false);
          setSearchQuery('');
          setHighlightedIndex(-1);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
        break;
      case 'Tab':
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
        break;
    }
  }, [filteredOptions, highlightedIndex, onChange]);

  const handleOptionClick = (optionValue: T) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchQuery('');
    setHighlightedIndex(-1);
  };

  return (
    <div ref={dropdownRef} className={cn('relative w-full', className)}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        className={cn(
          'flex w-full items-center justify-between gap-3 px-4 py-3 text-left bg-card border border-border rounded-lg transition-colors',
          'hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          disabled && 'opacity-50 cursor-not-allowed',
          isOpen && 'border-accent bg-accent-bg'
        )}
      >
        <div className="flex-1 flex items-center gap-3 min-w-0">
          {selectedOption?.icon && <span className="flex-shrink-0">{selectedOption.icon}</span>}
          <span className="truncate font-medium text-ink">{selectedOption?.label ?? placeholder}</span>
        </div>
        <ChevronDown className={cn('h-5 w-5 text-ink-muted transition-transform duration-200', isOpen && 'rotate-180')} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1.5 w-full max-h-96 overflow-auto rounded-lg border border-border bg-card shadow-lg animate-in fade-in-0 zoom-in-95 duration-150">
          {searchable && (
            <div className="relative p-2 border-b border-border">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search currencies..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-bg border border-border rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Search currencies"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
          <div role="listbox" aria-label={ariaLabel}>
            {filteredOptions.map((option, index) => (
              <button
                key={String(option.value)}
                type="button"
                role="option"
                aria-selected={option.value === value}
                aria-disabled={disabled}
                onClick={() => !disabled && handleOptionClick(option.value)}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={cn(
                  'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                  'hover:bg-accent/10 focus-visible:outline-none focus-visible:bg-accent/10',
                  option.value === value && 'bg-accent/10 text-accent',
                  highlightedIndex === index && 'bg-accent/5',
                  disabled && 'opacity-50'
                )}
              >
                {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
                <div className="flex-1 min-w-0">
                  <span className="block truncate font-medium">{option.label}</span>
                  {option.description && (
                    <span className="block truncate text-xs text-ink-muted">{option.description}</span>
                  )}
                </div>
                {option.value === value && (
                  <svg className="h-4 w-4 text-accent flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
            {filteredOptions.length === 0 && (
              <div className="px-4 py-3 text-center text-sm text-ink-muted">No currencies found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}