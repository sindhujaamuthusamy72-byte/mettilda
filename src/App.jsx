import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import logoImg from './assets/logo.png';
import heroBrideImg from './assets/hero-bride.jpg';
import aboutMettildaImg from './assets/about-mettilda.jpg';
import lotusImg from './assets/lotus.png';
import artistryBridalImg from './assets/artistry-bridal.jpg';
import artistryEditorialImg from './assets/artistry-editorial.jpg';
import serviceBridalImg from './assets/service-bridal.jpg';
import servicePartyImg from './assets/service-party.jpg';
import serviceCreativeImg from './assets/service-creative.jpg';
import serviceHairImg from './assets/service-hair.jpg';
import serviceSareeImg from './assets/service-saree.jpg';
import {
  ArtistryIcon,
  BrushIcon,
  CameraSparkIcon,
  DetailEyeIcon,
  DiamondIcon,
  DrapeIcon,
  HairIcon,
  InstagramIcon,
  LocationIcon,
  LotusIcon,
  PhoneIcon,
  SectionDivider,
} from './components/Icons.jsx';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#why-mettilda', label: 'Why Mettilda' },
  { href: '#contact', label: 'Contact' },
];

const QUICK_HIGHLIGHTS = [
  { label: 'Bridal Makeup', Icon: LotusIcon },
  { label: 'Party Makeup', Icon: BrushIcon },
  { label: 'Saree Draping', Icon: DrapeIcon },
];

const SERVICES = [
  {
    id: 'bridal',
    title: 'Bridal Makeup',
    description:
      'Bespoke traditional and contemporary bridal looks designed for timeless clarity and all-day comfort.',
    image: serviceBridalImg,
    alt: 'South Indian bridal makeup look with ruby jewellery and red embroidered blouse by Mettilda Makeup Artistry',
    Icon: LotusIcon,
    objectPosition: 'center 22%',
  },
  {
    id: 'party',
    title: 'Party Makeup',
    description:
      'Refined occasion looks tailored for engagements, receptions, sangeets and family celebrations.',
    image: servicePartyImg,
    alt: 'Festive and party makeup look in a red embroidered lehenga by Mettilda Makeup Artistry',
    Icon: BrushIcon,
    objectPosition: 'center 12%',
  },
  {
    id: 'creative',
    title: 'Creative & Model Makeup',
    description:
      'Editorial, portfolio, fashion and SFX makeup artistry crafted for shoots, stage and themed productions.',
    image: serviceCreativeImg,
    alt: 'Editorial and model makeup look in a lilac lehenga (Diadem shoot)',
    Icon: CameraSparkIcon,
    objectPosition: 'center 12%',
  },
  {
    id: 'hairstyling',
    title: 'Hairstyling',
    description:
      'Classic floral buns, sculpted braids and soft cascading waves styled to complement your attire.',
    image: serviceHairImg,
    alt: 'Soft half-up cascading waves hairstyling look by Mettilda Makeup Artistry',
    Icon: HairIcon,
    objectPosition: 'center 14%',
  },
  {
    id: 'saree-draping',
    title: 'Saree Draping',
    description:
      'Crisp pre-pleating and neat traditional or modern saree draping for effortless grace throughout your event.',
    image: serviceSareeImg,
    alt: 'Red silk saree draping with waist belt and floral hair styling (The Photo Hub)',
    Icon: DrapeIcon,
    objectPosition: 'center 12%',
  },
];

const SIGNATURE_ARTISTRY = [
  {
    id: 'artistry-bridal',
    label: 'Bridal',
    image: artistryBridalImg,
    alt: 'South Indian bridal makeup and temple jewellery look in a royal blue blouse and red silk saree',
    objectPosition: 'center 15%',
  },
  {
    id: 'artistry-editorial',
    label: 'Editorial',
    image: artistryEditorialImg,
    alt: 'Traditional editorial makeup look in a white and gold saree by Mettilda Makeup Artistry',
    objectPosition: 'center 12%',
  },
  {
    id: 'artistry-creative',
    label: 'Creative',
    image: serviceCreativeImg,
    alt: 'Creative studio makeup look in a lilac lehenga (Diadem shoot)',
    objectPosition: 'center 12%',
  },
];

const WHY_POINTS = [
  {
    title: 'Personalised Makeup Looks',
    description: 'Thoughtfully adapted to your skin tone, features, attire and personal comfort.',
    Icon: DiamondIcon,
  },
  {
    title: 'Bridal & Creative Artistry',
    description: 'Versatile technique across traditional weddings, modern occasions and creative shoots.',
    Icon: ArtistryIcon,
  },
  {
    title: 'Complete Hair & Saree Styling',
    description: 'Cohesive makeup, hairstyling and saree draping prepared together seamlessly.',
    Icon: LotusIcon,
  },
  {
    title: 'Attention to Every Detail',
    description: 'Careful skin prep, balanced blending and refined finishing for every photograph.',
    Icon: DetailEyeIcon,
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerLogoRef = useRef(null);

  const [introPhase, setIntroPhase] = useState(() => {
    try {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return reducedMotion ? 'done' : 'hold';
    } catch {
      return 'done';
    }
  });

  const [introTarget, setIntroTarget] = useState({ x: 0, y: 0, scale: 1 });

  useLayoutEffect(() => {
    if (introPhase === 'done' || !headerLogoRef.current) return;

    const measureTarget = () => {
      if (!headerLogoRef.current) return;
      const rect = headerLogoRef.current.getBoundingClientRect();
      if (rect.width === 0) return;

      const targetCenterX = rect.left + rect.width / 2;
      const targetCenterY = rect.top + rect.height / 2;
      const viewportCenterX = window.innerWidth / 2;
      const viewportCenterY = window.innerHeight / 2;

      const startWidth = Math.min(window.innerWidth * 0.68, 270);
      const scale = rect.width / startWidth;

      setIntroTarget({
        x: targetCenterX - viewportCenterX,
        y: targetCenterY - viewportCenterY,
        scale,
      });
    };

    measureTarget();
    window.addEventListener('resize', measureTarget);
    return () => window.removeEventListener('resize', measureTarget);
  }, [introPhase]);

  useEffect(() => {
    if (introPhase === 'done') return undefined;

    const moveTimer = window.setTimeout(() => {
      setIntroPhase('move');
    }, 1200);

    const doneTimer = window.setTimeout(() => {
      setIntroPhase('done');
    }, 2000);

    return () => {
      window.clearTimeout(moveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [introPhase === 'done']);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {introPhase !== 'done' && (
        <>
          <div
            className={`intro-backdrop ${introPhase === 'move' ? 'intro-backdrop--fading' : ''}`}
            aria-hidden="true"
          />
          <img
            src={logoImg}
            alt=""
            aria-hidden="true"
            className="intro-logo"
            width="560"
            height="257"
            style={
              introPhase === 'move'
                ? {
                    transform: `translate(calc(-50% + ${introTarget.x}px), calc(-50% + ${introTarget.y}px)) scale(${introTarget.scale})`,
                  }
                : undefined
            }
          />
        </>
      )}

      <div
        className={`page-shell ${
          introPhase === 'hold' ? 'page-shell--hidden' : 'page-shell--visible'
        }`}
      >
        <header className="site-header">
          <div className="header-inner">
            <a
              href="#home"
              className={`brand-link ${introPhase !== 'done' ? 'brand-link--concealed' : ''}`}
              aria-label="Mettilda Makeup Artistry home"
            >
              <img
                ref={headerLogoRef}
                src={logoImg}
                alt="Mettilda Makeup Artistry"
                className="brand-logo"
                width="280"
                height="129"
              />
            </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="desktop-nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav__link"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* 1. Home / Hero */}
        <section id="home" className="hero-section">
          <div className="hero-card">
            <div className="hero-media">
              <img
                src={heroBrideImg}
                alt="Portrait of a woman in an ivory puff-sleeve blouse, maroon and orange silk saree, and gold jewellery"
                className="hero-image"
                width="567"
                height="752"
                fetchPriority="high"
              />
              <div className="hero-gradient" aria-hidden="true" />
            </div>

            <div className="hero-content">
              <h1 className="hero-title">From the spotlight to your special day.</h1>
              <p className="hero-subtitle">
                Timeless artistry for your most memorable moments.
              </p>
              <a href="#contact" className="hero-cta">
                <span>Book Your Look</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <img
              src={lotusImg}
              alt=""
              aria-hidden="true"
              className="hero-lotus-decor"
              width="480"
              height="409"
            />
          </div>

          <div className="quick-highlights" aria-label="Featured services">
            {QUICK_HIGHLIGHTS.map(({ label, Icon }) => (
              <a key={label} href="#services" className="quick-highlight">
                <span className="quick-highlight__badge">
                  <Icon className="quick-highlight__icon" />
                </span>
                <span className="quick-highlight__label">{label}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 2. About Mettilda */}
        <section id="about" className="section section--about">
          <img
            src={lotusImg}
            alt=""
            aria-hidden="true"
            className="lotus-decor lotus-decor--about-top"
            width="480"
            height="409"
            loading="lazy"
          />
          <img
            src={lotusImg}
            alt=""
            aria-hidden="true"
            className="lotus-decor lotus-decor--about-bottom"
            width="480"
            height="409"
            loading="lazy"
          />

          <div className="container container--about">
            <h2 className="section-title">About Mettilda</h2>
            <SectionDivider />

            <div className="about-layout">
              <div className="about-portrait-frame">
                <img
                  src={aboutMettildaImg}
                  alt="Mettilda — Chennai-based makeup artist, hairstylist and saree draper"
                  className="about-portrait-img"
                  width="1080"
                  height="1080"
                  loading="lazy"
                />
              </div>

              <p className="about-copy">
                Based in Chennai, Mettilda offers dedicated makeup artistry, hairstyling and saree
                draping for weddings, special occasions and creative shoots. Her approach centres
                on clean skin finishes, balanced features and comfortable wear tailored thoughtfully
                to your attire, natural beauty and personal style.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Our Services */}
        <section id="services" className="section section--services">
          <div className="container container--services">
            <h2 className="section-title">Our Services</h2>
            <SectionDivider />

            <div className="services-list">
              {SERVICES.map(({ id, title, description, image, alt, Icon, objectPosition }) => (
                <article key={id} className="service-card">
                  <div className="service-card__body">
                    <span className="service-card__icon-wrap">
                      <Icon className="service-card__icon" />
                    </span>
                    <h3 className="service-card__title">{title}</h3>
                    <p className="service-card__desc">{description}</p>
                  </div>
                  <div className="service-card__media">
                    <img
                      src={image}
                      alt={alt}
                      className="service-card__img"
                      style={{ objectPosition }}
                      loading="lazy"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Signature Artistry */}
        <section id="signature-artistry" className="section section--artistry">
          <div className="container container--services">
            <h2 className="section-title">Signature Artistry</h2>
            <SectionDivider />
            <p className="artistry-subtitle">Every face. A different canvas.</p>

            <div className="artistry-grid">
              {SIGNATURE_ARTISTRY.map(({ id, label, image, alt, objectPosition }) => (
                <figure key={id} className="artistry-card">
                  <div className="artistry-card__media">
                    <img
                      src={image}
                      alt={alt}
                      className="artistry-card__img"
                      style={{ objectPosition }}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="artistry-card__label">{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Why Choose Mettilda? */}
        <section id="why-mettilda" className="section section--why">
          <img
            src={lotusImg}
            alt=""
            aria-hidden="true"
            className="lotus-decor lotus-decor--why"
            width="480"
            height="409"
            loading="lazy"
          />

          <div className="container container--narrow">
            <h2 className="section-title">Why Choose Mettilda?</h2>
            <SectionDivider />

            <ul className="why-list">
              {WHY_POINTS.map(({ title, description, Icon }) => (
                <li key={title} className="why-item">
                  <span className="why-item__badge" aria-hidden="true">
                    <Icon className="why-item__icon" />
                  </span>
                  <div className="why-item__text">
                    <h3 className="why-item__title">{title}</h3>
                    <p className="why-item__desc">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Contact */}
        <section id="contact" className="section section--contact">
          <div className="container container--narrow">
            <h2 className="section-title">Get in Touch</h2>
            <SectionDivider />

            <p className="contact-intro">
              For bookings, enquiries or collaborations, feel free to reach out.
            </p>

            <div className="contact-actions">
              <a href="tel:+918015010269" className="contact-pill">
                <PhoneIcon className="contact-pill__icon" />
                <span>+91 8015010269</span>
              </a>

              <a
                href="https://www.instagram.com/mettilda_makeup/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill"
              >
                <InstagramIcon className="contact-pill__icon" />
                <span>@mettilda_makeup</span>
                <span className="contact-pill__ext" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <div className="location-card">
              <LocationIcon className="location-card__icon" />
              <p className="location-card__city">Chennai, Tamil Nadu</p>
              <p className="location-card__services">
                Bridal • Party • Creative &amp; SFX • Hairstyling • Saree Draping
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <svg
          className="footer-top-curve"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 32C420 -12 960 96 1440 16V96H0V32Z"
            fill="#4A102C"
          />
        </svg>

        <div className="footer-body">
          <img
            src={lotusImg}
            alt=""
            aria-hidden="true"
            className="lotus-decor lotus-decor--footer"
            width="480"
            height="409"
            loading="lazy"
          />

          <div className="footer-inner">
            <div className="footer-logo-badge">
              <img
                src={logoImg}
                alt="Mettilda Makeup Artistry"
                className="footer-logo"
                width="220"
                height="101"
                loading="lazy"
              />
            </div>

            <p className="footer-meta">Chennai, Tamil Nadu • +91 8015010269</p>
            <p className="footer-preview-label">Website concept preview</p>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
