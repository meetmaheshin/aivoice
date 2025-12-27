'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeSettings } from '@/types';

interface ThemeContextType {
  theme: ThemeSettings;
  setTheme: (theme: Partial<ThemeSettings>) => void;
  toggleDarkMode: () => void;
}

const defaultTheme: ThemeSettings = {
  mode: 'light',
  primaryColor: '#3b82f6',
  accentColor: '#06b6d4',
  fontSize: 'medium',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeSettings>(defaultTheme);

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem('aivoice-theme');
    if (savedTheme) {
      try {
        const parsedTheme = JSON.parse(savedTheme);
        setThemeState({ ...defaultTheme, ...parsedTheme });
      } catch (error) {
        console.error('Failed to parse saved theme:', error);
      }
    }

    // Apply system theme preference if mode is 'system'
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme.mode === 'system') {
        document.documentElement.classList.toggle('dark', mediaQuery.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    handleChange();

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme.mode]);

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    
    // Apply dark mode
    if (theme.mode === 'dark' || (theme.mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Apply custom colors
    root.style.setProperty('--color-primary', theme.primaryColor);
    root.style.setProperty('--color-accent', theme.accentColor);

    // Apply font size
    root.style.setProperty('--font-size-base', 
      theme.fontSize === 'small' ? '14px' : 
      theme.fontSize === 'large' ? '18px' : '16px'
    );

    // Save theme to localStorage
    localStorage.setItem('aivoice-theme', JSON.stringify(theme));
  }, [theme]);

  const setTheme = (newTheme: Partial<ThemeSettings>) => {
    setThemeState(prev => ({ ...prev, ...newTheme }));
  };

  const toggleDarkMode = () => {
    setTheme({ mode: theme.mode === 'dark' ? 'light' : 'dark' });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}