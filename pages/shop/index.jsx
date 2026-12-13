import Image from 'next/image';
import Layout from '../../components/Layout';
import Link from 'next/link';
import styles from '../../styles/EditorialShop.module.css';
import { PAGE_ILLUSTRATIONS, PRODUCT_HERO_ART } from '../../lib/brandAssets';
import { URLS } from '../../lib/constants';
import {
  getShopProducts,
  formatProductPrice,
  getProductImageUrl,
  getProductPageUrl,
  stripHtml,
} from '../../lib/wix';

export async function getStaticProps() {
  const raw = await getShopProducts();
  const products = (raw || [])
    .filter((p) => p?.visible !== false)
    .map((p) => {
      const name = p.name || 'Untitled';
      const wixImg = getProductImageUrl(p);
      const hero = PRODUCT_HERO_ART[name];
      const image = wixImg || hero?.src || null;
      return {
        id: p._id,
        name,
        slug: p.slug || '',
        description: stripHtml(p.description, 240),
        price: formatProductPrice(p),
        image,
        imageAlt: hero?.alt || name,
        imagePosition: hero?.objectPosition || 'center',
        url: getProductPageUrl(p),
        ribbon: p.ribbon || null,
        inStock: p.stock?.inStock !== false,
      };
    });
  return {
    props: { products },
    revalidate: 300,
  };
}

const collections = [
  ['The Midnight Library', 'Books, reading accessories, and paper goods for time with a good story.'],
  ['The Curiosity Cabinet', 'Candles, botanicals, and small discoveries to give or keep.'],
  ['Roots & Rituals', 'Story-rich objects and keepsakes shaped around memory and tradition.'],
];

function productDestination(raw) {
  // Classic Wix product-page links on the Next.js domain have no route here.
  // Keep supporting a separately configured Wix storefront when it is available.
  if (!raw) return null;
  try {
    const url = new URL(raw, 'https://www.midnight-magnolia.com');
    const isMainSite = ['midnight-magnolia.com', 'www.midnight-magnolia.com'].includes(url.hostname);
    if (isMainSite && url.pathname.startsWith('/product-page/')) return null;
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function inquiryLink(name) {
  return `${URLS.email}?subject=${encodeURIComponent(`Midnight Magnolia shop inquiry: ${name}`)}`;
}

export default function Shop({ products }) {
  const hero = PAGE_ILLUSTRATIONS.shop;
  return (
    <Layout
      title="Books & Curiosities"
      description="Browse Midnight Magnolia’s journals, workbooks, and everyday goods. Explore the Books & Curiosities collections in development."
    >
      <div className={styles.shop}>
        <section className={styles.hero} aria-labelledby="shop-title">
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div>
              <p className={styles.kicker}>The Midnight Magnolia Shop</p>
              <h1 id="shop-title">Books &amp; <em>Curiosities</em></h1>
              <div className={styles.rule} aria-hidden="true"><span>☾</span></div>
              <p className={styles.lead}>Journals for the stories you carry, useful things for your everyday rituals, and thoughtful finds for the people you love.</p>
              <div className={styles.actions}>
                <a href="#shop-catalog" className={styles.button}>Browse the catalog</a>
                <a href="#shop-collections" className={`${styles.button} ${styles.outline}`}>Explore the collections</a>
              </div>
            </div>
            <figure className={styles.art}>
              <div className={styles.artFrame}>
                <Image src={hero.src} alt={hero.alt} fill priority sizes="(max-width: 730px) 90vw, 420px" style={{objectPosition: hero.objectPosition}} />
              </div>
              <figcaption>From the Midnight Magnolia illustration archive</figcaption>
            </figure>
          </div>
        </section>

        <section id="shop-catalog" className={styles.section} aria-labelledby="catalog-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>Browse</p>
            <h2 id="catalog-title">From the current catalog</h2>
            <p className={styles.lead}>Explore guided journals, creative workbooks, and practical everyday goods.</p>
            {products.some(p => !productDestination(p.url)) && <p className={styles.note}>Some items are inquiry-only right now. Use the item’s inquiry button to ask about availability before ordering.</p>}
            {products.length === 0 ? (
              <div className={styles.empty}>
                <h3>The catalog isn’t available right now.</h3>
                <p>Ask about a product or keepsake and tell us what you’re looking for.</p>
                <a className={styles.button} href={inquiryLink('Catalog')}>Ask about the shop</a>
              </div>
            ) : (
              <div className={styles.grid}>
                {products.map((p) => {
                  const url = productDestination(p.url);
                  return (
                    <article className={styles.product} key={p.id}>
                      {p.image && (
                        <div className={styles.productImage}>
                          <Image src={p.image} alt={p.imageAlt || p.name} fill
                            sizes="(max-width: 530px) 96vw, (max-width: 850px) 47vw, 364px"
                            style={{objectPosition: p.imagePosition}} />
                        </div>
                      )}
                      <div className={styles.productBody}>
                        {p.ribbon && <p className={styles.kicker}>{p.ribbon}</p>}
                        <h3>{p.name}</h3>
                        {p.description && <p>{p.description}</p>}
                        <div className={styles.productFoot}>
                          {p.price && <span className={styles.price} aria-label={`Catalog price ${p.price}`}>{p.price}</span>}
                          {url ? <a href={url} className={styles.button} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.name}`}>View product</a> :
                            <a href={inquiryLink(p.name)} className={styles.button} aria-label={`Ask about ${p.name}`}>Ask about this item</a>}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section id="shop-collections" className={`${styles.section} ${styles.collections}`} aria-labelledby="collections-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>☾ &nbsp; In development</p>
            <h2 id="collections-title">What we’re gathering next</h2>
            <p className={styles.lead}>The collections below are taking shape. They aren’t available to order yet.</p>
            <div className={styles.grid}>
              {collections.map(([name, copy]) => <article className={styles.collection} key={name}><h3>{name}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.bottom}`} aria-labelledby="gathering-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>Make a keepsake together</p>
            <h2 id="gathering-title">Looking for a group experience?</h2>
            <p>Explore guided journaling, recipe storytelling, stitching, and bookmaking for your group.</p>
            <Link href="/events#workshops" className={styles.button}>Explore workshops</Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
