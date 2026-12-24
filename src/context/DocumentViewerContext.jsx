import { createContext, useContext, useState } from 'react';
import DocumentDialog from '../components/DocumentDialog.jsx';

const DocumentViewerContext = createContext(null);

/** Lets any component open a Cabinet document in the dialog, with openDocument(documentId). */
export function DocumentViewerProvider({ children }) {
  const [openDocumentId, setOpenDocumentId] = useState(null);

  return (
    <DocumentViewerContext.Provider value={{ openDocument: setOpenDocumentId }}>
      {children}
      {openDocumentId && (
        <DocumentDialog documentId={openDocumentId} onClose={() => setOpenDocumentId(null)} />
      )}
    </DocumentViewerContext.Provider>
  );
}

export function useDocumentViewer() {
  return useContext(DocumentViewerContext);
}
