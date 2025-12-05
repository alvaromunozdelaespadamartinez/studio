'use client';

import { useContext } from 'react';
import { LanguageContext } from '@/components/providers/language-provider';

export const useLanguage = () => {
  return useContext(LanguageContext);
};
