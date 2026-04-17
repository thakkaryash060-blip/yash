// hooks/useLocalStorage.ts - FULLY FIXED FOR CROSS-TAB SYNC

import { useState, useEffect, useCallback } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Initialize state - only read from localStorage on client
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  // Custom setValue function
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      setStoredValue((prevValue) => {
        // Allow value to be a function so we have same API as useState
        const valueToStore = value instanceof Function ? value(prevValue) : value;
        
        // Save to localStorage immediately
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          } catch (error) {
            console.error(`Error saving ${key} to localStorage:`, error);
          }
        }
        
        return valueToStore;
      });
    } catch (error) {
      console.error(`Error in setValue for ${key}:`, error);
    }
  }, [key]);

  // FIXED: Better cross-tab synchronization
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const handleStorageChange = (e: StorageEvent) => {
      // Only respond to changes to our specific key
      if (e.key !== key) {
        return;
      }

      // If key was removed in another tab
      if (e.newValue === null) {
        setStoredValue(initialValue);
        return;
      }

      // Update to new value from other tab
      try {
        const newValue = JSON.parse(e.newValue);
        setStoredValue(newValue);
      } catch (error) {
        console.error(`Error parsing ${key} from storage event:`, error);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key, initialValue]);

  // ADDED: Sync with localStorage on mount (handles page refresh)
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsedItem = JSON.parse(item);
        setStoredValue(parsedItem);
      }
    } catch (error) {
      console.error(`Error syncing ${key} from localStorage on mount:`, error);
    }
  }, [key]);

  return [storedValue, setValue] as const;
}