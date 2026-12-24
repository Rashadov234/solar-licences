import content from '../content/sections/funnel.json';
import FUNNEL_STAGES from '../data/funnel.json';
import { LICENCE_COUNT } from '../licence-status.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { FrameLegend } from '../components/SourceLegend.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';
import './Funnel.css';

const DOTS_PER_ROW = 14;
const DOT_SPACING = 10;

/** From 265 replies in 2017 to zero plants today. One dot is drawn per company, licence or plant. */
export default function Funnel({ showLegend = false }) {
  return (
    <section id="funnel" className="container intro-section">
      <SectionHeader title={content.title} intro={content.intro} />
      {showLegend && <FrameLegend />}
      <div className="funnel">
        {FUNNEL_STAGES.map((stage) => (
          <div key={stage.label.en} className="funnel-stage">
            <Dots count={stage.count} />
            <div className="funnel-stage-text">
              <b className="funnel-count">{stage.count}</b>
              <span className="funnel-label">
                <Translated text={stage.label} />
              </span>
              <small className="funnel-period">
                <Translated text={stage.period} />
              </small>
              <SourceList ids={[stage.source]} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Companies in teal, licences in navy, the plant being built in orange. */
function dotColor(count) {
  if (count > LICENCE_COUNT) return '#0c9fc1';
  return count === 1 ? '#f59e0b' : '#1e3a5f';
}

/** One dot per unit, stacked from the bottom up. Zero is shown as a single hollow dot. */
function Dots({ count }) {
  const { isArabic } = useLanguage();
  const rowCount = Math.max(1, Math.ceil(count / DOTS_PER_ROW));
  const width = DOTS_PER_ROW * DOT_SPACING;
  const height = rowCount * DOT_SPACING;

  function dotPosition(index) {
    const column = index % DOTS_PER_ROW;
    const row = Math.floor(index / DOTS_PER_ROW);
    const columnFromLeft = isArabic ? DOTS_PER_ROW - 1 - column : column;
    return {
      cx: (columnFromLeft + 0.5) * DOT_SPACING,
      cy: height - (row + 0.5) * DOT_SPACING,
    };
  }

  return (
    <svg className="funnel-dots" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {count === 0 && (
        <circle {...dotPosition(0)} r="3.6" fill="none" stroke="#df8080" strokeWidth="1.5" />
      )}
      {Array.from({ length: count }, (_, index) => (
        <circle key={index} {...dotPosition(index)} r="4.1" fill={dotColor(count)} />
      ))}
    </svg>
  );
}
