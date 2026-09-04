'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import en from '@/i18n/en.json';
import ar from '@/i18n/ar.json';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved === 'en' || saved === 'ar') {
      setLanguage(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string, fallback?: string): string => {
    const dict = language === 'ar' ? ar : en;
    const keys = key.split('.');
    let value: any = dict;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        value = undefined;
        break;
      }
    }
    
    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }

    // Try fallback to other language if available
    const otherDict = language === 'ar' ? en : ar;
    let otherValue: any = otherDict;
    for (const k of keys) {
      if (otherValue && typeof otherValue === 'object' && k in otherValue) {
        otherValue = otherValue[k];
      } else {
        otherValue = undefined;
        break;
      }
    }
    if (typeof otherValue === 'string' && otherValue.trim().length > 0) {
      return otherValue;
    }

    // If fallback string provided, return it
    if (fallback !== undefined && fallback !== null) {
      return fallback;
    }

    // If no fallback, clean up the key or return it
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
