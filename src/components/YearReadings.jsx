import { LICENCE_COUNT, countsForYear } from '../licence-status.js';
import content from '../content/components/year-readings.json';
import { localHref } from '../navigation.js';
import Translated from './Translated.jsx';
import './YearReadings.css';

/** The figures under the landscape. countName: a key returned by countsForYear(). */

export default function YearReadings({ year }) {
  const counts = countsForYear(year);

  return (
    <div className="year-readings">
      {content.readings.map(({ countName, label, href }) => (
        <ReadingCard key={countName} label={label} href={localHref(href)} count={counts[countName]} />
      ))}
    </div>
  );
}

function ReadingCard({ label, href, count }) {
  return (
    <a className="reading-card" href={href}>
      <span className="reading-label">
        <Translated text={label} />
      </span>
      <b className="reading-value">
        {count} <small className="reading-total">/ {LICENCE_COUNT}</small>
      </b>
      <span className="reading-bar">
        <span className="reading-bar-fill" style={{ width: `${(count / LICENCE_COUNT) * 100}%` }} />
      </span>
    </a>
  );
}
