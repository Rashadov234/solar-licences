import content from '../content/components/jump-links.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import { getSectionLabel } from '../text.js';
import { sectionHref } from '../navigation.js';
import Translated from './Translated.jsx';
import './JumpLinks.css';

/** Shared settings of the icons: 22px, drawn in the text colour. */
const ICON = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 2,
};

/** One icon per name used in jump-links.json. */
const ICONS = {
  funnel: (
    <svg {...ICON}>
      <path d="M4 5h16l-6 7.5V18l-4 2v-7.5z" />
    </svg>
  ),
  figures: (
    <svg {...ICON} strokeWidth="2.4">
      <path d="M5 20v-6M10 20V8M15 20v-9M20 20V5" />
      <path d="M3 21h19" strokeWidth="1.6" opacity=".45" />
    </svg>
  ),
  map: (
    <svg {...ICON}>
      <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  ),
  decisions: (
    <svg {...ICON}>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 14l2 2 4-4" />
    </svg>
  ),
  missing: (
    <svg {...ICON}>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </svg>
  ),
  sources: (
    <svg {...ICON}>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 16h5" />
    </svg>
  ),
};

/** Row of links under the hero that scroll to the sections of the main page. */
export default function JumpLinks() {
  const { translate } = useLanguage();

  return (
    <nav
      className="container jump-links"
      aria-label={translate(content.label)}
      style={{ '--link-count': content.links.length }}
    >
      {content.links.map(({ section, icon }) => (
        <a key={section} className="jump-link" href={sectionHref(section)}>
          <span className="jump-link-title">
            <Translated text={getSectionLabel(section)} />
          </span>
          <span className="jump-link-icon" aria-hidden="true">
            {ICONS[icon]}
          </span>
        </a>
      ))}
    </nav>
  );
}
