import React, { createContext, useState, useContext, useEffect } from 'react';
import { t as translate } from '../translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('pravasi_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('pravasi_lang', lang);
    if (lang === 'ml') {
      document.body.classList.add('lang-ml');
    } else {
      document.body.classList.remove('lang-ml');
    }
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ml' : 'en');
  };

  const t = (key) => translate(key, lang);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
