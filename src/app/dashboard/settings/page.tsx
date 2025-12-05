'use client';

import { Settings } from 'lucide-react';
import { AmazonConnection } from './_components/amazon-connection';
import { LanguageSelection } from './_components/language-selection';
import { useLanguage } from '@/hooks/use-language';

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline text-foreground flex items-center gap-3">
          <Settings className="h-8 w-8" />
          {t('settings.title')}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t('settings.description')}
        </p>
      </div>

      <div className="space-y-8">
        <LanguageSelection />
        <AmazonConnection />
      </div>

    </div>
  );
}
