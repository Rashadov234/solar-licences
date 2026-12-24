import Translated from './Translated.jsx';
import './FilterPills.css';

/** Row of filter buttons, one selected at a time. options: [{ id, label, color? }] */
export default function FilterPills({ options, selectedId, onSelect }) {
  return (
    <div className="filter-pills" role="group">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className="pill"
          aria-pressed={option.id === selectedId}
          onClick={() => onSelect(option.id)}
        >
          {option.color && <i className="pill-dot" style={{ background: option.color }} />}
          <Translated text={option.label} />
        </button>
      ))}
    </div>
  );
}
