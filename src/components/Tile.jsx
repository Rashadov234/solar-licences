import './Tile.css';

/** Small box used in grids. */
export default function Tile({ title, isMissing = false, className = '', children }) {
  return (
    <div className={`tile ${isMissing ? 'tile--missing' : ''} ${className}`}>
      {title && <h3 className="tile-title">{title}</h3>}
      {children}
    </div>
  );
}

export function TileGrid({ children }) {
  return <div className="tile-grid">{children}</div>;
}
