import content from '../content/sections/missing-documents.json';
import openQuestions from '../data/open-questions.json';
import { sectionHref } from '../navigation.js';
import Card, { CardColumns } from '../components/Card.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader, { SectionSubtitle } from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Tile, { TileGrid } from '../components/Tile.jsx';
import Translated from '../components/Translated.jsx';
import './MissingDocuments.css';

export default function MissingDocuments() {
  const decisionsLink = (
    <a className="button" href={sectionHref('decisions')}>
      <Translated text={content.missingDecisionsLink} />
    </a>
  );

  return (
    <PageSection id="missing">
      <SectionHeader title={content.title} intro={content.intro} aside={decisionsLink} />
      <TileGrid>
        {openQuestions.missingDocuments.map((document) => (
          <Tile key={document.title.en} title={<Translated text={document.title} />} isMissing>
            <p>
              <Translated text={document.question} />
            </p>
            <span className="note missing-document-holder">
              <Translated text={content.heldBy} />
              <Translated text={document.heldBy} />
            </span>
          </Tile>
        ))}
      </TileGrid>
      <SectionSubtitle text={content.disagreementsTitle} />
      <CardColumns>
        {openQuestions.sourceDisagreements.map((disagreement) => (
          <Card key={disagreement.title.en} title={<Translated text={disagreement.title} />}>
            <p>
              <Translated text={disagreement.text} />
            </p>
            <SourceList ids={disagreement.sources} />
          </Card>
        ))}
      </CardColumns>
    </PageSection>
  );
}
