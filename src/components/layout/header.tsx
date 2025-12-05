
'use client';

import { UserNav } from '@/components/layout/user-nav';
import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ThemeToggle } from './theme-toggle';
import { useLanguage } from '@/hooks/use-language';

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center">
        <div className="mr-4 flex">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              FBIA Workflow Tool
            </span>
          </a>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/dashboard"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {t('header.dashboard')}
            </Link>
             <Link
              href="/community"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {t('header.community')}
            </Link>
             <Link
              href="/dashboard/settings"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {t('header.settings')}
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
