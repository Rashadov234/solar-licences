import timelinePage from './content/pages/timeline.json';
import { currentPath } from './navigation.js';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { SelectedLicenceProvider } from './context/SelectedLicenceContext.jsx';
import { DocumentViewerProvider } from './context/DocumentViewerContext.jsx';
import TopStrip from './components/TopStrip.jsx';
import SectionNav from './components/SectionNav.jsx';
import Footer from './components/Footer.jsx';
import TimelinePage from './pages/TimelinePage.jsx';
import YearSnapshot from './sections/YearSnapshot.jsx';
import Funnel from './sections/Funnel.jsx';
import KeyFigures from './sections/KeyFigures.jsx';
import NameChanges from './sections/NameChanges.jsx';
import Decisions from './sections/Decisions.jsx';
import MapAndCapacity from './sections/MapAndCapacity.jsx';
import Transfer from './sections/Transfer.jsx';
import Money from './sections/Money.jsx';
import MissingDocuments from './sections/MissingDocuments.jsx';
import Sources from './sections/Sources.jsx';

/** The site has two pages: the main page, and the timeline at /timeline. */
export default function App() {
  const isTimelinePage = currentPath() === '/timeline';

  return (
    <LanguageProvider pageTitle={isTimelinePage ? timelinePage.pageTitle : undefined}>
      <SelectedLicenceProvider>
        <DocumentViewerProvider>
          <TopStrip />
          {isTimelinePage ? (
            <>
              <SectionNav />
              <main>
                <TimelinePage />
              </main>
            </>
          ) : (
            <main>
              <YearSnapshot />
              <Funnel />
              <KeyFigures />
              <SectionNav />
              <NameChanges />
              <Decisions />
              <MapAndCapacity />
              <Transfer />
              <Money />
              <MissingDocuments />
              <Sources />
            </main>
          )}
          <Footer />
        </DocumentViewerProvider>
      </SelectedLicenceProvider>
    </LanguageProvider>
  );
}
