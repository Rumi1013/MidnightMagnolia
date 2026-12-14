import { PUBLIC_WORKSHOP_PRICE_NOTE, WORKSHOPS, WORKSHOP_INQUIRY_URL } from '../lib/workshops';
import styles from './WorkshopMenu.module.css';

export default function WorkshopMenu({ asPageHeading = false }) {
  const Heading = asPageHeading ? 'h1' : 'h2';
  return (
    <section id="workshops" className={`section section--linen ${styles.menu}`} aria-labelledby="workshop-menu-title">
      <div className="container">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>The workshop menu</p>
          <Heading id="workshop-menu-title">Four ways to make a memory.</Heading>
          <p>Guided workshops for Lowcountry teams, organizations, and community groups. Make something together and take home a keepsake.</p>
        </div>
        <div className={styles.grid}>
          {WORKSHOPS.map(({ id, name, format, description, pilot, proposedPublicPrice, publicPriceNote }) => (
            <article id={id} key={id} className={styles.card}>
              <div className={styles.heading}>
                <p className={styles.eyebrow}>{format}</p>
                {pilot && <span className={styles.pilot}>First planned pilot</span>}
              </div>
              <h3>{name}</h3>
              <p className={styles.description}>{description}</p>
              <p><strong>Proposed ${proposedPublicPrice} per person</strong> · materials included{publicPriceNote && <><br />{publicPriceNote}</>}</p>
            </article>
          ))}
        </div>
        <div className={styles.invitation}>
          <div>
            <h3>Bring a workshop to your group.</h3>
            <p>Everyday Pages is our first planned pilot. The other formats are in development. Share what you have in mind; an inquiry isn’t a reservation or payment. {PUBLIC_WORKSHOP_PRICE_NOTE}</p>
          </div>
          <a className="btn btn--primary" href={WORKSHOP_INQUIRY_URL}>Send a workshop inquiry</a>
        </div>
      </div>
    </section>
  );
}
