import './PageSection.css';

/** One main section of the page. The id comes from data/sections.json. */
export default function PageSection({ id, isTinted = false, children }) {
  return (
    <section id={id} className={`page-section ${isTinted ? 'page-section--tinted' : ''}`}>
      <div className="container">{children}</div>
    </section>
  );
}
