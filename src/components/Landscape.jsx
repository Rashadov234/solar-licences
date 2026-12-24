import content from '../content/components/landscape.json';
import licenceData from '../data/licences.json';
import { useLanguage } from '../context/LanguageContext.jsx';
import LandscapePlot from './LandscapePlot.jsx';
import Translated from './Translated.jsx';
import './Landscape.css';

const { licences: LICENCES } = licenceData;

const HOUSES = [
  { x: 392, y: 160, width: 30, height: 24 },
  { x: 428, y: 166, width: 26, height: 20 },
  { x: 462, y: 158, width: 34, height: 26 },
  { x: 862, y: 162, width: 28, height: 22 },
  { x: 896, y: 156, width: 32, height: 26 },
];

/** Illustration with one plot per licence, drawn as it stood at the end of the given year. */
export default function Landscape({ year }) {
  const { translate } = useLanguage();

  return (
    <>
      <div className="landscape">
        <svg viewBox="0 0 1200 300" role="group" aria-label={translate(content.label)}>
          <Scenery />
          {LICENCES.map((licence, index) => (
            <LandscapePlot key={licence.id} licence={licence} index={index} year={year} />
          ))}
        </svg>
      </div>
      <div className="landscape-legend">
        {content.legend.map(({ swatch, label }) => (
          <span key={swatch} className="landscape-legend-item">
            <i className={`landscape-swatch landscape-swatch--${swatch}`} />
            <Translated text={label} />
          </span>
        ))}
      </div>
    </>
  );
}

function Scenery() {
  return (
    <>
      {/* Sun */}
      <circle cx="1040" cy="56" r="44" fill="#fdf0d0" />
      <circle cx="1040" cy="56" r="25" fill="#ffc53d" />

      {/* Clouds */}
      <path
        className="landscape-clouds"
        fill="#fff"
        d="M150 60a16 16 0 0130-8 20 20 0 0138 4 13 13 0 012 26h-66a13 13 0 01-4-22zM620 40a12 12 0 0123-6 15 15 0 0129 3 10 10 0 011 20h-50a10 10 0 01-3-17z"
      />

      {/* Far mountains, and the snow on their tops */}
      <path
        fill="#cbd9e5"
        d="M0 170L110 96 190 140 330 58 450 132 560 84 700 150 830 72 960 140 1080 98 1200 150V300H0z"
      />
      <path
        fill="#fff"
        d="M330 58l-44 26 22 4 18-10 20 14 22-10zM830 72l-38 23 20 3 16-9 18 12 20-9z"
      />

      {/* Near hills, with the village on them */}
      <path fill="#8fa8c0" d="M0 200Q120 140 260 178T540 160 820 176 1200 150V300H0z" />
      {HOUSES.map((house) => (
        <House key={house.x} {...house} />
      ))}

      {/* Dry ground, back and front */}
      <path fill="#e9d8ae" d="M0 214Q200 184 420 204T860 196 1200 206V300H0z" />
      <path fill="#f3e8cb" d="M0 262Q300 250 600 258T1200 254V300H0z" />
    </>
  );
}

function House({ x, y, width, height }) {
  const roofHalf = width / 2 + 4;

  return (
    <>
      <path fill="#f4f7fa" d={`M${x} ${y}h${width}v${height}h${-width}z`} />
      <path fill="#df8080" d={`M${x - 4} ${y}l${roofHalf} -12 ${roofHalf} 12z`} />
      <path fill="#50657f" d={`M${x + 5} ${y + 6}h5v6h-5zM${x + width - 10} ${y + 6}h5v6h-5z`} />
    </>
  );
}
