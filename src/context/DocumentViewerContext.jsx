import { createContext, useContext, useState } from 'react';
import DocumentDialog from '../components/DocumentDialog.jsx';

const DocumentViewerContext = createContext(null);

/**
 * Lets any component open a document in the pop-up viewer:
 * openDocument(documentId) for a Cabinet document, openPdf(url, title) for any other PDF.
 */
export function DocumentViewerProvider({ children }) {
  const [openedDocument, setOpenedDocument] = useState(null);
  const value = {
    openDocument: (documentId) => setOpenedDocument({ documentId }),
    openPdf: (pdfUrl, pdfTitle) => setOpenedDocument({ pdfUrl, pdfTitle }),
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
