import content from '../content/components/footer.json';
import Logo from './Logo.jsx';
import SourceLegend from './SourceLegend.jsx';
import Translated from './Translated.jsx';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo className="footer-logo" />
        <div>
          <p className="footer-credits">
            <Translated text={content.credits} />
          </p>
          <SourceLegend />
        </div>
      </div>
    </footer>
  );
}
