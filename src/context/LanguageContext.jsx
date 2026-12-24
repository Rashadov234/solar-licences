import { createContext, useContext, useLayoutEffect, useState } from 'react';
import common from '../content/components/common.json';

const STORAGE_KEY = 'lang';

const LanguageContext = createContext(null);

/** Arabic is the default. Storage can be blocked by the browser, so every access is guarded. */
function readSavedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice is simply not remembered.
  }
}

/** pageTitle: title of the browser tab, if not the site's own. */
export function LanguageProvider({ pageTitle = common.pageTitle, children }) {
  const [language, setLanguage] = useState(readSavedLanguage);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitle[language];
  }, [language, pageTitle]);

  function toggleLanguage() {
    const nextLanguage = language === 'ar' ? 'en' : 'ar';
    saveLanguage(nextLanguage);
    setLanguage(nextLanguage);
  }

  /** Returns plain text. Use it for attributes, and <Translated> for visible text. */
  function translate(text) {
    return typeof text === 'string' ? text : text[language];
  }

  const value = { language, isArabic: language === 'ar', toggleLanguage, translate };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
