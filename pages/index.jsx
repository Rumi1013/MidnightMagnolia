import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import { HOME_SPOTLIGHT, HOME_CTA_ART } from '../lib/brandAssets';
import WorkshopMenu from '../components/WorkshopMenu';
import { WORKSHOP_INQUIRY_URL } from '../lib/workshops';

const COLLECTIONS = [
  {
    id: 'midnight-library',
    title: 'The Midnight Library',
    description: 'For a little escape: curated books and literary gifts that invite you to linger, with beautiful paper goods for your reading ritual.',
    details: 'Books, bookmarks, reading notes, and journals.',
  },
  {
    id: 'curiosity-cabinet',
    title: 'The Curiosity Cabinet',
    description: 'For everyday wonder: candles, crystals, botanicals, and unusual finds, thoughtfully chosen for your shelf, desk, or gift box.',
    details: 'Candlelight, collected treasures, and thoughtful finishing touches.',
  },
  {
    id: 'keepsake-studio',
    title: 'The Keepsake Studio',
    description: 'For the stories you carry: personalized journals, recipe booklets, and memory books that turn meaningful moments into keepsakes.',
    details: 'Personal gifts shaped around your words, photographs, and memories.',
  },
  {
    id: 'magnolia-gatherings',
    title: 'Magnolia Gatherings',
    description: 'For time together: intimate literary gatherings, creative workshops, and gifting experiences with room to slow down and connect.',
    details: 'Portable pop-ups, private gift bars, and small creative gatherings.',
  },
];

export default function Home() {
  return (
    <Layout
      fullTitle="Midnight Magnolia – Creative Experiences & Keepsakes"
      description="Guided creative workshops and keepsakes for Lowcountry groups. Explore four workshop formats and inquire about the first planned pilot, Everyday Pages."
    >
      <div className="books-home">
        <section className="hero home-workshop-hero" aria-labelledby="home-title">
          <div className="container">
            <p className="hero__eyebrow">Midnight Magnolia · Creative Experiences &amp; Keepsakes</p>
            <h1 id="home-title" className="hero__title">Make something <em>worth keeping.</em></h1>
            <p className="hero__subtitle">
              Guided creative workshops for Lowcountry teams, organizations, and community groups. Take home a journal, a recipe story, or another keepsake you made yourself.
            </p>
            <div className="hero__actions">
              <a href="#workshops" className="btn btn--primary">Explore the four workshops</a>
              <a href={WORKSHOP_INQUIRY_URL} className="btn btn--outline">Inquire for your group</a>
            </div>
            <p className="home-launch-note">Everyday Pages is our first planned pilot. Public dates aren’t open yet.</p>
          </div>
        </section>

        <WorkshopMenu />

        <section id="collections" className="section section--linen" aria-labelledby="collections-title">
          <div className="container">
            <div className="home-section-intro">
              <h2 id="collections-title">Finding magic in everyday life.</h2>
              <p className="home-philosophy">Create to remember, remember to create.</p>
              <p>Four ways to find something meaningful: read, discover, remember, and gather. Explore The Midnight Library, The Curiosity Cabinet, The Keepsake Studio, and Magnolia Gatherings.</p>
            </div>
            <div className="collection-layout">
              <figure className="collection-art">
                <Image src={HOME_SPOTLIGHT.src} alt={HOME_SPOTLIGHT.alt} width={720} height={900} sizes="(max-width: 850px) 100vw, 35vw" />
                <figcaption>Original illustration from the Midnight Magnolia archive.</figcaption>
              </figure>
              <div className="collection-list">
                {COLLECTIONS.map(collection => (
                  <article id={collection.id} key={collection.id} className="collection-entry">
                    <h3>{collection.title}</h3>
                    <p>{collection.description}</p>
                    <p className="collection-detail">{collection.details}</p>
                    {collection.id === 'magnolia-gatherings' && <Link href="/events">Explore gathering plans</Link>}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="first-collection" className="section section--dusk" aria-labelledby="first-collection-title">
          <div className="container home-offer-layout">
            <div>
              <h2 id="first-collection-title">A gift that feels like them.</h2>
              <p className="home-body">Our shop is for readers, curious souls, and people who want to give something personal.</p>
              <p className="home-body">These are the first ideas we’re exploring. You’ll find books and curiosities alongside keepsakes made with a story in mind.</p>
              <Link href="/shop" className="btn btn--primary">Explore the shop</Link>
            </div>
            <dl className="home-offer-list">
              <div>
                <dt>The Magnolia Gift Edit</dt>
                <dd>A curated gift with a book or keepsake at its heart, coordinated curiosities, a personal note, and thoughtful wrapping.</dd>
              </div>
              <div>
                <dt>The Reader’s Edit</dt>
                <dd>A book matched to their tastes, a bookmark or paper good, a reading note, and a small curiosity tucked inside.</dd>
              </div>
              <div>
                <dt>An Heirloom Keepsake</dt>
                <dd>A memory journal, recipe booklet, or photo-and-story book, created from the moments you want to keep.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="gatherings" className="section section--linen" aria-labelledby="gatherings-title">
          <div className="container home-gathering-layout">
            <div>
              <h2 id="gatherings-title">Good stories. Small gatherings.</h2>
              <p className="home-body">Magnolia Gatherings makes room for a quiet page, a recipe with a story, a piece of handwork, or a scrapbook made together.</p>
              <p className="home-body">We’re starting with hosted workshops. A traveling shop is a longer-term goal.</p>
              <Link href="/events" className="btn btn--outline">Visit Events &amp; Gatherings</Link>
            </div>
            <aside className="gathering-note">
              <h3>Planning for a group?</h3>
              <p>Tell us who’s coming and what you’d like to make together.</p>
              <a href={WORKSHOP_INQUIRY_URL}>Send a workshop inquiry</a>
            </aside>
          </div>
        </section>

        <section id="our-story" className="section section--dark" aria-labelledby="road-title">
          <div className="container home-road-layout">
            <div>
              <h2 id="road-title">First, a gathering.<br /><em>More stories to come.</em></h2>
              <p className="home-body">Founded by Latisha Vincent-Waters, Midnight Magnolia is growing from a love of books, beautiful objects, and the stories we carry.</p>
              <p className="home-body">We’re starting with small creative gatherings and keepsakes you can make or give. Books and curiosities are still part of the shop, and a traveling shop is a longer-term dream.</p>
              <p className="home-philosophy">Create to remember, remember to create.</p>
              <Link href="/about" className="home-story-link">Meet Latisha</Link>
              <p><Link href="/portfolio" className="home-story-link">Explore Latisha’s portfolio</Link></p>
            </div>
            <Image src={HOME_CTA_ART.src} alt="Magnolia illustration from the Midnight Magnolia archive" width={640} height={640} sizes="(max-width: 850px) 100vw, 35vw" className="home-road-art" />
          </div>
        </section>

        <section className="section home-final-invitation" aria-labelledby="invitation-title">
          <div className="container">
            <h2 id="invitation-title">What could your group make together?</h2>
            <p>Tell us about the people you’re bringing together. We can help you find a workshop that fits.</p>
            <a href={WORKSHOP_INQUIRY_URL} className="btn btn--primary">Send a workshop inquiry</a>
          </div>
        </section>
      </div>
    </Layout>
  );
}
