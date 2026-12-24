import content from '../content/sections/money.json';
import BarComparison from '../components/BarComparison.jsx';
import Card, { CardColumns } from '../components/Card.jsx';
import PageSection from '../components/PageSection.jsx';
import SectionHeader, { SectionSubtitle } from '../components/SectionHeader.jsx';
import SourceList from '../components/SourceList.jsx';
import Translated from '../components/Translated.jsx';
import './Money.css';

export default function Money() {
  const { transferPrices, powerPrices, paidToState, possibleOutput } = content;

  return (
    <PageSection id="money" isTinted>
      <SectionHeader title={content.title} />
      <CardColumns>
        <MoneyCard content={transferPrices}>
          <BarComparison bars={transferPrices.bars} />
        </MoneyCard>
        <MoneyCard content={powerPrices}>
          <BarComparison bars={powerPrices.bars} />
        </MoneyCard>
        <MoneyCard content={paidToState} isMissing />
        <MoneyCard content={possibleOutput}>
          <div className="output-number">
            {possibleOutput.millionKwhPerYear}
            <small className="output-caption">
              <Translated text={possibleOutput.caption} />
            </small>
          </div>
        </MoneyCard>
      </CardColumns>
      <SectionSubtitle text={content.debateTitle} />
      <CardColumns>
        {content.arguments.map((argument) => (
          <MoneyCard key={argument.title.en} content={argument} />
        ))}
      </CardColumns>
    </PageSection>
  );
}

/** Title, optional figure, text, then sources. */
function MoneyCard({ content: card, isMissing, children }) {
  return (
    <Card title={<Translated text={card.title} />} isMissing={isMissing}>
      {children}
      <p>
        <Translated text={card.text} />
      </p>
      <SourceList ids={card.sources} />
    </Card>
  );
}
