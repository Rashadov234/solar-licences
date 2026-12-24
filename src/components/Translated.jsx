import { useLanguage } from '../context/LanguageContext.jsx';

// Dates and numbers such as 9/10/2025 or 3-13, which must read left to right inside Arabic text.
const NUMBER_GROUPS = /(\d+(?:[-/]\d+)+)/;

/**
 * Shows a text in the current language.
 * text: { ar, en }, or a plain string for a name that is the same in both languages.
 */
export default function Translated({ text }) {
  const { language } = useLanguage();

  if (typeof text === 'string') return <bdi dir="ltr">{text}</bdi>;
  if (language === 'en') return text.en;

  // split() with a capturing group puts the matches at the odd positions.
  return text.ar.split(NUMBER_GROUPS).map((part, index) =>
    index % 2 === 1 ? (
      <bdi key={index} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}
