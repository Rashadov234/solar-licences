import { createContext, useContext, useLayoutEffect } from 'react';
import common from '../content/components/common.json';
import { currentLanguage, saveLanguage } from '../navigation.js';

const LanguageContext = createContext(null);

/**
 * The language comes from the address: /ar/… or /en/…. Switching language opens the other address.
 * pageTitle: title of the browser tab, if not the site's own.
 */
export function LanguageProvider({ pageTitle = common.pageTitle, children }) {
  const language = currentLanguage();

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitle[language];
    saveLanguage(language);
  }, [language, pageTitle]);

  /** Returns plain text. Use it for attributes, and <Translated> for visible text. */
  function translate(text) {
    return typeof text === 'string' ? text : text[language];
  }

  const value = { language, isArabic: language === 'ar', translate };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
