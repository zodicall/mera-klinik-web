'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const saved = window.localStorage.getItem('mera-theme') as Theme | null;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const apply = (next: Theme) => {
      root.setAttribute('data-theme', next);
      setTheme(next);
    };

    if (saved === 'light' || saved === 'dark') {
      apply(saved);
    } else {
      apply(media.matches ? 'dark' : 'light');
    }

    const onSystemChange = (e: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('mera-theme')) {
        apply(e.matches ? 'dark' : 'light');
      }
    };

    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('mera-theme', next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Açık moda geç / Switch to light mode' : 'Koyu moda geç / Switch to dark mode'}
      title={theme === 'dark' ? 'Açık mod' : 'Koyu mod'}
      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted transition-colors hover:bg-ground hover:text-ink"
    >
      {mounted && theme === 'dark' ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
