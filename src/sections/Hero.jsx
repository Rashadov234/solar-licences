import content from '../content/sections/hero.json';
import { getSectionLabel } from '../text.js';
import { sectionHref } from '../navigation.js';
import Logo from '../components/Logo.jsx';
import Translated from '../components/Translated.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <div className="hero">
      <div className="container hero-inner">
        <div>
          <Logo className="hero-logo" />
          <h1 className="hero-title">
            <Translated text={content.title} />
          </h1>
          <p className="hero-intro">
            <Translated text={content.intro} />
          </p>
        </div>
        {/* Cards that jump to the three main sections. */}
        <div className="hero-shortcuts">
          {content.shortcuts.map((shortcut) => (
            <a
              key={shortcut.sectionId}
              className="shortcut-card"
              href={sectionHref(shortcut.sectionId)}
              style={{ '--card-color': shortcut.color }}
            >
              <span>
                <b className="shortcut-title">
                  <Translated text={getSectionLabel(shortcut.sectionId)} />
                </b>
                <small className="shortcut-caption">
                  <Translated text={shortcut.caption} />
                </small>
              </span>
              <span className="button shortcut-button">
                <Translated text={content.goToSection} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
