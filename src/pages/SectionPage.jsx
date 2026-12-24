import content from '../content/pages/section-page.json';
import { fill, getSectionLabel } from '../text.js';
import Arrow from '../components/Arrow.jsx';
import Translated from '../components/Translated.jsx';
import './SectionPage.css';

/** Title of the browser tab for a section's own page. */
export function sectionPageTitle(sectionId) {
  return fill(content.pageTitle, { section: getSectionLabel(sectionId) });
}

/** A main section on a page of its own, with a link back to the main page. */
export default function SectionPage({ children }) {
  return (
    <>
      <div className="container page-back">
        <a className="page-back-link" href="/">
          <Arrow isBack /> <Translated text={content.backToMain} />
        </a>
      </div>
      {children}
    </>
  );
}
