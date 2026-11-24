import React, { createContext, useContext, useState, useEffect } from 'react';
import { translate, getCategoryLabel, SUPPORTED_LANGUAGES } from '../utils/translations';

const LANGUAGE_STORAGE_KEY = 'dukaan_hisab_language_v2';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
  getCategory: (id) => id,
  supportedLanguages: SUPPORTED_LANGUAGES,
});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved && ['en', 'hi', 'od'].includes(saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const setLanguage = (newLang) => {
    if (['en', 'hi', 'od'].includes(newLang)) {
      setLanguageState(newLang);
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);
      } catch (e) {
        console.error('Failed to save language preference', e);
      }
    }
  };

  const t = (key) => translate(key, language);
  const getCategory = (catId) => getCategoryLabel(catId, language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        getCategory,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
