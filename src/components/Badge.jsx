import Translated from './Translated.jsx';
import './Badge.css';

/** Small label. tone: teal, orange, red or neutral. */
export default function Badge({ text, tone = 'teal' }) {
  return (
    <span className={`badge badge--${tone}`}>
      <Translated text={text} />
    </span>
  );
}
