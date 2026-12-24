import { currentPageSection } from './navigation.js';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { SelectedLicenceProvider } from './context/SelectedLicenceContext.jsx';
import { DocumentViewerProvider } from './context/DocumentViewerContext.jsx';
import TopStrip from './components/TopStrip.jsx';
import SectionNav from './components/SectionNav.jsx';
import Footer from './components/Footer.jsx';
import SectionPage, { sectionPageTitle } from './pages/SectionPage.jsx';
import Hero from './sections/Hero.jsx';
import Funnel from './sections/Funnel.jsx';
import KeyFigures from './sections/KeyFigures.jsx';
import Timeline from './sections/Timeline.jsx';
import NameChanges from './sections/NameChanges.jsx';
import Decisions from './sections/Decisions.jsx';
import MapAndCapacity from './sections/MapAndCapacity.jsx';
import Transfer from './sections/Transfer.jsx';
import Money from './sections/Money.jsx';
import MissingDocuments from './sections/MissingDocuments.jsx';
import Sources from './sections/Sources.jsx';

/** Sections with a page of their own. Their paths are set in data/sections.json. */
const SECTION_PAGES = {
  timeline: Timeline,
  names: NameChanges,
};

/** The main page, or a section's own page, chosen from the address. */
export default function App() {
  const pageSection = currentPageSection();
  const PageContent = pageSection && SECTION_PAGES[pageSection.id];

  return (
    <LanguageProvider pageTitle={PageContent ? sectionPageTitle(pageSection.id) : undefined}>
      <SelectedLicenceProvider>
        <DocumentViewerProvider>
          <TopStrip />
          {PageContent ? (
            <>
              <SectionNav />
              <main>
                <SectionPage>
                  <PageContent />
                </SectionPage>
              </main>
            </>
          ) : (
            <main>
              <Hero />
              <Funnel />
              <KeyFigures />
              <SectionNav />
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
