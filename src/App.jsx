import Header from './components/Header';
import Hero from './components/Hero';
import Section from './components/Section';
import InfoCard from './components/InfoCard';
import Gallery from './components/Gallery';
import StitchDivider from './components/StitchDivider';
import Footer from './components/Footer';
import { shops, clubs, events, patterns, channels, collections, selling } from './data/content';

function CardGrid({ items }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <InfoCard key={item.name} item={item} />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <StitchDivider />
        <Section
          id="around-raleigh"
          kicker="The neighborhood yarn crawl"
          title="Around Raleigh"
          intro="Eight yarn shops within about half an hour of home — from Raleigh's grand dame to a 100-year-old house full of color in Wake Forest."
        >
          <CardGrid items={shops} />
        </Section>

        <StitchDivider />
        <Section
          id="stitch-together"
          kicker="Find your people"
          title="Stitch Together"
          intro="Guilds, knit nights, and stitch groups — because knitting is better with company, show-and-tell, and somebody who understands why you bought that skein."
        >
          <CardGrid items={clubs} />
        </Section>

        <StitchDivider />
        <Section
          id="calendar"
          kicker="Save the date"
          title="Mark the Calendar"
          intro="Fiber festivals, a statewide yarn shop-hop, and classes worth planning around."
        >
          <CardGrid items={events} />
        </Section>

        <StitchDivider />
        <Section
          id="projects"
          kicker="The queue"
          title="Project Ideas"
          intro="Ten patterns, every one of them free — from a first (or fifteenth) sweater to advanced colorwork and one very small Icelandic sweater for a keyring."
        >
          <CardGrid items={patterns} />
        </Section>

        <StitchDivider />
        <Section
          id="learn"
          kicker="Never stop learning"
          title="Learn & Watch"
          intro="The channels that answer every 'wait, how do I…?' and the free pattern libraries worth losing an afternoon in."
        >
          <CardGrid items={channels} />
          <h3 className="section-subhead">Pattern booklets &amp; free collections</h3>
          <CardGrid items={collections} />
        </Section>

        <StitchDivider />
        <Section
          id="her-needles"
          kicker="The good stuff"
          title="From Her Needles"
          intro="A gallery for finished pieces — sweaters, cowls, blankets, and everything else that comes off the needles. The frames are hung and waiting; photos arrive as the pieces do."
        >
          <Gallery />
        </Section>

        <StitchDivider />
        <Section
          id="someday-shop"
          kicker="No rush at all"
          title="Someday, a Shop"
          intro="For when the gift knitting turns into 'wait, people would pay for this…' — because they would. Four gentle routes to selling, here for whenever she's ready, and not a moment before."
        >
          <CardGrid items={selling} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
