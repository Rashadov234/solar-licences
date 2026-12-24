import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { currentPageSection, sectionHref } from '../navigation.js';
import content from '../content/components/section-nav.json';
import SECTIONS from '../data/sections.json';
import SourceLegend from './SourceLegend.jsx';
import Translated from './Translated.jsx';
import './SectionNav.css';

/** Sticky menu that highlights the section being read. */
export default function SectionNav() {
  const { translate } = useLanguage();
  const observedSectionId = useActiveSection(SECTIONS);
  // On a section's own page, that section stays highlighted.
  const activeSectionId = currentPageSection()?.id ?? observedSectionId;
  const linksRef = useRef(null);

  // On small screens the menu scrolls sideways, so keep the active link centred.
  useEffect(() => {
    const links = linksRef.current;
    const activeLink = links.querySelector('[aria-current]');
    if (!activeLink || links.scrollWidth <= links.clientWidth) return;
    const linkBox = activeLink.getBoundingClientRect();
    const menuBox = links.getBoundingClientRect();
    links.scrollBy({
      left: linkBox.left + linkBox.width / 2 - menuBox.left - menuBox.width / 2,
    });
  }, [activeSectionId]);

  return (
    <>
      <nav className="section-nav" aria-label={translate(content.label)}>
        <div className="container section-nav-links" ref={linksRef}>
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              className="section-nav-link"
              href={sectionHref(section.id)}
              aria-current={section.id === activeSectionId ? 'true' : undefined}
            >
              <Translated text={section.label} />
            </a>
          ))}
        </div>
      </nav>
      <div className="container section-nav-legend">
        <SourceLegend />
      </div>
    </>
  );
}
