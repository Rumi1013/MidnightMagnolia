import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import { PUBLIC_WORKSHOP_PRICE_NOTE, WORKSHOPS, WORKSHOP_INQUIRY_URL } from '../lib/workshops';
import { BRAND_ASSETS } from '../lib/brandAssets';
import s from '../styles/EditorialHome.module.css';

const art = (name) => `/brand/editorial/${name}.webp`;
const begins = [
  ['The Invitation', 'Begin with a thoughtful prompt, a question, or a family memory. Share only what you choose.'],
  ['Tactile Making', 'Work at your own pace with hands-on materials and supportive guidance.'],
  ['The Keepsake', 'Leave with something you made and a story you can return to or share.'],
];
const tools = [
  ['Printable kits', 'Journals & Storyboards', 'Guided pages, storytelling prompts, and scrapbooking kits to help you begin.'],
  ['Heritage templates', 'Interviews & Recipes', 'Question cards and recipe templates for recording stories in your own words.'],
  ['Host guides', 'Facilitator Toolkits', 'Session outlines and materials lists for people bringing groups together.'],
];
const shop = [
  ['The Midnight Library', 'Books, stationery, and reading accessories.'],
  ['The Curiosity Cabinet', 'Candles, botanicals, and thoughtful little finds.'],
  ['Roots & Rituals', 'Story-rich objects and keepsake ideas.'],
];
const audience = [
  ['Individuals & Friends', 'Book clubs, journaling circles, and friends looking for intentional time together.'],
  ['Families & Reunions', 'Families gathering to keep recipes, memories, and stories across generations.'],
  ['Organizations & Teams', 'Lowcountry libraries, community groups, and teams making space for shared reflection.'],
];
const gatherings = [
  ['Intimate Circles & Celebrations', 'Build a gathering around a birthday, a family story, or a simple reason to slow down together.'],
  ['Community & Workplace Connection', 'Bring guided storytelling and hands-on making to a library, team, or community group.'],
];

function Rule() {
  return <div className={s.rule} aria-hidden="true"><span>☾</span></div>;
}
function Picture({ name, alt, priority = false, className = '' }) {
  return (
    <div className={`${s.picture} ${className}`}>
      <Image src={art(name)} alt={alt} fill sizes="(max-width: 650px) 100vw, (max-width: 1100px) 50vw, 640px" priority={priority} />
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      fullTitle="Midnight Magnolia – Creative Experiences & Keepsakes"
      description="Guided creative workshops and keepsakes for Lowcountry groups. Explore four workshop formats and the first planned pilot, Everyday Pages."
    >
      <div className={s.home}>
        <section className={s.hero} aria-labelledby="home-title">
          <Image src={art('hero')} alt="" fill sizes="100vw" priority className={s.heroBackground} />
          <div className={`${s.wrap} ${s.heroLayout}`}>
            <div className={s.heroPanel}>
              <Image className={s.logo} src={BRAND_ASSETS.logo} alt="" width={96} height={96} />
              <p className={s.kicker}>☾ &nbsp; Creative Experiences &amp; Keepsakes</p>
              <h1 id="home-title">Midnight <em>Magnolia</em></h1>
              <Rule />
              <p className={s.lead}>Creative experiences and keepsakes for the moments worth remembering.</p>
              <p className={s.motto}>Finding magic in everyday life.<br />Create to remember. Remember to create.</p>
              <div className={s.actions}>
                <a className={s.button} href="#workshops">Explore experiences</a>
                <a className={`${s.button} ${s.outline}`} href={WORKSHOP_INQUIRY_URL}>Inquire for your group</a>
              </div>
            </div>
            <figure className={s.heroKeepsake}>
              <Picture name="trailer" alt="Illustration of the proposed Midnight Magnolia traveling boutique" priority />
              <figcaption>Midnight Magnolia on Wheels <span>Future mobile boutique concept</span></figcaption>
            </figure>
          </div>
        </section>

        <section className={s.section} aria-labelledby="philosophy">
          <div className={`${s.wrap} ${s.split}`}>
            <Picture name="philosophy" alt="Atmospheric Midnight Magnolia illustration" />
            <div>
              <p className={s.kicker}>Our philosophy</p>
              <h2 id="philosophy">Make room for a little everyday magic</h2>
              <p className={s.lead}>Midnight Magnolia brings people together through welcoming prompts, hands-on making, and stories gathered with care.</p>
              <p>We make room to slow down, notice what matters, and turn an everyday memory into something you can hold.</p>
              <a className={`${s.button} ${s.plain}`} href="#workshops">Explore the experiences</a>
            </div>
          </div>
        </section>

        <section id="workshops" className={s.section} aria-labelledby="workshop-menu-title">
          <div className={s.wrap}>
            <div className={s.center}>
              <p className={s.kicker}>☾ &nbsp; Signature offerings</p>
              <h2 id="workshop-menu-title">Four ways to gather, make, and remember</h2>
              <p className={s.lead}>Guided workshops for Lowcountry teams, families, and community groups.</p>
              <Rule />
            </div>
            <div className={`${s.grid} ${s.workshopGrid}`}>
              {WORKSHOPS.map(({ id, name, format, description, pilot, proposedPublicPrice, publicPriceNote }) => (
                <article key={id} id={id} className={s.workshop}>
                  <Picture name={id} alt="" />
                  <div className={s.cardBody}>
                    <p className={s.kicker}>{format}</p>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <p><strong>Proposed ${proposedPublicPrice} per person</strong> · materials included{publicPriceNote && <><br />{publicPriceNote}</>}</p>
                    {pilot && <p className={s.badge}>First planned pilot</p>}
                  </div>
                </article>
              ))}
            </div>
            <div className={s.menuFoot}>
              <p>Everyday Pages is our first planned pilot. The other three formats are in development. Public dates aren’t open yet. {PUBLIC_WORKSHOP_PRICE_NOTE} Inquiries only; no booking or payment.</p>
              <a className={s.button} href={WORKSHOP_INQUIRY_URL}>Send a workshop inquiry</a>
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.dark}`} aria-labelledby="process">
          <div className={s.wrap}>
            <p className={s.kicker}>☾ &nbsp; How it works</p>
            <h2 id="process">Every experience begins with an invitation</h2>
            <p className={s.lead}>Each gathering is shaped around the people, the purpose, and what they want to take home.</p>
            <Rule />
            <div className={`${s.grid} ${s.three}`}>
              {begins.map(([title, copy], index) => <article className={s.frame} key={title}><p className={s.kicker}>Phase 0{index + 1}</p><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="creative-tools">
          <div className={s.wrap}>
            <p className={s.kicker}>In development</p>
            <h2 id="creative-tools">Creative tools for the blank-page moments</h2>
            <div className={`${s.grid} ${s.three}`}>
              {tools.map(([kind, title, copy]) => <article className={s.paper} key={title}><p className={s.kicker}>{kind}</p><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section id="collections" className={`${s.section} ${s.dark}`} aria-labelledby="curiosities">
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <p className={s.kicker}>☾ &nbsp; Curated objects</p>
              <h2 id="curiosities">Books &amp; Curiosities</h2>
              <p>Selected products and personalized keepsakes are in development.</p>
              <Rule />
              <div className={s.shop}>
                {shop.map(([title, copy]) => <div className={s.frame} key={title}><h3>{title}</h3><p>{copy}</p></div>)}
              </div>
              <Link className={`${s.button} ${s.plain}`} href="/shop">Explore the shop</Link>
            </div>
            <Picture name="curiosities" alt="Midnight Magnolia editorial illustration" />
          </div>
        </section>

        <section className={s.section} aria-labelledby="community">
          <div className={s.wrap}>
            <div className={s.center}>
              <p className={s.kicker}>Community &amp; Partners</p>
              <h2 id="community">Made for readers, families, and thoughtful hosts</h2>
              <Rule />
            </div>
            <div className={`${s.grid} ${s.three}`}>
              {audience.map(([title, copy]) => <article className={s.workshop} key={title}><div className={s.cardBody}><h3>{title}</h3><p>{copy}</p></div></article>)}
            </div>
          </div>
        </section>

        <section id="gatherings" className={`${s.section} ${s.cream}`} aria-labelledby="gathering-title">
          <div className={s.wrap}>
            <p className={s.kicker}>Custom gatherings</p>
            <h2 id="gathering-title">A creative experience can meet people where they are</h2>
            <p className={s.lead}>Tell us about your group and the kind of memory you’d like to make. We’ll shape the prompts, materials, and keepsake around the gathering.</p>
            <div className={`${s.grid} ${s.two}`}>
              {gatherings.map(([title, copy], i) => <article className={s.frame} key={title}><p className={s.kicker}>Format 0{i + 1}</p><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section id="our-story" className={`${s.section} ${s.dark}`} aria-labelledby="road-title">
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <p className={s.kicker}>☾ &nbsp; Future concept</p>
              <h2 id="road-title">One day, the experience will travel</h2>
              <p className={s.lead}>Midnight Magnolia on Wheels is a long-term vision for a traveling boutique and place to make things together.</p>
              <p>We’re starting with hosted workshops. A mobile unit isn’t part of the pilot.</p>
              <a className={`${s.button} ${s.plain}`} href="#contact">Join the journey</a>
            </div>
            <Picture name="interior" alt="Concept rendering for the future Midnight Magnolia mobile boutique" />
          </div>
        </section>

        <section id="contact" className={s.section} aria-labelledby="invitation-title">
          <div className={`${s.wrap} ${s.center}`}>
            <p className={s.kicker}>☾ &nbsp; Let&apos;s create together</p>
            <h2 id="invitation-title">Bring a gathering to life</h2>
            <Rule />
            <p className={s.lead}>Have a journaling circle, family story project, or community gathering in mind? We’d love to hear what you want to make together.</p>
            <a href={WORKSHOP_INQUIRY_URL} className={s.button}>Send a workshop inquiry</a>
            <p className={s.small}>An inquiry doesn’t reserve a date or require payment.</p>
            <p className={s.textLinks}><Link href="/events">Events &amp; Gatherings</Link><Link href="/about">Meet Latisha</Link><Link href="/portfolio">Founder portfolio</Link></p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
