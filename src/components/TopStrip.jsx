import common from '../content/components/common.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import { languageSwitchHref } from '../navigation.js';
import './TopStrip.css';

/** Navy strip with a link to this page in the other language, labelled in that language. */
export default function TopStrip() {
  const { isArabic, language } = useLanguage();
  const otherLanguage = isArabic ? 'en' : 'ar';

  return (
    <div className="top-strip">
      <div className="container top-strip-inner">
        <a
          className="language-switch"
          href={languageSwitchHref(otherLanguage)}
          lang={otherLanguage}
          hrefLang={otherLanguage}
        >
          {common.languageSwitch[language]}
        </a>
      </div>
    </div>
  );
}
