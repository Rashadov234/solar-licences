import content from '../content/components/source-legend.json';
import Translated from './Translated.jsx';
import './SourceList.css';
import './SourceLegend.css';

/** Explains the dots shown beside the sources. */
export default function SourceLegend() {
  return (
    <div className="source-legend">
      <span className="source-legend-item">
        <i className="source-dot source-dot--official" />
        <Translated text={content.official} />
      </span>
      <span className="source-legend-item">
        <i className="source-dot" />
        <Translated text={content.media} />
      </span>
      <span className="source-legend-item">
        <i className="source-dot source-dot--missing" />
        <Translated text={content.missing} />
      </span>
    </div>
  );
}
