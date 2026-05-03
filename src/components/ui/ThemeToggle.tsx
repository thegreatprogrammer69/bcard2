'use client';

import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const activeTheme = savedTheme ?? 'light';
    document.documentElement.classList.toggle('dark', activeTheme === 'dark');
  }, []);

  const onToggle = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    setTheme(nextTheme);
  };

  return (
    <button onClick={onToggle} className="rounded-md border px-3 py-2 text-sm">
      {theme === 'light' ? 'Dark' : 'Light'} mode
    </button>
  );
}
