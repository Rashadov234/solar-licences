import content from '../content/sections/year-snapshot.json';
import eventData from '../data/events.json';
import site from '../data/site.json';
import { useYearPlayer } from '../hooks/useYearPlayer.js';
import { timelineYearHref } from '../navigation.js';
import Landscape from '../components/Landscape.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Translated from '../components/Translated.jsx';
import YearReadings from '../components/YearReadings.jsx';
import YearSlider from '../components/YearSlider.jsx';
import './YearSnapshot.css';

const { events: EVENTS, eventTypes: EVENT_TYPES } = eventData;
const { firstYear: FIRST_YEAR, lastYear: LAST_YEAR } = site.timeline;

/** The landscape, the figures and the events of the year chosen on the slider. */
export default function YearSnapshot() {
  const { year, isPlaying, selectYear, togglePlaying } = useYearPlayer(FIRST_YEAR, LAST_YEAR);
  const intro = (
    <p className="section-intro">
      <Translated text={content.intro} />
    </p>
  );

  return (
    <>
      <section className="container intro-section">
        <SectionHeader title={content.title} highlight={year} aside={intro} />
        <Landscape year={year} />
        <YearReadings year={year} />
        <p className="note cdn-note">
          <Translated text={content.cdnNote} />
        </p>
      </section>
      <YearSlider
        year={year}
        firstYear={FIRST_YEAR}
        lastYear={LAST_YEAR}
        isPlaying={isPlaying}
        onSelectYear={selectYear}
        onTogglePlaying={togglePlaying}
      />
      <section className="container intro-section">
        <SectionHeader title={content.eventsTitle} highlight={year} />
        <YearEvents year={year} />
      </section>
    </>
  );
}

function YearEvents({ year }) {
  const events = EVENTS.filter((event) => event.year === year);

  return (
    <div className="year-events" aria-live="polite">
      {events.length === 0 && (
        <p className="note">
          <Translated text={content.noEvents} />
        </p>
      )}
      {events.map((event) => (
        <a key={event.title.en} className="year-event" href={timelineYearHref(year)}>
          <i className="year-event-dot" style={{ background: EVENT_TYPES[event.type].color }} />
          <span>
            <Translated text={event.title} />
          </span>
        </a>
      ))}
    </div>
  );
}
