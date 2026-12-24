import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import licenceData from '../data/licences.json';
import site from '../data/site.json';
import { SINGLE_COLUMN_MAX_WIDTH } from '../config.js';
import { licenceHref } from '../navigation.js';

const { licences: LICENCES } = licenceData;
const DEFAULT_LICENCE_ID = site.defaultLicenceId;
const LICENCE_HASH = /^#licence-(\d+)$/;

const SelectedLicenceContext = createContext(null);

/** "#licence-6" gives 6. Any other hash, or an unknown licence, gives null. */
function readLicenceIdFromHash() {
  const licenceId = Number(window.location.hash.match(LICENCE_HASH)?.[1]);
  return LICENCES.some((licence) => licence.id === licenceId) ? licenceId : null;
}

/** On small screens the details sit below the map, so the page scrolls to them instead. */
function scrollToMapSection() {
  const isSingleColumn = window.innerWidth <= SINGLE_COLUMN_MAX_WIDTH;
  document.getElementById(isSingleColumn ? 'licence-panel' : 'map').scrollIntoView();
}

/** Keeps the licence shown in the map section, and follows links such as #licence-6. */
export function SelectedLicenceProvider({ children }) {
  const [selectedLicenceId, setSelectedLicenceId] = useState(DEFAULT_LICENCE_ID);

  const followHash = useCallback(() => {
    const licenceId = readLicenceIdFromHash();
    if (licenceId) {
      setSelectedLicenceId(licenceId);
      scrollToMapSection();
    }
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [followHash]);

  // The browser looks for the anchor before React has drawn the page, so repeat it once on load.
  useEffect(() => {
    followHash();
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [followHash]);

  /**
   * Opens a licence from elsewhere: updates the address and scrolls to the map.
   * The map is on the main page, so from any other page this goes there.
   */
  function openLicence(licenceId) {
    if (!document.getElementById('map')) {
      window.location.href = licenceHref(licenceId);
      return;
    }
    const hash = `#licence-${licenceId}`;
    if (window.location.hash === hash) {
      followHash();
    } else {
      window.location.hash = hash; // triggers followHash
    }
  }

  /** Changes the licence from inside the map section, without touching the address. */
  function selectLicence(licenceId) {
    setSelectedLicenceId(licenceId);
  }

  /** Same as selectLicence, and brings the details into view on small screens. */
  function selectLicenceOnMap(licenceId) {
    selectLicence(licenceId);
    if (window.innerWidth <= SINGLE_COLUMN_MAX_WIDTH) scrollToMapSection();
  }

  const value = { selectedLicenceId, openLicence, selectLicence, selectLicenceOnMap };
  return (
    <SelectedLicenceContext.Provider value={value}>{children}</SelectedLicenceContext.Provider>
  );
}

export function useSelectedLicence() {
  return useContext(SelectedLicenceContext);
}
