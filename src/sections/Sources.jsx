import content from '../content/sections/sources.json';
import SOURCES from '../data/sources.json';
import Card, { CardColumns } from '../components/Card.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';

const SOURCE_IDS = Object.keys(SOURCES);
const MEDIA_IDS = SOURCE_IDS.filter((id) => SOURCES[id].kind === 'media');
const OFFICIAL_IDS = SOURCE_IDS.filter((id) => SOURCES[id].kind !== 'media');

export default function Sources() {
  return (
    <PageSection id="sources" isTinted>
      <SectionHeader title={content.title} intro={content.intro} />
      <CardColumns>
        <Card title={<Translated text={content.official} />}>
          <SourceList ids={OFFICIAL_IDS} isStacked />
        </Card>
        <Card title={<Translated text={content.media} />}>
          <SourceList ids={MEDIA_IDS} isStacked />
        </Card>
      </CardColumns>
    </PageSection>
  );
}
