'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type FontStyle = 'serif' | 'sans';
type FontSize = 'sm' | 'base' | 'lg' | 'xl';

interface ThemeContextType {
  theme: 'dark';
  toggleTheme: () => void;
  fontStyle: FontStyle;
  setFontStyle: (font: FontStyle) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [fontStyle, setFontStyle] = useState<FontStyle>('serif');
  const [fontSize, setFontSize] = useState<FontSize>('base');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.classList.add('dark');

    const savedFont = localStorage.getItem('qwa-font') as FontStyle | null;
    if (savedFont) setFontStyle(savedFont);

    const savedSize = localStorage.getItem('qwa-size') as FontSize | null;
    if (savedSize) setFontSize(savedSize);
  }, []);

  const toggleTheme = () => {
    // Permanently dark mode
    document.documentElement.classList.add('dark');
  };

  const handleSetFontStyle = (font: FontStyle) => {
    setFontStyle(font);
    localStorage.setItem('qwa-font', font);
  };

  const handleSetFontSize = (size: FontSize) => {
    setFontSize(size);
    localStorage.setItem('qwa-size', size);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: 'dark',
        toggleTheme,
        fontStyle,
        setFontStyle: handleSetFontStyle,
        fontSize,
        setFontSize: handleSetFontSize,
      }}
    >
      <div className={mounted ? '' : 'visibility-hidden'}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
