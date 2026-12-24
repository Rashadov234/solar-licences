import content from '../content/sections/map-and-capacity.json';
import licenceData from '../data/licences.json';
import programme from '../data/programme.json';
import REGIONS from '../data/regions.json';
import { fill } from '../text.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useSelectedLicence } from '../context/SelectedLicenceContext.jsx';
import LebanonMap from '../components/LebanonMap.jsx';
import LicenceDetails from '../components/LicenceDetails.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader, { SectionSubtitle } from '../components/SectionHeader.jsx';
import { FrameLegend } from '../components/SourceLegend.jsx';
import SourceList from '../components/SourceList.jsx';
import Tile, { TileGrid } from '../components/Tile.jsx';
import Translated from '../components/Translated.jsx';
import './MapAndCapacity.css';

const { licences: LICENCES } = licenceData;
const { megawattsPerLicence: MEGAWATTS_PER_LICENCE } = programme;

/** showLegend: put the source legend above the map. */
export default function MapAndCapacity({ showLegend = false }) {
  return (
    <PageSection id="map" isTinted>
      <SectionHeader title={content.title} intro={content.intro} />
      {showLegend && <FrameLegend />}
      <div className="map-layout">
        <LebanonMap />
        <LicenceDetails />
      </div>
      <SectionSubtitle text={content.regionsTitle} />
      <TileGrid>
        {Object.keys(REGIONS).map((regionId) => (
          <RegionTile key={regionId} regionId={regionId} />
        ))}
      </TileGrid>
      <SourceList ids={content.sources} />
    </PageSection>
  );
}

/** Total capacity of a region, with one block per licence. */
function RegionTile({ regionId }) {
  const { translate } = useLanguage();
  const { openLicence } = useSelectedLicence();
  const { name, pricePerKwh } = REGIONS[regionId];
  const licences = LICENCES.filter((licence) => licence.region === regionId);
  const price = fill(content.pricePerKwh, { price: pricePerKwh });

  return (
    <Tile title={<Translated text={name} />}>
      <div className="capacity-blocks">
        {licences.map((licence) => (
          <a
            key={licence.id}
            className="capacity-block"
            href={`#licence-${licence.id}`}
            aria-label={`${licence.originalName}, ${MEGAWATTS_PER_LICENCE} ${translate(content.megawatts)}`}
            onClick={(event) => {
              event.preventDefault();
              openLicence(licence.id);
            }}
          >
            {MEGAWATTS_PER_LICENCE}
          </a>
        ))}
      </div>
      <div className="tile-number">
        {licences.length * MEGAWATTS_PER_LICENCE}{' '}
        <small className="tile-number-unit">
          <Translated text={content.megawatts} />
        </small>
      </div>
      <p>
        <Translated text={price} />
      </p>
    </Tile>
  );
}
