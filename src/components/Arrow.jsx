import { useLanguage } from '../context/LanguageContext.jsx';

/** Arrow that points in the reading direction, or against it when isBack is set. */
export default function Arrow({ isBack = false }) {
  const { isArabic } = useLanguage();
  return isArabic !== isBack ? '←' : '→';
}
