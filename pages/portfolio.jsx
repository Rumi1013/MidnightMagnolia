import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import styles from '../styles/Portfolio.module.css';

const credentials = [
  ['Red Hat System Administration I', 'Red Hat Academy · RH124 · 40 hours of course attendance · October 2025'],
  ['Red Hat System Administration II', 'Red Hat Academy · RH134 · 40 hours of course attendance · November 2026'],
  ['AI Fundamentals', 'Google via Coursera · October 2026'],
  ['AI for Brainstorming and Planning', 'Google via Coursera · October 2026'],
  ['AI for Research and Insights', 'Google via Coursera · November 2026'],
  ['AI for Writing and Communicating', 'Google via Coursera · November 2026'],
  ['Foundations: Data, Data, Everywhere', 'Google via Coursera · October 2025'],
  ['Ask Questions to Make Data-Driven Decisions', 'Google via Coursera · December 2025'],
  ['Prepare Data for Exploration', 'Google via Coursera · August 2026'],
  ['Microenterprise Accelerator Program', 'Palmetto Goodwill · Eight-week program completion · November 2026'],
  ['Fundamentals of Tax Preparation', 'Jackson Hewitt · 15 federal tax continuing education credits · November 2026'],
];

export default function Portfolio() {
  return (
    <Layout title="Latisha Vincent-Waters | Professional Portfolio" description="Selected work in executive operations, information governance, and creative practice.">
      <div className={styles.portfolio}>
        <section className="hero" aria-labelledby="portfolio-title">
          <div className={`container ${styles.hero}`}>
            <div>
              <p className="hero__eyebrow">Founder &amp; professional portfolio</p>
              <h1 id="portfolio-title" className="hero__title">Latisha Vincent-Waters</h1>
              <p className="hero__subtitle">I organize complex work across teams, document what I learn, and build systems the next person can use. That connects my work in executive operations and information governance with the creative experiences I design through Midnight Magnolia.</p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#work">Explore my work</a>
                <a className="btn btn--outline" href="#experience">View experience</a>
                <a className="btn btn--outline" href="#credentials">See credentials</a>
              </div>
            </div>
            <Image className={styles.image} src="/portfolio/study-desk.webp" alt="An open notebook on a lamp-lit study desk" width={720} height={480} sizes="(max-width: 760px) 92vw, 44vw" priority />
          </div>
        </section>

        <section className="section section--linen" id="work" aria-labelledby="work-title">
          <div className="container">
            <h2 id="work-title">Selected work</h2>
            <div className="divider" />
            <div id="website-samples" className={styles.samples}>
              <h3>Website samples</h3>
              <div className={styles.cards}>
                <article className={styles.card}>
                  <h4>Black Liberation Fund</h4>
                  <p>A nonprofit website that brings the organization’s mission, programs, and ways to get involved into one public resource.</p>
                  <a href="https://legacytoliberation.wixsite.com/mysite-1">View the Black Liberation Fund website</a>
                </article>
                <article className={styles.card}>
                  <h4>Justice Weekend</h4>
                  <p>A website for the 2023 social justice conference. The original event site shows how the agenda, workshops, vendor information, and sponsorship materials were organized for visitors.</p>
                  <a href="https://bgconscious.wixsite.com/justiceweekend">View the Justice Weekend website</a>
                </article>
              </div>
            </div>
            <div className={styles.cards}>
              <article className={styles.card}>
                <h3>Statewide referral documentation</h3>
                <p>As a Justice Fellow, I developed a structured referral and documentation platform and organized guidance into consistent categories.</p>
                <Link href="/portfolio/statewide-documentation">Read the case study</Link>
              </article>
              <article className={styles.card}>
                <h3>Organizational records digitization</h3>
                <p>A case study about organizing institutional records and defining a consistent approach to classification and retrieval.</p>
                <Link href="/portfolio/records-digitization">Read the case study</Link>
              </article>
              <article className={styles.card}>
                <h3>Executive operations at Black Liberation Fund</h3>
                <p>I coordinated work across teams, prepared reports, and developed shared onboarding and recordkeeping practices for distributed staff and volunteers.</p>
                <Link href="/portfolio/program-onboarding">Read the onboarding case study</Link>
              </article>
              <article className={styles.card}>
                <h3>Public engagement and communications</h3>
                <p>Editorial review, event coordination, and the practices that keep information consistent across channels.</p>
                <Link href="/portfolio/communications-governance">Read the communications case study</Link>
              </article>
              <article className={styles.card}>
                <h3>Publication and digital production</h3>
                <p>Editorial layout and print production for community education.</p>
                <Link href="/portfolio/publication-design">Read about the production process</Link>
              </article>
              <article className={styles.card}>
                <h3>Everyday Pages workshop delivery plan</h3>
                <p>I designed a guided journaling experience and documented how to prepare and deliver it for a group.</p>
                <details>
                  <summary>View the operating plan excerpt</summary>
                  <p>Excerpt from the Midnight Magnolia operating plan. This is a planned delivery workflow.</p>
                  <ol>
                    <li>Agree on the format, supplies, partner and travel needs. Record the scope and seat count.</li>
                    <li>Confirm the booking before ordering materials. Count existing supplies and order the shortage.</li>
                    <li>Deliver accessible instructions, record attendance and obtain optional media permission.</li>
                    <li>Send follow-up, reconcile actual costs and record what to carry into the next session.</li>
                  </ol>
                </details>
              </article>
              <article className={styles.card}>
                <h3>Java grade calculator</h3>
                <p>I built a command-line program that models assignments and exams as separate classes. In a test with fictional data, it combined a 97.0 assignment score and a 90.0 exam score into a 95.6 (A).</p>
                <details>
                  <summary>See the sample calculation</summary>
                  <p>The program weights assignments at 80% and the final exam at 20%. The exam in this example had 20 questions, with two missed.</p>
                  <p><code>(97.0 × 0.80) + (90.0 × 0.20) = 95.6</code></p>
                </details>
              </article>
              <article className={styles.card}>
                <h3>Midnight Magnolia project tracker</h3>
                <p>I organized launch tasks in an Excel project plan with a Gantt view. The tracker gives me one place to review the schedule and see how work is spread across the launch.</p>
                <details>
                  <summary>See how I use the plan</summary>
                  <p>Set the task dates, scan the timeline for work that overlaps, then update the schedule as priorities change. The workbook contains 655 formulas. My review found no errors in the saved cell values.</p>
                </details>
              </article>
              <article className={styles.card} id="illustrated-journal">
                <h3>The Shadow Work Starter Kit</h3>
                <p>I wrote a 30-day guided journal for Midnight Magnolia. The publication pairs original illustrations with three sections that move from noticing patterns to reflecting on what to carry forward.</p>
                <details>
                  <summary>See the editorial structure</summary>
                  <p>Foundation covers days 1–10, Pattern covers days 11–20, and Return covers days 21–30. Each section has a clear starting point and a defined end.</p>
                </details>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--linen" id="technical-work" aria-labelledby="technical-work-title">
          <div className="container">
            <h2 id="technical-work-title">Technical coursework</h2>
            <div className="divider" />
            <div className={styles.cards}>
              <article className={styles.card}>
                <h3>Path of Light Yoga Studio</h3>
                <p>I worked on a five-page HTML and CSS site with shared navigation and layouts for different screen widths. In a source check, all 35 relative HTML references resolved.</p>
              </article>
              <article className={styles.card}>
                <h3>Python book and author list</h3>
                <p>I wrote a script that prompts for each book’s author and prints the completed list. A sample run returned all five title–author pairs.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="genealogy" aria-labelledby="genealogy-title">
          <div className={`container ${styles.narrow}`}>
            <h2 id="genealogy-title">Genealogy &amp; family archives</h2>
            <p>I’m interested in how family stories, records, and photographs help us understand where we come from. I trace people and places across documents, record where each detail comes from, and look for questions that family interviews can help answer.</p>
            <p>When I organize photographs, captions and dates help someone else understand what they’re looking at. That same attention to context carries into my work with organizational records.</p>
            <a className="btn btn--outline" href="#illustrated-journal">See my illustrated journal project</a>
          </div>
        </section>

        <section className="section section--linen" id="experience" aria-labelledby="resumes-title">
          <div className="container">
            <h2 id="resumes-title">Professional experience</h2>
            <div className="divider" />
            <div className={styles.cards}>
              <article className={styles.card}>
                <h3>Executive administration</h3>
                <p>Managed executive calendars across time zones, coordinated travel and expenses, prepared confidential board materials, and supported leadership and committee meetings.</p>
                <p>Tools include Microsoft Outlook, Excel, PowerPoint, and Google Workspace.</p>
              </article>
              <article className={styles.card}>
                <h3>Operations analysis</h3>
                <p>Standardized onboarding and recordkeeping, coordinated schedules and resources across teams, and prepared progress reports for leadership and funders.</p>
                <p>Experience includes nonprofit programs, education operations, and current tax preparation work with Jackson Hewitt (SGB Group).</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="credentials" aria-labelledby="credentials-title">
          <div className="container">
            <h2 id="credentials-title">Badges &amp; certificates</h2>
            <div className="divider" />
            <ul className={styles.credentials}>
              {credentials.map(([name, description]) => (
                <li key={name}>
                  <div>
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p>CompTIA Network+ exam preparation and cybersecurity coursework are in progress.</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
