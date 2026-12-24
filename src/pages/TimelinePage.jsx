import content from '../content/pages/timeline.json';
import Arrow from '../components/Arrow.jsx';
import Translated from '../components/Translated.jsx';
import Timeline from '../sections/Timeline.jsx';
import './TimelinePage.css';

/** The timeline, on a page of its own. */
export default function TimelinePage() {
  return (
    <>
      <div className="container page-back">
        <a className="page-back-link" href="/">
          <Arrow isBack /> <Translated text={content.backToMain} />
        </a>
      </div>
      <Timeline />
    </>
  );
}
