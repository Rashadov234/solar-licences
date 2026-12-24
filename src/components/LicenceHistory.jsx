import { Fragment } from 'react';
import content from '../content/components/licence-history.json';
import common from '../content/components/common.json';
import licenceData from '../data/licences.json';
import { useSelectedLicence } from '../context/SelectedLicenceContext.jsx';
import { licenceHref } from '../navigation.js';
import Arrow from './Arrow.jsx';
import Badge from './Badge.jsx';
import NumberCircle from './NumberCircle.jsx';
import SourceList from './SourceList.jsx';
import Translated from './Translated.jsx';
import './Card.css';
import './LicenceHistory.css';

const { statuses: LICENCE_STATUSES } = licenceData;

/** One licence, with everyone who held it from the original consortium to today. */
export default function LicenceHistory({ licence }) {
  const { openLicence } = useSelectedLicence();
  const status = LICENCE_STATUSES[licence.status];

  function openDetails(event) {
    event.preventDefault();
    openLicence(licence.id);
  }

  return (
    <article className="card licence-history">
      <div className="licence-history-header">
        <NumberCircle>{licence.id}</NumberCircle>
        <h3 className="licence-history-name">
          <bdi>{licence.originalName}</bdi>
        </h3>
        <Badge text={status.label} tone={status.badgeTone} />
        <a className="licence-history-link" href={licenceHref(licence.id)} onClick={openDetails}>
          <Translated text={content.fullDetails} />
          &nbsp;
          <Arrow />
        </a>
      </div>
      <div className="ownership-steps">
        {licence.ownershipSteps.map((step, index) => (
          <Fragment key={step.when.en}>
            {index > 0 && <span className="ownership-arrow" aria-hidden="true" />}
            <OwnershipStep
              step={step}
              isLatest={index > 0 && index === licence.ownershipSteps.length - 1}
              originalShareholders={getOriginalShareholders(licence)}
            />
          </Fragment>
        ))}
      </div>
      {licence.status === 'no-information' && <HistoryNote text={content.noInformation} />}
      {licence.note && <HistoryNote text={licence.note} />}
      <SourceList ids={licence.sources} />
    </article>
  );
}

function getOriginalShareholders(licence) {
  const firstStepShareholders = licence.ownershipSteps[0].shareholders ?? [];
  return licence.originalShareholders ?? firstStepShareholders.map(({ name }) => name);
}

function HistoryNote({ text }) {
  return (
    <p className="note licence-history-note">
      <Translated text={text} />
    </p>
  );
}

function OwnershipStep({ step, isLatest, originalShareholders }) {
  const classNames = [
    'ownership-step',
    isLatest && 'ownership-step--latest',
    step.officialTextMissing && 'ownership-step--missing',
  ];

  return (
    <div className={classNames.filter(Boolean).join(' ')}>
      <small className="ownership-when">
        <Translated text={step.when} />
      </small>
      <strong className="ownership-holder">
        <Translated text={step.name} />
      </strong>
      {step.shareholders && (
        <Shareholders
          shareholders={step.shareholders.map((shareholder) => ({
            ...shareholder,
            isNew: !originalShareholders.includes(shareholder.name),
          }))}
        />
      )}
      {step.officialTextMissing && <Badge text={common.textNotFound} tone="red" />}
      {step.sharesNotPublished && (
        <small className="ownership-when">
          <Translated text={content.sharesNotPublished} />
        </small>
      )}
      {step.source && <SourceList ids={[step.source]} />}
    </div>
  );
}

/** The shares as a bar, then as a list. New shareholders are light blue. */
function Shareholders({ shareholders }) {
  return (
    <>
      <div className="share-bar" aria-hidden="true">
        {shareholders.map(({ name, percent, isNew }) => (
          <i
            key={name.en ?? name}
            className={isNew ? 'share-bar-part share-bar-part--new' : 'share-bar-part'}
            style={{ width: `${percent}%` }}
          />
        ))}
      </div>
      <ul className="shareholders">
        {shareholders.map(({ name, percent, isNew }) => (
          <li key={name.en ?? name} className="shareholder">
            <span className={isNew ? 'shareholder-name--new' : ''}>
              <Translated text={name} />
            </span>
            <bdi>{percent}%</bdi>
          </li>
        ))}
      </ul>
    </>
  );
}
