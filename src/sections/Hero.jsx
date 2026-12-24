import content from '../content/sections/hero.json';
import pages from '../data/pages.json';
import { localHref, pageLabel } from '../navigation.js';
import Translated from '../components/Translated.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1 className="hero-title">
            <Translated text={content.title} />
          </h1>
        </div>
        {/* Cards that open the sub pages. page: a path in data/pages.json. */}
        <nav className="hero-shortcuts">
          {content.shortcuts.map((shortcut) => (
            <a
              key={shortcut.page}
              className="shortcut-card"
              href={localHref(shortcut.page)}
              style={{ '--card-color': shortcut.color }}
            >
              <b className="shortcut-title">
                <Translated text={pageLabel(pages.find(({ path }) => path === shortcut.page))} />
              </b>
              <span className="shortcut-caption">
                <Translated text={shortcut.caption} />
              </span>
              <span className="shortcut-open">
                <Translated text={content.openPage} />
              </span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
