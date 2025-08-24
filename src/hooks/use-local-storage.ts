"use client";

import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;
      
      // Try to parse the item as JSON, but fall back to the raw item if it's just a string.
      try {
        return JSON.parse(item);
      } catch (e) {
        // If parsing fails, it's likely a raw string value.
        // We only want to do this if the initial value was also a string.
        if (typeof initialValue === 'string') {
          return item as T;
        }
        return initialValue;
      }
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        const stringifiedValue = typeof valueToStore === 'string' ? valueToStore : JSON.stringify(valueToStore);
        window.localStorage.setItem(key, stringifiedValue);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const item = window.localStorage.getItem(key);
      if (item) {
        try {
          setStoredValue(JSON.parse(item));
        } catch (e) {
            if (typeof storedValue === 'string') {
                setStoredValue(item as T);
            }
        }
      }
    }
  }, [key]);

  return [storedValue, setValue] as const;
}

export default useLocalStorage;
