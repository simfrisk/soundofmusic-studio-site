import Image from "next/image";
import {
  analogProphetReleases,
  credits,
  featuredWork,
  inspirationNotes,
  services,
  stats,
} from "@/data/site-content";

const mailtoLink = "mailto:info@soundofmusic.se";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero__media">
          <Image
            src="/images/studio-wide.jpg"
            alt="Studio equipment at Sound Of Music in Stockholm."
            fill
            priority
            className="hero__image"
          />
        </div>
        <div className="hero__veil" />
        <div className="hero__content">
          <p className="eyebrow">Stockholm studio production since 1994</p>
          <h1>Sound Of Music, rebuilt around the work that matters.</h1>
          <p className="hero__lede">
            Torbjorn &quot;Toby&quot; Frisk produces music, TV and film audio,
            streaming, podcasts, audio books, education, and original ambient
            releases with a calm, people-first way of working.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="button button--solid">
              Start a project
            </a>
            <a href="#work" className="button button--ghost">
              Explore selected work
            </a>
          </div>
          <div className="hero__quote">
            <span>Fair game is our business, you can trust us.</span>
          </div>
        </div>
      </section>

      <section className="stats-band">
        {stats.map((item) => (
          <article key={item.label} className="stat-card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="section section--split">
        <div className="section-copy">
          <p className="eyebrow">Who he is</p>
          <h2>A long-view producer with one foot in craft and one in story.</h2>
          <p>
            Sound Of Music was established in Stockholm in 1994. The studio has
            grown into a flexible production practice spanning artist work,
            documentaries, children&apos;s programming, church media, streaming,
            spoken word, and education.
          </p>
          <p>
            The thread running through the work is simple: good sound, good
            relationships, and a willingness to meet projects at their real
            scale, whether that means a private demo or a larger commercial
            production.
          </p>
        </div>
        <div className="portrait-card">
          <div className="portrait-card__image">
            <Image
              src="/images/toby-sam.jpg"
              alt="Toby Frisk in the studio."
              fill
              className="portrait-card__photo"
            />
          </div>
          <div className="portrait-card__body">
            <p className="eyebrow">Sound Of Music</p>
            <h3>Torbjorn &quot;Toby&quot; Frisk</h3>
            <p>
              Producer, arranger, keyboard player, audio engineer, educator, and
              the driving force behind Sound Of Music and Analog Prophet.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>A cleaner way to understand the studio.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="section section--panel">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Recent production highlights and ongoing collaborations.</h2>
        </div>
        <div className="timeline">
          {featuredWork.map((item) => (
            <article key={item.title} className="timeline-card">
              <span className="timeline-card__year">{item.year}</span>
              <div>
                <p className="timeline-card__category">{item.category}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--split section--reverse">
        <div className="release-panel">
          <div className="release-panel__banner">
            <Image
              src="/images/analog-prophet-banner.jpg"
              alt="Analog Prophet studio image."
              fill
              className="release-panel__banner-image"
            />
          </div>
          <div className="release-panel__content">
            <p className="eyebrow">Analog Prophet</p>
            <h2>Original ambient music with an ethnic edge.</h2>
            <p>
              Beyond client work, Toby also releases atmospheric electronic music
              under the artist name Analog Prophet. The music leans meditative,
              textured, and cinematic.
            </p>
          </div>
        </div>
        <div className="release-grid">
          {analogProphetReleases.map((release) => (
            <article key={release.title} className="release-card">
              <div className="release-card__art">
                <Image
                  src={release.image}
                  alt={`${release.title} cover art.`}
                  fill
                  className="release-card__image"
                />
              </div>
              <h3>{release.title}</h3>
              <p>{release.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Credits</p>
          <h2>Experience that stretches across broadcast, music, and media.</h2>
        </div>
        <div className="credit-grid">
          <article className="credit-card">
            <h3>TV channels</h3>
            <ul>
              {credits.tvChannels.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="credit-card">
            <h3>Programs and films</h3>
            <ul>
              {credits.tvPrograms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="credit-card">
            <h3>Music clients</h3>
            <ul>
              {credits.musicClients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="credit-card">
            <h3>Media partners</h3>
            <ul>
              {credits.mediaClients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section section--panel">
        <div className="section-heading">
          <p className="eyebrow">Direction</p>
          <h2>What informed this redesign.</h2>
        </div>
        <div className="notes-grid">
          {inspirationNotes.map((note) => (
            <article key={note.source} className="note-card">
              <h3>{note.source}</h3>
              <p>{note.takeaway}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-card">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Bring the next project into the room.</h2>
          <p>
            The new structure is intentionally simple: say what the project is,
            what stage it is in, and whether you need music, audio post,
            streaming, or creative support.
          </p>
        </div>
        <a href={mailtoLink} className="button button--solid">
          info@soundofmusic.se
        </a>
      </section>
    </main>
  );
}
