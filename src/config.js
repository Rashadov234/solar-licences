import site from './data/site.json';

/** Folder that holds the original PDFs of the Cabinet decisions. Set in data/site.json. */
export const PDF_BASE_URL = site.pdfBaseUrl;

/** Scanned pages of the decisions, in public/pages. */
export const SCAN_BASE_URL = site.scanBaseUrl;

/** Announced deadline for the licence holders, at local midnight. */
export const DEADLINE = new Date(`${site.deadline}T00:00:00`);

/** Below this width the page switches to a single column. Keep in step with the CSS files. */
export const SINGLE_COLUMN_MAX_WIDTH = 820;
