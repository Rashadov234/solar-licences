import Translated from './Translated.jsx';
import './SectionHeader.css';

/**
 * Title of a section, with its introduction below.
 * highlight: optional text shown in the accent colour at the end of the title.
 * aside:     optional element shown at the other end of the row.
 */
export default function SectionHeader({ title, highlight, intro, aside }) {
  return (
    <div className="section-header">
      <div>
        <h2 className="section-title">
          <Translated text={title} />
          {highlight && <em className="section-title-highlight"> {highlight}</em>}
        </h2>
        {intro && (
          <p className="section-intro">
            <Translated text={intro} />
          </p>
        )}
      </div>
      {aside}
    </div>
  );
}

/** Title of a part inside a section. */
export function SectionSubtitle({ text }) {
  return (
    <h2 className="section-title section-title--sub">
      <Translated text={text} />
    </h2>
  );
}
