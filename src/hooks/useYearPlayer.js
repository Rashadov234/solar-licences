import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';

const MILLISECONDS_PER_YEAR = 1400;

/** State of the year slider. It opens on the last year, and can play from first to last. */
export function useYearPlayer(firstYear, lastYear) {
  const { language } = useLanguage();
  const [year, setYear] = useState(lastYear);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    if (year === lastYear) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setYear(year + 1), MILLISECONDS_PER_YEAR);
    return () => clearTimeout(timer);
  }, [isPlaying, year, lastYear]);

  // Switching language pauses the player.
  useEffect(() => setIsPlaying(false), [language]);

  function selectYear(newYear) {
    setIsPlaying(false);
    setYear(newYear);
  }

  function togglePlaying() {
    if (!isPlaying && year === lastYear) setYear(firstYear);
    setIsPlaying(!isPlaying);
  }

  return { year, isPlaying, selectYear, togglePlaying };
}
