import { currentPage } from './navigation.js';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { SelectedLicenceProvider } from './context/SelectedLicenceContext.jsx';
import { DocumentViewerProvider } from './context/DocumentViewerContext.jsx';
import TopStrip from './components/TopStrip.jsx';
import SourceLegend from './components/SourceLegend.jsx';
import Footer from './components/Footer.jsx';
import SectionPage, { subPageTitle } from './pages/SectionPage.jsx';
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

/** Sections that can sit on a sub page. Which page holds which is set in data/pages.json. */
const SECTION_COMPONENTS = {
  timeline: Timeline,
  names: NameChanges,
  decisions: Decisions,
  map: MapAndCapacity,
  missing: MissingDocuments,
};

/** Explains the source dots, above the sections. */
function PageLegend() {
  return (
    <div className="container page-legend">
      <SourceLegend />
    </div>
  );
}

/** The main page, or a section's own page, chosen from the address. */
export default function App() {
  const page = currentPage();

  return (
    <LanguageProvider pageTitle={page ? subPageTitle(page) : undefined}>
      <SelectedLicenceProvider>
        <DocumentViewerProvider>
          <TopStrip />
          {page ? (
            <>
              <PageLegend />
              <main>
                <SectionPage>
                  {page.sections.map((sectionId) => {
                    const Section = SECTION_COMPONENTS[sectionId];
                    return <Section key={sectionId} />;
                  })}
                </SectionPage>
              </main>
            </>
          ) : (
            <main>
              <Hero />
              <Funnel />
              <KeyFigures />
              <PageLegend />
              <Transfer />
              <Money />
              <Sources />
            </main>
          )}
          <Footer />
        </DocumentViewerProvider>
      </SelectedLicenceProvider>
    </LanguageProvider>
  );
}
