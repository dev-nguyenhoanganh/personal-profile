import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: 'light', toggle: () => {} });

const dark = () => matchMedia('(prefers-color-scheme: dark)');
const systemTheme = (): Theme => (dark().matches ? 'dark' : 'light');
const savedTheme = (): Theme | null => {
  const t = localStorage.getItem('theme');
  return t === 'dark' || t === 'light' ? t : null;
};

// Follows the device's light/dark setting, live, until the visitor picks one with the
// toggle. The inline script in index.html sets the first theme before paint, the same way.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1e1611' : '#fbf3ea');
  }, [theme]);

  // the device switches (e.g. dark mode at sunset): follow it, unless the visitor chose
  useEffect(() => {
    const mq = dark();
    const onChange = () => {
      if (!savedTheme()) setTheme(systemTheme());
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    // picking what the device already uses means "follow the device" again
    if (next === systemTheme()) localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
    setTheme(next);
  };
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
