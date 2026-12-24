import { useState } from 'react';
import content from '../content/sections/timeline.json';
import common from '../content/components/common.json';
import eventData from '../data/events.json';
import { fill } from '../text.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import Badge from '../components/Badge.jsx';
import { FrameLegend } from '../components/SourceLegend.jsx';
import FilterPills from '../components/FilterPills.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';
import './Timeline.css';

const { events: EVENTS, eventTypes: EVENT_TYPES } = eventData;

const ALL_EVENTS = 'all';
const FILTERS = [
  { id: ALL_EVENTS, label: content.allEvents },
  ...Object.entries(EVENT_TYPES).map(([id, type]) => ({
    id,
    label: type.label,
    color: type.color,
  })),
];

/** showLegend: put the source legend above the events. */
export default function Timeline({ showLegend = false }) {
  const [selectedType, setSelectedType] = useState(ALL_EVENTS);
  const visibleEvents = EVENTS.filter(
    (event) => selectedType === ALL_EVENTS || event.type === selectedType,
  );
  const years = [...new Set(visibleEvents.map((event) => event.year))];

  return (
    <PageSection id="timeline">
      <SectionHeader title={content.title} intro={content.intro} />
      <FilterPills options={FILTERS} selectedId={selectedType} onSelect={setSelectedType} />
      {showLegend && <FrameLegend />}
      <div className="timeline">
        {years.map((year) => (
          <TimelineYear
            key={year}
            year={year}
            events={visibleEvents.filter((event) => event.year === year)}
          />
        ))}
      </div>
    </PageSection>
  );
}

/** Arabic has its own forms for one, two, a few (3 to 10) and many. */
function formatEventCount(count, isArabic) {
  const forms = isArabic ? content.eventCount.ar : content.eventCount.en;
  let form;
  if (!isArabic) form = count === 1 ? forms.one : forms.other;
  else if (count === 1) form = forms.one;
  else if (count === 2) form = forms.two;
  else form = count > 10 ? forms.many : forms.few;
  return fill(form, { count });
}

function TimelineYear({ year, events }) {
  const { isArabic } = useLanguage();

  return (
    <div className="timeline-year" id={`year-${year}`}>
      <b className="timeline-year-number">
        {year}
        <small className="timeline-year-count">{formatEventCount(events.length, isArabic)}</small>
      </b>
      <div className="timeline-events">
        {events.map((event) => (
          <EventCard key={event.title.en} event={event} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event }) {
  return (
    <article className="event-card" style={{ '--card-color': EVENT_TYPES[event.type].color }}>
      <time className="event-date">
        <Translated text={event.date} />
      </time>
      <h3 className="event-title">
        <Translated text={event.title} />
      </h3>
      <p className="event-text">
        <Translated text={event.text} />
      </p>
      {event.officialTextMissing && <Badge text={common.textNotFound} tone="red" />}
      <SourceList ids={event.sources} />
    </article>
  );
}
