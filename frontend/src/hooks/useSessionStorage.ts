import { useState, useEffect } from 'react';

export function useSessionStorage<T>(
  key: string,
  initialValue: T,
  parse: (value: string) => T
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = sessionStorage.getItem(key);

      return storedValue !== null
        ? parse(storedValue)
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(key, String(value));
    } catch {
      console.warn(`Unable to save ${key}`);
    }
  }, [key, value]);

  return [value, setValue] as const;
}