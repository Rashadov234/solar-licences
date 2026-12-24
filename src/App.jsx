import { LanguageProvider } from './context/LanguageContext.jsx';
import { SelectedLicenceProvider } from './context/SelectedLicenceContext.jsx';
import { DocumentViewerProvider } from './context/DocumentViewerContext.jsx';
import TopStrip from './components/TopStrip.jsx';
import SectionNav from './components/SectionNav.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import YearSnapshot from './sections/YearSnapshot.jsx';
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

/** The whole page, from top to bottom. */
export default function App() {
  return (
    <LanguageProvider>
      <SelectedLicenceProvider>
        <DocumentViewerProvider>
          <TopStrip />
          <main>
            <Hero />
            <YearSnapshot />
            <Funnel />
            <KeyFigures />
            <SectionNav />
            <Timeline />
            <NameChanges />
            <Decisions />
            <MapAndCapacity />
            <Transfer />
            <Money />
            <MissingDocuments />
            <Sources />
          </main>
          <Footer />
        </DocumentViewerProvider>
      </SelectedLicenceProvider>
    </LanguageProvider>
  );
}
