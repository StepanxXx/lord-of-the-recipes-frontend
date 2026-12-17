'use client';

import { useEffect, useRef, useState } from 'react';
import css from './CustomSelect.module.css';

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  placeholder: string;
  plain?: boolean;
  className?: string;
  isInvalid?: boolean;
  searchPlaceholder?: string;
}

const filterOptions = (options: CustomSelectOption[], query: string) => {
  const text = query.trim().toLowerCase();
  const isFirstWord = ({ label }: CustomSelectOption) =>
    label.toLowerCase().startsWith(text);
  const isNextWord = ({ label }: CustomSelectOption) =>
    label.toLowerCase().includes(` ${text}`);

  return [
    ...options.filter(isFirstWord),
    ...options.filter(option => !isFirstWord(option) && isNextWord(option)),
  ];
};

export default function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  plain = false,
  className,
  isInvalid = false,
  searchPlaceholder,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const selectedOption = options.find(option => option.value === value);
  const foundOptions = filterOptions(options, query);

  const closeAndFocusTrigger = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };
  const moveFocus = (step: number) => {
    const items = Array.from(
      wrapperRef.current?.querySelectorAll<HTMLElement>('input, ul button') ??
        []
    );
    const index = items.findIndex(item => item === document.activeElement);
    items[index + step]?.focus();
  };
  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    closeAndFocusTrigger();
  };

  return (
    <div
      className={`${css.wrapper} ${plain ? css.plain : ''} ${className ?? ''}`}
      ref={wrapperRef}
      onKeyDown={event => {
        if (!isOpen) return;
        if (event.key === 'Escape') closeAndFocusTrigger();
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          moveFocus(event.key === 'ArrowDown' ? 1 : -1);
        }
      }}
      onBlur={event => {
        const nextFocused = event.relatedTarget;
        if (nextFocused && !event.currentTarget.contains(nextFocused)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        type="button"
        id={id}
        ref={triggerRef}
        className={`${css.trigger} ${isInvalid ? css.invalid : ''}`}
        aria-expanded={isOpen}
        disabled={options.length === 0}
        onClick={() => {
          setIsOpen(open => !open);
          setQuery('');
        }}
      >
        <span className={selectedOption ? css.value : css.placeholder}>
          {selectedOption?.label ?? placeholder}
        </span>
        <svg
          className={`${css.icon} ${isOpen ? css.iconOpen : ''}`}
          width="18"
          height="18"
          aria-hidden="true"
        >
          <use href="/sprite.svg#icon-chevron-down" />
        </svg>
      </button>

      {isOpen && (
        <div className={css.dropdown}>
          {searchPlaceholder && (
            <input
              className={css.search}
              type="text"
              autoFocus
              autoComplete="off"
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              value={query}
              onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.key !== 'Enter') return;
                event.preventDefault();
                if (query.trim() && foundOptions.length > 0) {
                  handleSelect(foundOptions[0].value);
                }
              }}
            />
          )}
          {foundOptions.length === 0 && (
            <p className={css.empty}>Nothing found</p>
          )}
          <ul className={css.list}>
            {foundOptions.map(option => (
              <li key={option.value}>
                <button
                  type="button"
                  className={css.option}
                  aria-pressed={option.value === value}
                  onClick={() => handleSelect(option.value)}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
