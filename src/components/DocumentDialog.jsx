import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import content from '../content/components/document-dialog.json';
import decisionData from '../data/decisions.json';
import { PDF_BASE_URL, SCAN_BASE_URL } from '../config.js';
import { fill } from '../text.js';
import Translated from './Translated.jsx';
import './DocumentDialog.css';

const { statement: STATEMENT } = content;

/** Width of the page, as a share of the viewing area. */
const ZOOM_LEVELS = [0.75, 1, 1.35, 1.8, 2.4];
const DEFAULT_ZOOM = 1;

/** Size of the scans in public/pages, so the page keeps its place while it loads. */
const SCAN_WIDTH = 882;
const SCAN_HEIGHT = 1244;

/**
 * Pop-up viewer for a Cabinet decision, or for the 2022 press statement.
 * A decision shows one scanned page at a time, with paging, zoom and thumbnails.
 * Its original PDF opens inside the same pop-up.
 * documentId: id of a decision in data/decisions.json, or "cabinet-statement-2022".
 * pdfUrl, pdfTitle: any other PDF, shown on its own.
 * newTabUrl: what the "open in a new tab" link opens. Defaults to the PDF itself.
 */
export default function DocumentDialog({
  documentId,
  pdfUrl: otherPdfUrl,
  pdfTitle,
  newTabUrl,
  onClose,
}) {
  const { translate } = useLanguage();
  const dialogRef = useRef(null);
  const decision = decisionData.decisions.find(({ id }) => id === documentId);
  const [isShowingPdf, setIsShowingPdf] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = '';
    };
  }, []);

  // The browser's Back button leaves the document.
  useEffect(() => {
    window.addEventListener('hashchange', onClose);
    return () => window.removeEventListener('hashchange', onClose);
  }, [onClose]);

  function closeOnBackdropClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  function cancel(event) {
    event.preventDefault(); // React removes the dialog itself.
    onClose();
  }

  const pdfUrl = decision ? `${PDF_BASE_URL}${decision.id}.pdf` : otherPdfUrl;

  return (
    <dialog
      ref={dialogRef}
      className="document-dialog"
      aria-label={translate(content.label)}
      onCancel={cancel}
      onClick={closeOnBackdropClick}
    >
      {otherPdfUrl && (
        <>
          <ViewerBar title={<Translated text={pdfTitle} />} onClose={onClose} />
          <iframe className="viewer-pdf" src={otherPdfUrl} title={translate(pdfTitle)} />
        </>
      )}
      {decision && (
        <DecisionViewer decision={decision} isShowingPdf={isShowingPdf} onClose={onClose} />
      )}
      {!decision && !otherPdfUrl && (
        <>
          <ViewerBar title={<Translated text={STATEMENT.title} />} onClose={onClose} />
          <div className="viewer-scroll">
            <p className="viewer-summary">
              <Translated text={STATEMENT.note} />
            </p>
            <CabinetStatement />
          </div>
        </>
      )}
      {pdfUrl && (
        <div className="viewer-footer">
          {decision && (
            <button
              type="button"
              className="viewer-footer-switch"
              onClick={() => setIsShowingPdf(!isShowingPdf)}
            >
              <Translated text={isShowingPdf ? content.scannedPages : content.originalPdf} />
            </button>
          )}
          <a className="viewer-footer-link" href={newTabUrl ?? pdfUrl} target="_blank" rel="noopener">
            <Translated text={content.openInNewTab} /> ↗
          </a>
        </div>
      )}
    </dialog>
  );
}

/** Top bar: title, then the controls passed in, then the close button. */
function ViewerBar({ title, summary, onClose, children }) {
  const { translate } = useLanguage();

  return (
    <div className="viewer-bar">
      <span className="viewer-title">
        {title}
        {summary && (
          <small className="viewer-bar-summary">
            <Translated text={summary} />
          </small>
        )}
      </span>
      {children}
      <button
        type="button"
        className="viewer-button"
        aria-label={translate(content.close)}
        autoFocus
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}

function DecisionViewer({ decision, isShowingPdf, onClose }) {
  const { translate, isArabic } = useLanguage();
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(DEFAULT_ZOOM);
  const [direction, setDirection] = useState(1); // 1 forward, -1 back: where the page slides in from
  const activeThumbnailRef = useRef(null);
  const pageCount = decision.pageCount;
  const pageNumber = pageIndex + 1;
  // In Arabic the pages turn the other way, so the arrows swap.
  const arrows = isArabic ? { previous: '›', next: '‹' } : { previous: '‹', next: '›' };

  function goToPage(index) {
    if (index < 0 || index >= pageCount) return;
    setDirection(index > pageIndex ? 1 : -1);
    setPageIndex(index);
  }

  useEffect(() => {
    activeThumbnailRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [pageIndex]);

  // The arrow keys turn the pages, in the reading direction.
  useEffect(() => {
    if (isShowingPdf) return undefined;
    const forwardKey = isArabic ? 'ArrowLeft' : 'ArrowRight';
    const backKey = isArabic ? 'ArrowRight' : 'ArrowLeft';
    function turnPage(event) {
      if (event.key === forwardKey) goToPage(pageIndex + 1);
      if (event.key === backKey) goToPage(pageIndex - 1);
    }
    document.addEventListener('keydown', turnPage);
    return () => document.removeEventListener('keydown', turnPage);
  });

  const title = (
    <>
      <Translated text={content.decision} /> <bdi dir="ltr">{decision.number}</bdi> ·{' '}
      <Translated text={decision.date} />
    </>
  );

  return (
    <>
      <ViewerBar title={title} summary={decision.summary} onClose={onClose}>
        {!isShowingPdf && (
          <>
            <button
              type="button"
              className="viewer-button"
              aria-label={translate(content.previousPage)}
              disabled={pageIndex === 0}
              onClick={() => goToPage(pageIndex - 1)}
            >
              {arrows.previous}
            </button>
            <span className="viewer-counter">
              <Translated text={fill(content.pageCounter, { page: pageNumber, pageCount })} />
            </span>
            <button
              type="button"
              className="viewer-button"
              aria-label={translate(content.nextPage)}
              disabled={pageIndex === pageCount - 1}
              onClick={() => goToPage(pageIndex + 1)}
            >
              {arrows.next}
            </button>
            <button
              type="button"
              className="viewer-button"
              aria-label={translate(content.zoomOut)}
              disabled={zoomIndex === 0}
              onClick={() => setZoomIndex(zoomIndex - 1)}
            >
              −
            </button>
            <button
              type="button"
              className="viewer-button"
              aria-label={translate(content.zoomIn)}
              disabled={zoomIndex === ZOOM_LEVELS.length - 1}
              onClick={() => setZoomIndex(zoomIndex + 1)}
            >
              +
            </button>
          </>
        )}
      </ViewerBar>

      {isShowingPdf ? (
        <iframe
          className="viewer-pdf"
          src={`${PDF_BASE_URL}${decision.id}.pdf`}
          title={`${translate(content.decision)} ${decision.number}`}
        />
      ) : (
        <>
          <div className="viewer-scroll" tabIndex={0}>
            <div
              key={pageNumber}
              className="viewer-page-wrap"
              style={{ '--direction': direction, width: `${ZOOM_LEVELS[zoomIndex] * 100}%` }}
            >
              <img
                className="viewer-page"
                src={`${SCAN_BASE_URL}${decision.id}-${pageNumber}.jpg`}
                width={SCAN_WIDTH}
                height={SCAN_HEIGHT}
                alt={`${translate(content.decision)} ${decision.number}, ${pageNumber}/${pageCount}`}
              />
            </div>
          </div>
          {pageCount > 1 && (
            <div className="viewer-thumbnails">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  ref={index === pageIndex ? activeThumbnailRef : undefined}
                  className="viewer-thumbnail"
                  aria-label={translate(fill(content.thumbnail, { page: index + 1 }))}
                  aria-current={index === pageIndex ? 'page' : undefined}
                  onClick={() => goToPage(index)}
                >
                  <img
                    src={`${SCAN_BASE_URL}${decision.id}-${index + 1}.jpg`}
                    alt=""
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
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
