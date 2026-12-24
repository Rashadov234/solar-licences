import content from '../content/pages/section-page.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import { localHref, pageLabel } from '../navigation.js';
import { fill } from '../text.js';
import Arrow from '../components/Arrow.jsx';
import Translated from '../components/Translated.jsx';
import './SectionPage.css';

/** Title of the browser tab for a sub page from data/pages.json. */
export function subPageTitle(page) {
  return fill(content.pageTitle, { section: pageLabel(page) });
}

/**
 * A sub page: a Back button and the breadcrumb trail, then its sections on a plain white page.
 * Layout copied from the sub pages of lebanon-budget.vercel.app.
 */
export default function SectionPage({ page, children }) {
  const { translate } = useLanguage();

  return (
    <>
      <nav className="container crumbs" aria-label={translate(content.breadcrumb)}>
        <a className="crumbs-back" href={localHref('/')}>
          <span aria-hidden="true">
            <Arrow isBack />
          </span>{' '}
          <Translated text={content.back} />
        </a>
        <ol>
          <li>
            <a href={localHref('/')}>
              <Translated text={content.home} />
            </a>
          </li>
          <li aria-current="page">
            <Translated text={pageLabel(page)} />
          </li>
        </ol>
      </nav>
      <main className="sub-page">{children}</main>
    </>
  );
}
