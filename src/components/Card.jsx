import './Card.css';

/** White box with a title. isMissing: dashed red look, for something we did not find. */
export default function Card({ title, isMissing = false, children }) {
  return (
    <div className={`card ${isMissing ? 'card--missing' : ''}`}>
      <h3 className="card-title">{title}</h3>
      {children}
    </div>
  );
}

/** Two cards per row, or one on small screens. */
export function CardColumns({ children }) {
  return <div className="card-columns">{children}</div>;
}
