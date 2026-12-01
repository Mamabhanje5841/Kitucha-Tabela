import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('dairy_lang');
        if (saved === 'mr' || saved === 'en') {
          return saved;
        }
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }
    return 'mr'; // Marathi is the primary default language
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;
    try {
      window.localStorage.setItem('dairy_lang', language);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [language]);

  const toggleLanguage = useCallback((nextLang) => {
    if (nextLang === 'mr' || nextLang === 'en') {
      setLanguage(nextLang);
    } else {
      setLanguage((prev) => (prev === 'mr' ? 'en' : 'mr'));
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage: toggleLanguage,
      t: translations[language]
    }),
    [language, toggleLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
