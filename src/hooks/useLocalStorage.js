import { useState, useEffect } from 'react';

/**
 * A custom hook to synchronize React state with localStorage.
 * 
 * @param {string} key The localStorage key.
 * @param {any} initialValue The fallback initial value if the key does not exist.
 * @returns {[any, Function]} The stateful value and a function to update it.
 */
export function useLocalStorage(key, initialValue) {
  // Read value from localStorage, or use initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Keep state and localStorage synchronized
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
