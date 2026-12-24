import { useSelectedLicence } from '../context/SelectedLicenceContext.jsx';
import { hasNewContract, hasNewOwner, isLicensed, isUnderConstruction } from '../licence-status.js';
import './LandscapePlot.css';

const FIRST_PLOT_CENTER = 74;
const PLOT_SPACING = 105;
const PANEL_OFFSETS = [-26, -2, 22]; // left edge of the three panels, from the plot centre

/** One licence in the landscape: a sign with its number, three panels, and a crane if building. */
export default function LandscapePlot({ licence, index, year }) {
  const { openLicence } = useSelectedLicence();
  const center = FIRST_PLOT_CENTER + index * PLOT_SPACING;

  const classNames = [
    'plot',
    isLicensed(year) && 'plot--licensed',
    hasNewOwner(licence, year) && 'plot--new-owner',
    hasNewContract(licence, year) && 'plot--new-contract',
    isUnderConstruction(licence, year) && 'plot--under-construction',
  ];

  function openOnKeyPress(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLicence(licence.id);
    }
  }

  return (
    <g
      className={classNames.filter(Boolean).join(' ')}
      tabIndex={0}
      role="link"
      aria-label={`${licence.id}. ${licence.originalName}`}
      onClick={() => openLicence(licence.id)}
      onKeyDown={openOnKeyPress}
    >
      {/* Invisible area that makes the whole plot clickable */}
      <rect x={center - 48} y="176" width="100" height="112" fill="transparent" />
      {licence.status === 'under-construction' && <Crane center={center} />}
      <path d={`M${center - 32} 268h76`} stroke="#b99a5a" strokeWidth="2" />
      {PANEL_OFFSETS.map((offset) => (
        <SolarPanel key={offset} left={center + offset} />
      ))}
      <Sign center={center} number={licence.id} />
    </g>
  );
}

function SolarPanel({ left }) {
  return (
    <>
      <path className="plot-panel" d={`M${left + 6} 236h20l-6 24h-20z`} />
      <path className="plot-panel-grid" d={`M${left + 3} 248h20M${left + 16} 236l-6 24`} />
    </>
  );
}

function Sign({ center, number }) {
  return (
    <g className="plot-sign">
      <path d={`M${center - 32} 268v-62`} stroke="#1e3a5f" strokeWidth="2.5" />
      <rect className="plot-sign-board" x={center - 46} y="190" width="28" height="22" rx="4" />
      <text className="plot-sign-number" x={center - 32} y="206">
        {number}
      </text>
    </g>
  );
}

function Crane({ center }) {
  const tower = center + 34;

  return (
    <g className="plot-crane" stroke="#d98a00" strokeWidth="3" fill="none">
      <path
        d={`M${tower} 262V150M${center - 34} 156h86M${tower} 140l-60 16M${tower} 140l16 16M${tower} 140v16`}
      />
      <g className="plot-crane-load">
        <path d={`M${center - 26} 156v34`} strokeWidth="1.5" />
        <rect x={center - 34} y="190" width="16" height="9" fill="#d98a00" stroke="none" />
      </g>
    </g>
  );
}
