import common from '../content/components/common.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import './TopStrip.css';

/** Navy strip with the language switch, labelled in the other language. */
export default function TopStrip() {
  const { isArabic, language, toggleLanguage } = useLanguage();

  return (
    <div className="top-strip">
      <div className="container top-strip-inner">
        <button
          type="button"
          className="language-switch"
          lang={isArabic ? 'en' : 'ar'}
          onClick={toggleLanguage}
        >
          {common.languageSwitch[language]}
        </button>
      </div>
    </div>
  );
}
