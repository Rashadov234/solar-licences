import { useState } from 'react';
import content from '../content/sections/name-changes.json';
import licenceData from '../data/licences.json';
import Card from '../components/Card.jsx';
import { FrameLegend } from '../components/SourceLegend.jsx';
import FilterPills from '../components/FilterPills.jsx';
import LicenceHistory from '../components/LicenceHistory.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';
import './NameChanges.css';

const { licences: LICENCES } = licenceData;

/**
 * Whether a licence passes a filter. match: { field, equals } or { field, notEquals }.
 * A filter with no match shows every licence.
 */
function matches(licence, match) {
  if (!match) return true;
  const value = licence[match.field];
  if ('equals' in match) return value === match.equals;
  return value !== match.notEquals;
}

/** showLegend: put the source legend above the licences. */
export default function NameChanges({ showLegend = false }) {
  const [selectedFilterId, setSelectedFilterId] = useState(content.filters[0].id);
  const selectedFilter = content.filters.find((filter) => filter.id === selectedFilterId);

  return (
    <PageSection id="names" isTinted>
      <SectionHeader title={content.title} intro={content.intro} />
      <FilterPills
        options={content.filters}
        selectedId={selectedFilterId}
        onSelect={setSelectedFilterId}
      />
      {showLegend && <FrameLegend />}
      <div className="licence-histories">
        {LICENCES.filter((licence) => matches(licence, selectedFilter.match)).map((licence) => (
          <LicenceHistory key={licence.id} licence={licence} />
        ))}
      </div>
      <Card title={<Translated text={content.cdn.title} />} isMissing>
        <p className="cdn-text">
          <Translated text={content.cdn.text} />
        </p>
        <SourceList ids={content.cdn.sources} />
      </Card>
    </PageSection>
  );
}
