/*
 * React core context and state hooks used to manage and share dark/light theme state
 * globally across the components tree.
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

/* 
 * Initialize the React Context for theme settings. 
 * Defaults to undefined for custom error guard checks. 
 */
const ThemeContext = createContext(undefined);

/* 
 * ThemeProvider component:
 * Manages the dark mode state, syncs theme class on the document root,
 * persists the user setting in local storage, and falls back to system preferences.
 */
export function ThemeProvider({ children }) {
  /*
   * Initialize state with a lazy evaluation function.
   * Checks localStorage first. If empty, uses matchMedia query to detect OS-level preferences.
   */
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('church-theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  /* 
   * Synchronize dark mode state changes with the DOM document root <html> element
   * and save the user selection to localStorage.
   */
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('church-theme', dark ? 'dark' : 'light');
  }, [dark]);

  /* Memoized toggle helper function to avoid unnecessary child re-renders */
  const toggle = useCallback(() => setDark((d) => !d), []);

  return (
    /* Render Provider and pass theme state values down the tree */
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

/* 
 * useTheme Context Hook:
 * Convenience hook that checks if context is available and returns the state object.
 * Throws a clean error if used outside a ThemeProvider scope.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

