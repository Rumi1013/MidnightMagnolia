import Link from 'next/link';
import Layout from '../components/Layout';
import WorkshopMenu from '../components/WorkshopMenu';

export default function Events() {
  return (
    <Layout title="Workshops & Gatherings" description="Explore four guided creative workshop formats from Midnight Magnolia, starting with the planned Everyday Pages journaling pilot. Inquire for your Lowcountry group.">
      <div className="books-home">
        <WorkshopMenu asPageHeading />
        <section className="section section--dusk" aria-labelledby="event-dates-title">
          <div className="container">
            <p className="hero__eyebrow">Magnolia Gatherings</p>
            <h2 id="event-dates-title">Make something worth keeping.</h2>
            <p className="home-body">We bring prompts, materials, and facilitation. You bring the people and a story, a moment, or just the curiosity to try something new. No experience is needed, and sharing is always optional.</p>
            <p className="home-body">Public workshop dates and tickets aren’t available yet. We’ll share the details when they’re confirmed.</p>
            <div className="hero__actions">
              <a href="#workshops" className="btn btn--primary">View the workshop menu</a>
              <Link href="/#collections" className="btn btn--ghost">Explore the collections</Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
