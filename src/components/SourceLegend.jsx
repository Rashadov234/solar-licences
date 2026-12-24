import content from '../content/components/source-legend.json';
import Translated from './Translated.jsx';
import './SourceList.css';
import './SourceLegend.css';

/** The legend placed by a section directly above its content, below its title and filters. */
export function FrameLegend() {
  return (
    <div className="frame-legend">
      <SourceLegend />
    </div>
  );
}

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
