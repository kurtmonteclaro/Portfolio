'use client';

import { MotionConfig } from 'motion/react';
import { ThemeProvider, useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';

export function NotebookSettings({ children }: { children: ReactNode }) {
  return <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </ThemeProvider>;
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return <button className="theme-toggle" type="button" aria-label="Toggle light and dark mode"
    onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
    <Sun size={17} aria-hidden="true" /><Moon size={17} aria-hidden="true" />
  </button>;
}
