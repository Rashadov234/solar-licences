import licenceData from './data/licences.json';
import programme from './data/programme.json';

/** What was true of the licences at the end of a given year. */

const { licences: LICENCES } = licenceData;
const {
  licencesGrantedIn,
  firstContractsSignedIn,
  constructionStartedIn,
  // C.D.N signed a new contract, but its licence is unknown, so no licence carries it.
  cdnContractSignedIn,
} = programme.milestones;

export const LICENCE_COUNT = LICENCES.length;

export function isLicensed(year) {
  return year >= licencesGrantedIn;
}

export function hasNewOwner(licence, year) {
  return licence.ownerChangedIn <= year;
}

export function hasNewContract(licence, year) {
  return licence.newContractIn <= year;
}

export function isUnderConstruction(licence, year) {
  return licence.status === 'under-construction' && year >= constructionStartedIn;
}

export function countsForYear(year) {
  const count = (test) => LICENCES.filter((licence) => test(licence, year)).length;

  return {
    licencesGranted: isLicensed(year) ? LICENCE_COUNT : 0,
    firstContracts: year >= firstContractsSignedIn ? LICENCE_COUNT : 0,
    ownerChanges: count(hasNewOwner),
    newContracts: count(hasNewContract) + (year >= cdnContractSignedIn ? 1 : 0),
    underConstruction: count(isUnderConstruction),
    producingPower: 0,
  };
}
