import content from '../content/components/year-slider.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import './YearSlider.css';

const PLAY_ICON = 'M5 2l11 7-11 7z';
const PAUSE_ICON = 'M3 2h4v14H3zM11 2h4v14h-4z';

export default function YearSlider({
  year,
  firstYear,
  lastYear,
  isPlaying,
  onSelectYear,
  onTogglePlaying,
}) {
  const { translate } = useLanguage();
  const progress = ((year - firstYear) / (lastYear - firstYear)) * 100;

  return (
    <div className="year-slider">
      <div className="container year-slider-inner">
        <button
          type="button"
          className="play-button"
          aria-label={translate(content.playLabel)}
          onClick={onTogglePlaying}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="#fff" aria-hidden="true">
            <path d={isPlaying ? PAUSE_ICON : PLAY_ICON} />
          </svg>
        </button>
        <output className="year-slider-value">{year}</output>
        <input
          type="range"
          className="year-slider-range"
          min={firstYear}
          max={lastYear}
          value={year}
          aria-label={translate(content.yearLabel)}
          style={{ '--progress': `${progress}%` }}
          onChange={(event) => onSelectYear(Number(event.target.value))}
        />
      </div>
    </div>
  );
}
