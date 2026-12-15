import { useEffect, useEffectEvent } from 'react';

export function usePopState(onPopState: () => void) {
  const handlePopState = useEffectEvent(onPopState);

  useEffect(() => {
    const listener = () => handlePopState();

    window.addEventListener('popstate', listener);
    return () => window.removeEventListener('popstate', listener);
  }, []);
}
