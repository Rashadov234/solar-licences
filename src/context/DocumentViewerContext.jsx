import { createContext, useContext, useState } from 'react';
import DocumentDialog from '../components/DocumentDialog.jsx';

const DocumentViewerContext = createContext(null);

/**
 * Lets any component open a document in the pop-up viewer:
 * openDocument(documentId) for a Cabinet document, openPdf(url, title, newTabUrl) for any other PDF.
 * newTabUrl: what the "open in a new tab" link opens, if not the same PDF.
 */
export function DocumentViewerProvider({ children }) {
  const [openedDocument, setOpenedDocument] = useState(null);
  const value = {
    openDocument: (documentId) => setOpenedDocument({ documentId }),
    openPdf: (pdfUrl, pdfTitle, newTabUrl) => setOpenedDocument({ pdfUrl, pdfTitle, newTabUrl }),
  };

  return (
    <DocumentViewerContext.Provider value={value}>
      {children}
      {openedDocument && (
        <DocumentDialog {...openedDocument} onClose={() => setOpenedDocument(null)} />
      )}
    </DocumentViewerContext.Provider>
  );
}

export function useDocumentViewer() {
  return useContext(DocumentViewerContext);
}
