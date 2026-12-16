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
}

export default function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  plain = false,
  className,
  isInvalid = false,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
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

  const closeAndFocusTrigger = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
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
        if (event.key === 'Escape' && isOpen) closeAndFocusTrigger();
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
        onClick={() => setIsOpen(open => !open)}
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
          <ul className={css.list}>
            {options.map(option => (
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
