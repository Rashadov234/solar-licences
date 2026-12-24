import content from '../content/pages/section-page.json';
import { pageLabel } from '../navigation.js';
import { fill } from '../text.js';
import Arrow from '../components/Arrow.jsx';
import Translated from '../components/Translated.jsx';
import './SectionPage.css';

/** Title of the browser tab for a sub page from data/pages.json. */
export function subPageTitle(page) {
  return fill(content.pageTitle, { section: pageLabel(page) });
}

/** A sub page: a link back to the main page, then its sections. */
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
