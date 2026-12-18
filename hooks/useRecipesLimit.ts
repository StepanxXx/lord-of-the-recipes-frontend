'use client';

import { useSyncExternalStore } from 'react';

const TABLET_MEDIA_QUERY = '(min-width: 768px)';
export const RECIPES_LIMIT_MOBILE = 8;
export const RECIPES_LIMIT_DESKTOP = 12;

export function getRecipesLimit(): number {
  if (typeof window === 'undefined') {
    return RECIPES_LIMIT_DESKTOP;
  }

  return window.matchMedia(TABLET_MEDIA_QUERY).matches
    ? RECIPES_LIMIT_DESKTOP
    : RECIPES_LIMIT_MOBILE;
}

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(TABLET_MEDIA_QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

export function useRecipesLimit(): number | null {
  return useSyncExternalStore(subscribe, getRecipesLimit, () => null);
}
