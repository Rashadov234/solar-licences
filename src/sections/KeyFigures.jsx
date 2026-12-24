import content from '../content/sections/key-figures.json';
import site from '../data/site.json';
import { DEADLINE } from '../config.js';
import { getSectionLabel } from '../text.js';
import { sectionHref } from '../navigation.js';
import { LICENCE_COUNT } from '../licence-status.js';
import Arrow from '../components/Arrow.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Tile, { TileGrid } from '../components/Tile.jsx';
import Translated from '../components/Translated.jsx';
import './KeyFigures.css';

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

function daysUntilDeadline() {
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  return Math.round((DEADLINE - startOfToday) / MILLISECONDS_PER_DAY);
}

export default function KeyFigures() {
  return (
    <section id="figures" className="container intro-section">
      <SectionHeader title={content.title} />
      <TileGrid>
        {content.figures.map((figure) => (
          <Tile key={figure.title.en} title={<Translated text={figure.title} />}>
            <LicenceIcons litCount={figure.count} />
            <div className="tile-number">
              {figure.count}{' '}
              <small className="tile-number-unit">
                <Translated text={content.outOfAll} />
              </small>
            </div>
            <SourceList ids={figure.sources} />
            <SectionLink sectionId={figure.linkedSection} />
          </Tile>
        ))}
        <DeadlineTile />
      </TileGrid>
    </section>
  );
}

function DeadlineTile() {
  const { deadline } = content;
  const daysLeft = daysUntilDeadline();
  const hasPassed = daysLeft <= 0;

  return (
    <Tile title={<Translated text={hasPassed ? deadline.passed : deadline.timeLeft} />}>
      <div className="tile-number deadline-number">
        {hasPassed ? (
          <bdi dir="ltr">{`${DEADLINE.getDate()}/${DEADLINE.getMonth() + 1}`}</bdi>
        ) : (
          <>
            {daysLeft}{' '}
            <small className="tile-number-unit">
              <Translated text={daysLeft === 1 ? deadline.day : deadline.days} />
            </small>
          </>
        )}
      </div>
      <p>
        <Translated text={deadline.note} />
      </p>
      <SourceList ids={site.deadlineSources} />
      <SectionLink sectionId={deadline.linkedSection} />
    </Tile>
  );
}

function SectionLink({ sectionId }) {
  return (
    <a className="key-figure-link" href={sectionHref(sectionId)}>
      <Translated text={getSectionLabel(sectionId)} /> <Arrow />
    </a>
  );
}

/** A row of solar panels, one per licence, with the first ones lit. */
function LicenceIcons({ litCount }) {
  return (
    <div className="licence-icons" aria-hidden="true">
      {Array.from({ length: LICENCE_COUNT }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className={`licence-icon ${index < litCount ? '' : 'licence-icon--off'}`}
        >
          <path fill="currentColor" d="M6 4h12l3 11H3zM11 16h2v3h3v2H8v-2h3z" />
          <path stroke="#fff" fill="none" d="M4.600 9.500h14.800M10 4l-1 11M14 4l1 11" />
        </svg>
      ))}
    </div>
  );
}
