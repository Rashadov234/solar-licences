import content from '../content/sections/transfer.json';
import NumberCircle from '../components/NumberCircle.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader, { SectionSubtitle } from '../components/SectionHeader.jsx';
import { FrameLegend } from '../components/SourceLegend.jsx';
import SourceList from '../components/SourceList.jsx';
import Tile, { TileGrid } from '../components/Tile.jsx';
import Translated from '../components/Translated.jsx';
import './Transfer.css';

/** Each step's example is what happened at that step for the Sibline licence. */
/** showLegend: put the source legend above the steps. */
export default function Transfer({ showLegend = false }) {
  return (
    <PageSection id="transfer">
      <SectionHeader
        title={content.title}
        intro={content.intro}
        aside={<SourceList ids={content.introSources} />}
      />
      {showLegend && <FrameLegend />}
      <div className="transfer-steps">
        {content.steps.map((step, index) => (
          <div key={step.title.en} className="tile transfer-step">
            <NumberCircle>{index + 1}</NumberCircle>
            <h3 className="tile-title">
              <Translated text={step.title} />
            </h3>
            <p>
              <Translated text={step.text} />
            </p>
            <b className="transfer-example">
              <Translated text={step.example} />
            </b>
            <SourceList ids={step.sources} />
          </div>
        ))}
      </div>
      <SectionSubtitle text={content.termsTitle} />
      <TileGrid>
        {content.terms.map(({ term, meaning }) => (
          <Tile key={term.en} title={<Translated text={term} />}>
            <p>
              <Translated text={meaning} />
            </p>
          </Tile>
        ))}
      </TileGrid>
    </PageSection>
  );
}
