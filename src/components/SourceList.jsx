import strings from '../content/components/source-list.json';
import SOURCES from '../data/sources.json';
import { useDocumentViewer } from '../context/DocumentViewerContext.jsx';
import Translated from './Translated.jsx';
import './SourceList.css';

/**
 * Links to the sources behind a statement. ids: keys of data/sources.json.
 * isStacked: one source per line, separated by rules.
 */
export default function SourceList({ ids, isStacked = false }) {
  return (
    <div className={`source-list ${isStacked ? 'source-list--stacked' : ''}`}>
      {ids.map((id) => (
        <SourceItem key={id} source={SOURCES[id]} />
      ))}
    </div>
  );
}

const isPdf = (url) => new URL(url).pathname.toLowerCase().endsWith('.pdf');

/**
 * A source opens in the document viewer, on its own website, or not at all.
 * A PDF opens in the viewer too: its own file (pdf) if it has one, with url kept for the new-tab link.
 */
function SourceItem({ source }) {
  const { openDocument, openPdf } = useDocumentViewer();
  const isMedia = source.kind === 'media';
  const content = (
    <>
      <i className={`source-dot ${isMedia ? '' : 'source-dot--official'}`} />
      <span className="source-name">
        <Translated text={source.name} />
        {!source.documentId && !source.url && !source.pdf && (
          <>
            {' '}
            <Translated text={strings.copyHeld} />
          </>
        )}
      </span>
    </>
  );

  if (source.documentId) {
    return (
      <button
        type="button"
        className="source-item source-item--clickable"
        onClick={() => openDocument(source.documentId)}
      >
        {content}
      </button>
    );
  }
  if (source.pdf || (source.url && isPdf(source.url))) {
    return (
      <button
        type="button"
        className="source-item source-item--clickable"
        onClick={() => openPdf(source.pdf ?? source.url, source.name, source.url)}
      >
        {content}
      </button>
    );
  }
  if (source.url) {
    return (
      <a
        className="source-item source-item--clickable"
        href={source.url}
        target="_blank"
        rel="noopener"
      >
        {content}
      </a>
    );
  }
  return <span className="source-item">{content}</span>;
}
