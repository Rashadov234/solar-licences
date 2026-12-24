import { useState } from 'react';
import content from '../content/sections/sources.json';
import SOURCES from '../data/sources.json';
import { fill } from '../text.js';
import Card, { CardColumns } from '../components/Card.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';
import './Sources.css';

const SOURCE_IDS = Object.keys(SOURCES);
const MEDIA_IDS = SOURCE_IDS.filter((id) => SOURCES[id].kind === 'media');
const OFFICIAL_IDS = SOURCE_IDS.filter((id) => SOURCES[id].kind !== 'media');

/** Every source, in two lists that stay hidden until the button opens them. */
export default function Sources() {
  const [isOpen, setIsOpen] = useState(false);
  const label = isOpen ? content.hide : fill(content.show, { count: SOURCE_IDS.length });

  return (
    <PageSection id="sources" isTinted>
      <SectionHeader title={content.title} intro={content.intro} />
      <button
        type="button"
        className="button sources-toggle"
        aria-expanded={isOpen}
        aria-controls="sources-lists"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Translated text={label} />
        <span className="sources-toggle-icon" aria-hidden="true" />
      </button>
      <div id="sources-lists" className="sources-lists" hidden={!isOpen}>
        <CardColumns>
          <Card title={<Translated text={content.official} />}>
            <SourceList ids={OFFICIAL_IDS} isStacked />
          </Card>
          <Card title={<Translated text={content.media} />}>
            <SourceList ids={MEDIA_IDS} isStacked />
          </Card>
        </CardColumns>
      </div>
    </PageSection>
  );
}
