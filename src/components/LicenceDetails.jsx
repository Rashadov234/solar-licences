import content from '../content/components/licence-details.json';
import licenceData from '../data/licences.json';
import programme from '../data/programme.json';
import REGIONS from '../data/regions.json';
import { fill } from '../text.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useSelectedLicence } from '../context/SelectedLicenceContext.jsx';
import Badge from './Badge.jsx';
import SourceList from './SourceList.jsx';
import Translated from './Translated.jsx';
import './Card.css';
import './FilterPills.css';
import './LicenceDetails.css';

const { licences: LICENCES, statuses: LICENCE_STATUSES, notPublished: NOT_PUBLISHED } = licenceData;
const { labels: LABELS, values: VALUES } = content;
const MEGAWATTS = programme.megawattsPerLicence;

/** Box beside the map: buttons 1 to 11, and everything we know about the selected licence. */
export default function LicenceDetails() {
  const { translate } = useLanguage();
  const { selectedLicenceId, selectLicence } = useSelectedLicence();
  const licence = LICENCES.find(({ id }) => id === selectedLicenceId);
  const status = LICENCE_STATUSES[licence.status];

  return (
    <div className="card licence-panel" id="licence-panel">
      <div className="licence-picker" role="group" aria-label={translate(content.chooseLicence)}>
        {LICENCES.map(({ id, originalName }) => (
          <button
            key={id}
            type="button"
            className="pill licence-picker-button"
            aria-label={`${id}. ${originalName}`}
            aria-pressed={id === selectedLicenceId}
            onClick={() => selectLicence(id)}
          >
            {id}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3 className="licence-name">
          <bdi>{licence.originalName}</bdi>
        </h3>
        <Badge text={status.label} tone={status.badgeTone} />
        <dl className="licence-facts">
          {getFacts(licence).map((fact) => (
            <Fact key={fact.label.en} {...fact} />
          ))}
        </dl>
        {licence.note && (
          <p className="note">
            <Translated text={licence.note} />
          </p>
        )}
        <SourceList ids={licence.sources} />
      </div>
    </div>
  );
}

/** One row of the table. Missing or unpublished (null) information is shown as a red badge. */
function Fact({ label, value, isMissing = false }) {
  return (
    <>
      <dt className="licence-fact-label">
        <Translated text={label} />
      </dt>
      <dd className="licence-fact-value">
        {isMissing || value == null ? (
          <Badge text={value ?? NOT_PUBLISHED} tone="red" />
        ) : (
          <Translated text={value} />
        )}
      </dd>
    </>
  );
}

function getFacts(licence) {
  const region = REGIONS[licence.region];
  const hasNoInformation = licence.status === 'no-information';

  return [
    { label: LABELS.region, value: region.name },
    {
      label: LABELS.capacity,
      value: fill(VALUES.capacity, {
        megawatts: MEGAWATTS,
        kilowatts: (MEGAWATTS * 1000).toLocaleString('en'),
      }),
    },
    {
      label: LABELS.holderToday,
      value: hasNoInformation
        ? fill(VALUES.holderAsFarAsWeKnow, { name: licence.originalName })
        : licence.currentHolder,
    },
    { label: LABELS.price, value: fill(VALUES.price, { price: region.pricePerKwh }) },
    { label: LABELS.termAndBuyer, value: VALUES.termAndBuyer },
    {
      label: LABELS.cabinetApproval,
      value: licence.cabinetApproval,
      isMissing: licence.cabinetApprovalMissing,
    },
    { label: LABELS.firstContract, value: VALUES.firstContract },
    {
      label: LABELS.newContract,
      value: licence.newContract,
      isMissing: licence.newContractMissing,
    },
    {
      label: LABELS.transferPrice,
      value: hasNoInformation ? VALUES.noKnownTransfer : licence.transferPrice,
    },
    { label: LABELS.site, value: licence.site },
  ];
}
