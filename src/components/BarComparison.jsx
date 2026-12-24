import Translated from './Translated.jsx';
import './BarComparison.css';

/** Labelled bars, scaled to the largest value. bars: [{ label, value, valueLabel }] */
export default function BarComparison({ bars }) {
  const largestValue = Math.max(...bars.map((bar) => bar.value));

  return (
    <div className="bar-comparison">
      {bars.map((bar) => (
        <div key={bar.label.en} className="comparison-row">
          <div className="comparison-labels">
            <span>
              <Translated text={bar.label} />
            </span>
            <span>
              <Translated text={bar.valueLabel} />
            </span>
          </div>
          <div className="comparison-track">
            <div
              className="comparison-bar"
              style={{ width: `${(bar.value / largestValue) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
