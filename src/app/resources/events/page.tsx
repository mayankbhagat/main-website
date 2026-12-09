import Link from "next/link";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./Events.module.css";
import { SALESFORCE_AGENTIC_ITSM as event } from "./data";

export default function EventsPage() {
  const venue = `${event.venueName}, ${event.venueAddress.replace("The Capital, ", "")}, ${event.city}`;

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Page intro */}
        <section className={styles.intro}>
          <div className={styles.container}>
            <p className={styles.eyebrow}>Resources · Events</p>
            <h1 className={styles.pageTitle}>Events</h1>
            <p className={styles.pageLead}>
              Executive roundtables and working sessions where enterprise technology leaders compare notes on platforms,
              AI and service operations.
            </p>
          </div>
        </section>

        {/* Past events: one large tile per event */}
        <section className={styles.container} aria-labelledby="past-events-title">
          <h2 id="past-events-title" className={styles.sectionTitle}>Past Events</h2>

          <article className={styles.eventTile} aria-labelledby="event-title">
            <div className={styles.banner}>
              <p className={styles.bannerKicker}>
                <span>{event.partner}</span>
                <span className={styles.sep} aria-hidden="true">|</span>
                <span>{event.series}</span>
                <span className={styles.doneBadge}>Completed</span>
              </p>
              <h3 id="event-title" className={styles.bannerTitle}>{event.title}</h3>
              <dl className={styles.bannerFacts}>
                <div>
                  <dt>Date</dt>
                  <dd>
                    <time dateTime={event.startDate}>{event.dateLabel}</time> • {event.timeLabel}
                  </dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>{venue}</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>{event.format}</dd>
                </div>
              </dl>
            </div>

            <div className={styles.split}>
              <div className={styles.panel}>
                <h4 className={styles.panelTitle}>Who Attended</h4>
                <ul className={styles.audienceList}>
                  {event.audience.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className={`${styles.panel} ${styles.panelTinted}`}>
                <h4 className={styles.panelTitle}>Hosted By</h4>
                {event.hosts.map((h) => (
                  <div key={h.name} className={styles.host}>
                    <h5>
                      {h.name}
                      {h.role ? <span> ({h.role})</span> : null}
                    </h5>
                    <p>{h.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        {/* Host an event / enquiries */}
        <section className={`${styles.container} ${styles.section}`} aria-labelledby="host-title">
          <div className={styles.hostCta}>
            <div>
              <h2 id="host-title" className={styles.hostCtaTitle}>Want to host an event with Hadron?</h2>
              <p className={styles.hostCtaText}>
                Planning a roundtable, workshop or partner session, or have a question about our events? Get in touch
                and our team will get back to you.
              </p>
            </div>
            <Link href="/contact" className={styles.bannerCta}>Contact Us →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
