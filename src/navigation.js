import sections from './data/sections.json';

/** The path of the page being shown, without a trailing slash: "/" or "/timeline". */
export function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

/** The section that has a page of its own at the current path, if any. */
export function currentPageSection() {
  return sections.find((section) => section.page === currentPath()) ?? null;
}

/**
 * Link to a main section. A section with a page of its own links to that page.
 * The others live on the main page: an anchor there, or the main page plus the anchor elsewhere.
 */
export function sectionHref(sectionId) {
  const section = sections.find(({ id }) => id === sectionId);
  if (section.page) return section.page;
  return currentPath() === '/' ? `#${sectionId}` : `/#${sectionId}`;
}

/** Link to a licence's details, beside the map, wherever the map section lives. */
export function licenceHref(licenceId) {
  const mapPath = sections.find(({ id }) => id === 'map').page ?? '/';
  return `${currentPath() === mapPath ? '' : mapPath}#licence-${licenceId}`;
}

/** Link to a year on the timeline page. */
export function timelineYearHref(year) {
  return `${sectionHref('timeline')}#year-${year}`;
}
