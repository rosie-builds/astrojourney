import Icon, { Logo, Stars } from './components/Icons';
import Header from './components/Header';
import Motion from './components/Motion';
import Interactions from './components/Interactions';
import {
  asset,
  features,
  experiences,
  packages,
  testimonials,
  extraTestimonials,
  gallery,
  stats,
  nav,
} from './lib/content';

const galleryCaptions = ['Cockpit, low orbit', 'Tethered EVA', 'Sunrise over the limb', 'Lunar surface'];

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function Page() {
  return (
    <>
      <a className="skip" href="#experiences">
        Skip to content
      </a>
      <Header />
      <Motion />
      <Interactions />

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero__media" aria-hidden="true">
            <img
              className="hero__img"
              data-hero-bg
              src={asset('/images/hero-astronaut-1920.webp')}
              srcSet={`${asset('/images/hero-astronaut-1280.webp')} 1000w, ${asset('/images/hero-astronaut-1920.webp')} 1672w`}
              sizes="100vw"
              alt=""
              width="1672"
              height="941"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero__scrim" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__copy">
              <p className="eyebrow">Real experiences. Beyond Earth.</p>
              <h1>
                Visit Space.
                <br />
                <span className="grad">Live the Impossible.</span>
              </h1>
              <p className="hero__lede">
                Join AstroJourney for an extraordinary space tourism experience. Explore the edge of space, witness Earth
                from a new perspective, and be part of a journey that changes your life forever.
              </p>
              <div className="hero__cta">
                <button className="btn btn--primary" data-open="booking">
                  Book Your Flight <Icon name="arrowRight" size={17} />
                </button>
                <button className="play" data-open="video">
                  <span className="play__ring">
                    <Icon name="play" size={15} />
                  </span>
                  Watch Video
                </button>
              </div>
            </div>
            <div className="hero__stats">
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <div className="stat__value">
                    <b data-count={stat.value}>{stat.value.toLocaleString('en-US')}</b>
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="stat__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature strip */}
        <section className="features" aria-label="What we offer">
          <div className="container features__grid">
            {features.map((feature) => (
              <div className="feature" key={feature.title}>
                <span className="feature__icon">
                  <Icon name={feature.icon} size={28} />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experiences */}
        <section className="section" id="experiences">
          <div className="container section__grid">
            <div className="section__intro reveal">
              <p className="eyebrow">Popular Experiences</p>
              <h2>Choose Your Space Adventure</h2>
              <p>
                From short suborbital flights to extended orbital missions, we offer a range of experiences to fit your
                dreams and budget.
              </p>
              <a className="btn btn--ghost" href="#packages">
                Explore All Experiences <Icon name="arrowRight" size={16} />
              </a>
            </div>
            <div className="exp-grid">
              {experiences.map((item, i) => (
                <article className="card reveal" id={`exp-${item.id}`} key={item.id} style={{ '--d': `${i * 70}ms` }}>
                  <div className="card__media">
                    <img
                      src={asset(item.image)}
                      alt={item.alt}
                      width="720"
                      height="540"
                      loading={i < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    {item.badge && <span className="card__badge">{item.badge}</span>}
                  </div>
                  <div className="card__body">
                    <h3 className="card__title">{item.name}</h3>
                    <p className="card__meta">
                      <Icon name="clock" size={14} />
                      {item.duration}
                    </p>
                    <p className="card__price">From {item.from}</p>
                  </div>
                  <button
                    className="card__go"
                    data-open="booking"
                    data-pkg={item.pkg}
                    aria-label={`Book ${item.name}`}
                  >
                    <Icon name="arrowRight" size={15} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="section" id="gallery" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="gallery__head reveal">
              <p className="eyebrow" style={{ margin: 0 }}>
                Gallery
              </p>
              <p>Frames from the edge of space</p>
            </div>
            <div className="gallery">
              {gallery.map((shot, i) => (
                <figure className="reveal" key={shot.src} style={{ '--d': `${i * 60}ms` }}>
                  <img
                    src={asset(shot.src)}
                    alt={shot.alt}
                    width="720"
                    height="540"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{galleryCaptions[i]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* See Earth split */}
        <section className="split" id="about">
          <div className="split__media">
            <img
              src={asset('/images/earth-cockpit.webp')}
              alt="Pilot looking out of a cockpit canopy at the curve of Earth"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="split__body reveal">
            <p className="eyebrow">The Ultimate View</p>
            <h2>See Earth Like Never Before</h2>
            <p>
              Float above the clouds, gaze at the stars, and experience our planet from a perspective few will ever know.
            </p>
            <div className="mini">
              <div className="mini__item">
                <span className="mini__icon">
                  <Icon name="views" size={19} />
                </span>
                <span className="mini__label">Breathtaking Views</span>
              </div>
              <div className="mini__item">
                <span className="mini__icon">
                  <Icon name="gravity" size={19} />
                </span>
                <span className="mini__label">Zero Gravity</span>
              </div>
              <div className="mini__item">
                <span className="mini__icon">
                  <Icon name="adventure" size={19} />
                </span>
                <span className="mini__label">Unmatched Adventure</span>
              </div>
            </div>
            <button className="btn btn--primary" data-open="booking">
              Book Now <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </section>

        {/* Packages */}
        <section className="section" id="packages">
          <div className="container section__grid">
            <div className="section__intro reveal">
              <p className="eyebrow">Our Packages</p>
              <h2>Find the Right Experience for You</h2>
              <p>
                We offer flexible packages, from single flights to exclusive private missions. Choose the journey that
                fits your dreams.
              </p>
              <p className="demo-note">
                <Icon name="check" size={13} />
                Demo data — prices are fictional
              </p>
              <button className="btn btn--ghost" data-open="booking">
                View All Packages <Icon name="arrowRight" size={16} />
              </button>
            </div>
            <div className="pkg-grid">
              {packages.map((item, i) => (
                <article className="card pkg-card reveal" id={`pkg-${item.id}`} key={item.id} style={{ '--d': `${i * 70}ms` }}>
                  <div className="card__media">
                    <img
                      src={asset(item.image)}
                      alt={item.alt}
                      width="720"
                      height="540"
                      loading="lazy"
                      decoding="async"
                    />
                    {item.badge && <span className="card__badge card__badge--right">{item.badge}</span>}
                  </div>
                  <div className="card__body">
                    <h3 className="card__title">{item.name}</h3>
                    <p className="card__subtitle">{item.subtitle}</p>
                    <p className="card__meta">
                      <Icon name="clock" size={14} />
                      {item.duration}
                    </p>
                    <p className="card__price">{item.price}</p>
                    <button className="btn btn--primary btn--block" data-open="booking" data-pkg={item.id}>
                      Book Now <Icon name="arrowRight" size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section" id="testimonials" style={{ paddingTop: 0 }}>
          <div className="container section__grid">
            <div className="section__intro reveal">
              <p className="eyebrow">What Our Explorers Say</p>
              <h2>Real Stories. True Inspiration.</h2>
              <p>Hear from people who dared to dream and made it happen.</p>
              <button className="btn btn--ghost" data-open="reviews" aria-expanded="false">
                View More Testimonials <Icon name="arrowRight" size={16} />
              </button>
            </div>
            <div>
              <div className="testi-grid">
                {testimonials.map((person, i) => (
                  <article className="testi reveal" key={person.name} style={{ '--d': `${i * 70}ms` }}>
                    <div className="testi__top">
                      <span className="testi__avatar">
                        <img src={asset(person.avatar)} alt="" width="42" height="42" loading="lazy" decoding="async" />
                      </span>
                      <p className="testi__quote">“{person.quote}”</p>
                    </div>
                    <div className="testi__foot">
                      <div>
                        <div className="testi__name">{person.name}</div>
                        <div className="testi__role">{person.role}</div>
                      </div>
                      <Stars />
                    </div>
                  </article>
                ))}
              </div>
              <div className="more-reviews" data-more-reviews>
                {extraTestimonials.map((person) => (
                  <article className="testi" key={person.name}>
                    <div className="testi__top">
                      <span className="testi__avatar">{initials(person.name)}</span>
                      <p className="testi__quote">“{person.quote}”</p>
                    </div>
                    <div className="testi__foot">
                      <div>
                        <div className="testi__name">{person.name}</div>
                        <div className="testi__role">{person.role}</div>
                      </div>
                      <Stars />
                    </div>
                  </article>
                ))}
              </div>
              <p className="form__note" style={{ marginTop: 16 }}>
                Illustrative reviews: the quotes, names and avatars in this section are sample content for the concept
                design.
              </p>
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section className="cta-band" id="contact">
          <div
            className="cta-band__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${asset('/images/cta-earth.webp')})` }}
          />
          <div className="cta-band__scrim" aria-hidden="true" />
          <div className="container cta-band__inner">
            <div className="reveal">
              <p className="eyebrow">Your Journey Awaits</p>
              <h2>Ready to Explore Space?</h2>
              <p>Take the first step towards the adventure of a lifetime.</p>
            </div>
            <button className="btn btn--primary reveal" data-open="booking">
              Book Your Trip <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <a className="brand" href="#home" aria-label="AstroJourney home">
                <Logo />
                <span className="brand__text">
                  <span className="brand__name">ASTROJOURNEY</span>
                  <span className="brand__tag">Explore Beyond</span>
                </span>
              </a>
              <p>Space tourism, imagined. A concept landing page built to show the journey from the ground to low orbit.</p>
            </div>

            <div className="footer__col footer__links">
              <h4>Quick Links</h4>
              {nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="footer__col footer__links">
              <h4>Support</h4>
              <a href="#contact">FAQ</a>
              <a href={asset('/terms/')}>Terms &amp; Conditions</a>
              <a href={asset('/privacy/')}>Privacy Policy</a>
              <a href="#contact">Help Center</a>
            </div>

            <div className="footer__col">
              <h4>Stay Connected</h4>
              <p>Get the latest updates, news and special offers.</p>
              <form className="subscribe" data-subscribe>
                <label className="skip" htmlFor="subscribe-email">
                  Email address
                </label>
                <input id="subscribe-email" type="email" placeholder="Enter your email address" required />
                <button type="submit" aria-label="Subscribe">
                  <Icon name="arrowRight" size={17} />
                </button>
              </form>
              <p className="subscribe-msg" data-subscribe-msg />
              <div className="socials">
                <a href="#contact" aria-label="AstroJourney on X">
                  <Icon name="twitter" size={18} />
                </a>
                <a href="#contact" aria-label="AstroJourney on Instagram">
                  <Icon name="instagram" size={18} />
                </a>
                <a href="#contact" aria-label="AstroJourney on YouTube">
                  <Icon name="youtube" size={18} />
                </a>
                <a href="#contact" aria-label="AstroJourney on LinkedIn">
                  <Icon name="linkedin" size={18} />
                </a>
              </div>
            </div>
          </div>

          <p className="footer__note">
            Concept demo. AstroJourney is a fictional brand created for a design build: the packages, prices, mission
            counts, reviews and crew claims on this page are illustrative sample content, and nothing here can be booked
            or bought.
          </p>
          <div className="footer__bottom">
            <span>© 2026 AstroJourney. All rights reserved.</span>
            <span>Because Earth is just the beginning.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
