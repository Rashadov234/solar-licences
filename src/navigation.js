import pages from './data/pages.json';
import { getSectionLabel } from './text.js';

/** The path of the page being shown, without a trailing slash: "/" or "/timeline". */
export function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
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

/**
 * Link to a main section, wherever it lives. On its own page it is an anchor.
 * The first section of a sub page links to the page itself, the others to the page plus their anchor.
 */
export function sectionHref(sectionId) {
  const path = pathOfSection(sectionId);
  if (path === currentPath()) return `#${sectionId}`;
  if (pageOfSection(sectionId)?.sections[0] === sectionId) return path;
  return `${path === '/' ? '/' : path}#${sectionId}`;
}

/** Link to a licence's details, beside the map, wherever the map section lives. */
export function licenceHref(licenceId) {
  const mapPath = pathOfSection('map');
  return `${currentPath() === mapPath ? '' : mapPath}#licence-${licenceId}`;
}

/** Link to a year on the timeline, wherever the timeline lives. */
export function timelineYearHref(year) {
  const timelinePath = pathOfSection('timeline');
  return `${currentPath() === timelinePath ? '' : timelinePath}#year-${year}`;
}
