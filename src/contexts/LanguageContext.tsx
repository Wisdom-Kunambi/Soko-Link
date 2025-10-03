
import React, { createContext, useContext, useState } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    'brand.name': 'Soko Link',
    'brand.tagline': 'Digital Marketplace',
    'nav.navigation': 'Navigation',
    'nav.overview': 'Overview',
    'nav.products': 'Products',
    'nav.sales': 'Sales',
    'nav.expenses': 'Expenses',
    'nav.marketing': 'Marketing',
    'nav.contacts': 'Contacts',
    'nav.feedback': 'Feedback',
    'nav.campaigns': 'Campaigns',
    'nav.reports': 'Reports',
    'nav.settings': 'Settings',
    'overview.title':'Dashboard',
  },
  sw: {
    'brand.name': 'Soko Link',
    'brand.tagline': 'Soko la Kidijitali',
    'nav.navigation': 'Urambazaji',
    'nav.overview': 'Muhtasari',
    'nav.products': 'Bidhaa',
    'nav.sales': 'Mauzo',
    'nav.expenses': 'Gharama',
    'nav.marketing': 'Uuzaji',
    'nav.contacts': 'Mawasiliano',
    'nav.feedback': 'Maoni',
    'nav.campaigns': 'Kampeni',
    'nav.reports': 'Ripoti',
    'nav.settings': 'Mipangilio',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState('en');

  const t = (key: string): string => {
    return translations[language as keyof typeof translations]?.[key as keyof typeof translations.en] || key;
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
