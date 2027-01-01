import { useEffect, useState } from 'react';

export const DEBOUNCE_DELAY_MS = 300;

export function useDebounce(
  value: string,
  delay: number = DEBOUNCE_DELAY_MS
): string {
  const [debouncedValue, setDebouncedValue] = useState<string>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
