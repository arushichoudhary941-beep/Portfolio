import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';
export type FontStyle = 'outfit' | 'space-grotesk' | 'sora' | 'inter';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  fontStyle: FontStyle;
  setFontStyle: (font: FontStyle) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'arushi_portfolio_theme';
const FONT_STORAGE_KEY = 'arushi_portfolio_font';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    }
    return 'dark';
  });

  const [fontStyle, setFontStyleState] = useState<FontStyle>(() => {
    if (typeof window !== 'undefined') {
      const savedFont = localStorage.getItem(FONT_STORAGE_KEY) as FontStyle | null;
      if (savedFont && ['outfit', 'space-grotesk', 'sora', 'inter'].includes(savedFont)) {
        return savedFont;
      }
    }
    return 'outfit';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-font', fontStyle);
    localStorage.setItem(FONT_STORAGE_KEY, fontStyle);
  }, [fontStyle]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const setFontStyle = (newFont: FontStyle) => {
    setFontStyleState(newFont);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, fontStyle, setFontStyle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
