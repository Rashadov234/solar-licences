import content from '../content/sections/decisions.json';
import decisionData from '../data/decisions.json';
import { useDocumentViewer } from '../context/DocumentViewerContext.jsx';
import { SCAN_BASE_URL } from '../config.js';
import { fill } from '../text.js';
import Arrow from '../components/Arrow.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { FrameLegend } from '../components/SourceLegend.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';
import './Decisions.css';

/** All the decisions, oldest first. The missing ones are recognised by their knownFrom field. */
const ALL_DECISIONS = [...decisionData.decisions, ...decisionData.missingDecisions].sort(
  (first, second) => new Date(first.date.en) - new Date(second.date.en),
);

/** showLegend: put the source legend above the decisions. */
export default function Decisions({ showLegend = false }) {
  return (
    <PageSection id="decisions">
      <SectionHeader title={content.title} intro={content.intro} />
      {showLegend && <FrameLegend />}
      <div className="decisions">
        {ALL_DECISIONS.map((decision) =>
          decision.knownFrom ? (
            <MissingDecisionCard key={decision.number} decision={decision} />
          ) : (
            <DecisionCard key={decision.number} decision={decision} />
          ),
        )}
      </div>
    </PageSection>
  );
}

function DecisionCard({ decision }) {
  const { openDocument } = useDocumentViewer();
  const readLabel = fill(content.readDecision, { pages: decision.pageCount });

  return (
    <button type="button" className="decision-card" onClick={() => openDocument(decision.id)}>
      <span className="decision-cover">
        <img
          className="decision-scan"
          src={`${SCAN_BASE_URL}${decision.id}-1.jpg`}
          alt=""
          loading="lazy"
        />
      </span>
      <span className="decision-text">
        <DecisionNumberAndDate decision={decision} />
        <b>
          <Translated text={decision.title} />
        </b>
        <span>
          <Translated text={decision.summary} />
        </span>
        <span className="decision-read">
          <Translated text={readLabel} /> <Arrow />
        </span>
      </span>
    </button>
  );
}

function MissingDecisionCard({ decision }) {
  return (
    <div className="decision-card decision-card--missing">
      <span className="decision-cover decision-cover--missing">
        <Translated text={content.notFound} />
      </span>
      <span className="decision-text">
        <DecisionNumberAndDate decision={decision} />
        <span>
          <Translated text={decision.summary} />
        </span>
        <small className="decision-small decision-known-from">
          <Translated text={content.knownFrom} />
        </small>
        <SourceList ids={[decision.knownFrom]} />
      </span>
    </div>
  );
}

function DecisionNumberAndDate({ decision }) {
  return (
    <>
      <span className="decision-number">
        <Translated text={content.decision} /> <bdi dir="ltr">{decision.number}</bdi>
      </span>
      <small className="decision-small">
        <Translated text={decision.date} />
      </small>
    </>
  );
}
