import pages from './data/pages.json';
import { getSectionLabel } from './text.js';

/*
 * Every address starts with its language: /ar/, /en/, /ar/timeline, /en/map#licence-4.
 * The rest of the path picks the page, from data/pages.json.
 */

export const LANGUAGES = ['ar', 'en'];
const DEFAULT_LANGUAGE = 'ar';
const STORAGE_KEY = 'lang';
const LANGUAGE_PREFIX = /^\/(ar|en)(?=\/|$)/;

/** The language in the address, or null if it has none. */
function languageInAddress() {
  return window.location.pathname.match(LANGUAGE_PREFIX)?.[1] ?? null;
}

/** The language of the page being shown. */
export function currentLanguage() {
  return languageInAddress() ?? DEFAULT_LANGUAGE;
}

/** The path of the page being shown, without its language or a trailing slash: "/" or "/timeline". */
export function currentPath() {
  return window.location.pathname.replace(LANGUAGE_PREFIX, '').replace(/\/+$/, '') || '/';
}

/** Storage can be blocked by the browser, so every access is guarded. */
function savedLanguage() {
  try {
    const language = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(language) ? language : null;
  } catch {
    return null;
  }
}

/** Remembers the language, so an address without one opens in it next time. */
export function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice is simply not remembered.
  }
}

/**
 * Adds the language to an address that has none, such as / or /timeline: the last language used,
 * or Arabic. Runs once, before the page is drawn.
 */
export function addLanguageToAddress() {
  if (languageInAddress()) return;
  const { search, hash } = window.location;
  const language = savedLanguage() ?? DEFAULT_LANGUAGE;
  window.history.replaceState(null, '', `${addressOf(currentPath(), language)}${search}${hash}`);
}

/** "/timeline" in a language gives "/ar/timeline". The main page is "/ar/". */
function addressOf(path, language) {
  return `/${language}${path === '/' ? '/' : path}`;
}

/** A link inside the site, in the current language. path can end with an anchor: "/map#licence-4". */
export function localHref(path) {
  if (path.startsWith('#')) return path;
  const [pagePath, anchor] = path.split('#');
  return `${addressOf(pagePath || '/', currentLanguage())}${anchor ? `#${anchor}` : ''}`;
}

/** The page being shown, in another language, at the same place. */
export function languageSwitchHref(language) {
  const { search, hash } = window.location;
  return `${addressOf(currentPath(), language)}${search}${hash}`;
}

/** The sub page at the current path, from data/pages.json, or null on the main page. */
export function currentPage() {
  return pages.find((page) => page.path === currentPath()) ?? null;
}

/** The sub page that holds a section, or null if it is on the main page. */
export function pageOfSection(sectionId) {
  return pages.find((page) => page.sections.includes(sectionId)) ?? null;
}

/** Name of a page: its own label, or the label of its only section. */
export function pageLabel(page) {
  return page.label ?? getSectionLabel(page.sections[0]);
}

/** Path of the page that holds a section: "/" for the main page. */
function pathOfSection(sectionId) {
  return pageOfSection(sectionId)?.path ?? '/';
}

/** A place on another page, or just the anchor when it is on this page. */
function placeHref(path, anchor) {
  return path === currentPath() ? `#${anchor}` : localHref(`${path}#${anchor}`);
}

/**
 * Link to a main section, wherever it lives. On its own page it is an anchor.
 * The first section of a sub page links to the page itself, the others to the page plus their anchor.
 */
export function sectionHref(sectionId) {
  const path = pathOfSection(sectionId);
  if (path !== currentPath() && pageOfSection(sectionId)?.sections[0] === sectionId) {
    return localHref(path);
  }
  return placeHref(path, sectionId);
}

/** Link to a licence's details, beside the map, wherever the map section lives. */
export function licenceHref(licenceId) {
  return placeHref(pathOfSection('map'), `licence-${licenceId}`);
}

/** Link to a year on the timeline, wherever the timeline lives. */
export function timelineYearHref(year) {
  return placeHref(pathOfSection('timeline'), `year-${year}`);
}
