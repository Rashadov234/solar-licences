import sections from './data/sections.json';

/**
 * Puts values into a text's {placeholders}, in both languages.
 * text: { ar, en } or a plain string. A value can itself be { ar, en } or a plain string.
 */
export function fill(text, values) {
  const fillOne = (template, language) =>
    template.replace(/\{(\w+)\}/g, (placeholder, key) => {
      const value = values[key];
      if (value === undefined) return placeholder;
      return typeof value === 'object' ? value[language] : String(value);
    });

  if (typeof text === 'string') return fillOne(text, 'en');
  return { ar: fillOne(text.ar, 'ar'), en: fillOne(text.en, 'en') };
}

/** Label of a main section, from data/sections.json. */
export function getSectionLabel(sectionId) {
  return sections.find((section) => section.id === sectionId).label;
}
