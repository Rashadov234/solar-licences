import { useLanguage } from '../context/LanguageContext.jsx';

/** Arrow that points in the reading direction. */
export default function Arrow() {
  const { isArabic } = useLanguage();
  return isArabic ? '←' : '→';
}
