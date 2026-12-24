import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import content from '../content/components/document-dialog.json';
import decisionData from '../data/decisions.json';
import { PDF_BASE_URL, SCAN_BASE_URL } from '../config.js';
import Translated from './Translated.jsx';
import './DocumentDialog.css';

const { decision: DECISION, close: CLOSE, originalPdf: ORIGINAL_PDF, statement: STATEMENT } = content;

/**
 * Full-screen viewer for a Cabinet decision, or for the 2022 press statement.
 * documentId: id of a decision in data/decisions.json, or "cabinet-statement-2022".
 */
export default function DocumentDialog({ documentId, onClose }) {
  const { translate } = useLanguage();
  const dialogRef = useRef(null);
  const decision = decisionData.decisions.find(({ id }) => id === documentId);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // The browser's Back button leaves the document.
  useEffect(() => {
    window.addEventListener('hashchange', onClose);
    return () => window.removeEventListener('hashchange', onClose);
  }, [onClose]);

  function closeOnBackdropClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="document-dialog"
      aria-labelledby="document-title"
      onCancel={onClose}
      onClick={closeOnBackdropClick}
    >
      <div className="document-header">
        <div className="document-heading">
          <h3 id="document-title" className="document-title">
            {decision ? (
              <>
                <Translated text={DECISION} /> <bdi dir="ltr">{decision.number}</bdi> ·{' '}
                <Translated text={decision.date} />
              </>
            ) : (
              <Translated text={STATEMENT.title} />
            )}
          </h3>
          <p className="document-summary">
            <Translated text={decision ? decision.summary : STATEMENT.note} />
          </p>
        </div>
        {decision && (
          <a
            className="button"
            href={`${PDF_BASE_URL}${decision.id}.pdf`}
            target="_blank"
            rel="noopener"
          >
            {translate(ORIGINAL_PDF)}
          </a>
        )}
        <button
          type="button"
          className="document-close"
          aria-label={translate(CLOSE)}
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <div className="document-pages" tabIndex={0}>
        {decision ? <DecisionPages decision={decision} /> : <CabinetStatement />}
      </div>
    </dialog>
  );
}

function DecisionPages({ decision }) {
  const { translate } = useLanguage();
  const pageNumbers = Array.from({ length: decision.pageCount }, (_, index) => index + 1);

  return pageNumbers.map((pageNumber) => (
    <img
      key={pageNumber}
      className="document-page"
      src={`${SCAN_BASE_URL}${decision.id}-${pageNumber}.jpg`}
      width="882"
      height="1244"
      alt={`${translate(DECISION)} ${decision.number}, ${pageNumber}/${decision.pageCount}`}
    />
  ));
}

/** The two passages of the 2022 statement that mention the licences, quoted in Arabic. */
function CabinetStatement() {
  const { isArabic } = useLanguage();

  return (
    <>
      {STATEMENT.quotes.map((quote) => (
        <blockquote key={quote} className="document-quote" dir="rtl" lang="ar">
          {quote}
        </blockquote>
      ))}
      {!isArabic && <blockquote className="document-quote">{STATEMENT.translation}</blockquote>}
    </>
  );
}
