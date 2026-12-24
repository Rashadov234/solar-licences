import content from '../content/components/lebanon-map.json';
import licenceData from '../data/licences.json';
import mapData from '../data/lebanon-map.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useSelectedLicence } from '../context/SelectedLicenceContext.jsx';
import Translated from './Translated.jsx';
import './Card.css';
import './LebanonMap.css';

const { licences: LICENCES, statuses: LICENCE_STATUSES } = licenceData;
const { size: MAP_SIZE, markerPositions: MARKER_POSITIONS, regionShapes: REGION_SHAPES } = mapData;

/** An entry without a label uses its status label. The last one covers two statuses that look alike. */
const LEGEND = content.legend.map(({ status, label }) => ({
  status,
  label: label ?? LICENCE_STATUSES[status].label,
}));

const hasLicences = (regionId) => LICENCES.some((licence) => licence.region === regionId);

/** Map with one numbered marker per licence. A click on a region selects its first licence. */
export default function LebanonMap() {
  const { translate } = useLanguage();
  const { selectedLicenceId, selectLicenceOnMap } = useSelectedLicence();
  const selectedRegion = LICENCES.find((licence) => licence.id === selectedLicenceId).region;

  function selectFirstLicenceOf(regionId) {
    const firstLicence = LICENCES.find((licence) => licence.region === regionId);
    if (firstLicence) selectLicenceOnMap(firstLicence.id);
  }

  return (
    <div className="card">
      <svg
        className="lebanon-map"
        viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height}`}
        role="group"
        aria-label={translate(content.label)}
      >
        {Object.entries(REGION_SHAPES).map(([regionId, shape]) => {
          const classNames = [
            'map-region',
            regionId === selectedRegion && 'map-region--selected',
            !hasLicences(regionId) && 'map-region--no-licence',
          ];
          return (
            <path
              key={regionId}
              className={classNames.filter(Boolean).join(' ')}
              d={shape}
              onClick={() => selectFirstLicenceOf(regionId)}
            />
          );
        })}
        {LICENCES.map((licence) => (
          <Marker
            key={licence.id}
            licence={licence}
            isSelected={licence.id === selectedLicenceId}
            onSelect={() => selectLicenceOnMap(licence.id)}
          />
        ))}
      </svg>
      <div className="map-legend">
        {LEGEND.map(({ status, label }) => (
          <span key={status} className="map-legend-item">
            <i className={`map-legend-dot map-legend-dot--${status}`} />
            <Translated text={label} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Marker({ licence, isSelected, onSelect }) {
  const { x, y } = MARKER_POSITIONS[licence.id];
  const selectedClass = isSelected ? 'map-marker--selected' : '';

  function selectOnKeyPress(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  }

  return (
    <g
      className={`map-marker map-marker--${licence.status} ${selectedClass}`}
      tabIndex={0}
      role="button"
      aria-label={`${licence.id} ${licence.originalName}`}
      onClick={onSelect}
      onKeyDown={selectOnKeyPress}
    >
      <circle className="map-marker-circle" cx={x} cy={y} r="21" />
      <text className="map-marker-number" x={x} y={y + 6}>
        {licence.id}
      </text>
    </g>
  );
}
