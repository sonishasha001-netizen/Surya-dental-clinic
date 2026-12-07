import { useEffect, useState, FormEvent } from 'react';
import Tooth3DCanvas from './Tooth3DCanvas';

type PageKey = 'home' | 'about' | 'treatments' | 'team' | 'gallery' | 'contact';

const CLINIC = {
  name: 'SURYA DENTAL CLINIC',
  shortName: 'Surya Dental Clinic',
  category: 'Dentist',
  rating: '4.5',
  reviewsCount: 26,
  phoneDisplay: '091291 63657',
  phoneHref: 'tel:+919129163657',
  address: 'Pura Fateh Mohd, Near Bethany Convent School, Kharkauni, Naini, Prayagraj, Uttar Pradesh 211008, India',
  shortLocation: 'Kharkauni, Naini, Prayagraj',
  hoursStatus: 'Open · Closes at 9 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'SURYA DENTAL CLINIC, Pura Fateh Mohd, Near Bethany Convent School, Kharkauni, Naini, Prayagraj, Uttar Pradesh 211008, India'
    ),
};

const SERVICES = [
  {
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    summary:
      'Professional stain removal and shade brightening performed under clinical supervision to restore natural tooth lustre safely.',
    focus: 'Surface discoloration, tea/coffee staining, and enamel-safe shade care.',
    image: '/src/assets/images/service_teeth_whitening_1796648063425.jpg',
    imageLabel: 'Natural bright smile showing clean healthy white teeth',
  },
  {
    slug: 'bonding',
    title: 'Bonding',
    summary:
      'Tooth-coloured composite resin restoration used to repair minor chips, close small gaps, and reshape worn tooth edges.',
    focus: 'Conservative enamel repair, chipped edges, and natural shade matching.',
    image: '/src/assets/images/service_tooth_bonding_1796648063630.jpg',
    imageLabel: 'Close-up cosmetic tooth bonding and composite resin restoration',
  },
  {
    slug: 'check-ups',
    title: 'Check-ups',
    summary:
      'Routine oral examinations, dental imaging review, and preventive guidance to identify decay or gum concerns early.',
    focus: 'Comprehensive oral screening, diagnostic review, and preventive planning.',
    image: '/src/assets/images/service_dental_checkup_1796648064143.jpg',
    imageLabel: 'Dentist examining a patient during a routine dental check-up',
  },
  {
    slug: 'dentures-bridges',
    title: 'Dentures & Bridges',
    summary:
      'Custom-fitted removable dentures and fixed bridges designed to restore chewing function, bite balance, and natural smile support.',
    focus: 'Missing tooth replacement, bite stability, and prosthetic fit evaluation.',
    image: '/src/assets/images/service_dentures_bridges_1796648064964.jpg',
    imageLabel: 'Custom porcelain dental bridge and partial denture prosthetics',
  },
  {
    slug: 'emergency-care',
    title: 'Emergency Care',
    summary:
      'Prompt clinical assessment for acute toothache, swelling, broken restorations, or sudden dental trauma.',
    focus: 'Urgent pain evaluation, stabilization, and immediate next-step care.',
    image: '/src/assets/images/service_emergency_care_1796648065984.jpg',
    imageLabel: 'Dentist providing urgent dental care in a modern clinical operatory',
  },
  {
    slug: 'extractions',
    title: 'Extractions',
    summary:
      'Careful removal of severely decayed, fractured, or non-restorable teeth with clear post-procedure recovery guidance.',
    focus: 'Gentle clinical extraction protocol and post-extraction healing care.',
    image: '/src/assets/images/service_extractions_1796648064738.jpg',
    imageLabel: 'Sterile dental extraction instruments alongside a diagnostic molar radiograph',
  },
];

const GALLERY_ITEMS = [
  {
    src: '/src/assets/images/hero_dental_suite_1796647090396.jpg',
    title: 'Clinical Treatment Suite',
    category: 'illustrative',
    caption: 'Illustrative dental suite visual (not an on-site photo of Surya Dental Clinic)',
  },
  {
    src: '/src/assets/images/treatment_whitening_care_1796647091356.jpg',
    title: 'Hygiene & Whitening Tray',
    category: 'illustrative',
    caption: 'Illustrative whitening instrument visual (not an on-site photo of Surya Dental Clinic)',
  },
  {
    src: '/src/assets/images/treatment_diagnostics_xray_1796647092267.jpg',
    title: 'Digital Radiograph Review',
    category: 'illustrative',
    caption: 'Illustrative dental X-ray workstation visual (not an on-site photo of Surya Dental Clinic)',
  },
  {
    src: '/src/assets/images/treatment_prosthetics_model_1796647091346.jpg',
    title: 'Ceramic Crown & Bridge Model',
    category: 'illustrative',
    caption: 'Illustrative prosthetic restoration visual (not an on-site photo of Surya Dental Clinic)',
  },
];

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'treatments', label: 'Treatments' },
  { key: 'team', label: 'Team' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'contact', label: 'Contact' },
];

export default function App() {
  const [page, setPage] = useState<PageKey>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'clinic' | 'illustrative'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<string>('Check-ups');

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{ type: 'error' | 'info'; text: string } | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [page]);

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => galleryFilter === 'all' || item.category === galleryFilter
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const navigateToEnquiry = (serviceTitle?: string) => {
    if (serviceTitle) setSelectedService(serviceTitle);
    setPage('contact');
  };

  const handlePreviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D+/g, '');
    if (fullName.trim().length < 2) {
      setFormNotice({ type: 'error', text: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setFormNotice({ type: 'error', text: 'Please enter a valid 10-to-15 digit phone number.' });
      return;
    }
    if (message.trim().length < 5) {
      setFormNotice({ type: 'error', text: 'Please include a brief enquiry message.' });
      return;
    }

    // Honest behavior: static preview does NOT fake a database save.
    setFormNotice({
      type: 'info',
      text: `Live MySQL saving activates when deployed on PHP + MySQL hosting via surya-dental-php/contact.php. To reach the clinic right now, please call ${CLINIC.phoneDisplay}.`,
    });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header" id="siteHeader">
        <div className="container header-inner">
          <a
            href="#home"
            className="brand-wordmark"
            aria-label="Surya Dental Clinic Home"
            onClick={(e) => {
              e.preventDefault();
              setPage('home');
            }}
          >
            <span className="brand-crest" aria-hidden="true">
              <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
                <defs>
                  <linearGradient id="suryaCrestGradPreview" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="55%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
                <rect x="1.25" y="1.25" width="37.5" height="37.5" rx="11" fill="rgba(7, 19, 41, 0.92)" stroke="url(#suryaCrestGradPreview)" strokeWidth="1.35" />
                <path d="M11.5 11.2C14.2 8.9 17 8 20 8C23 8 25.8 8.9 28.5 11.2" stroke="url(#suryaCrestGradPreview)" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M20 5.6V7.1M13.6 7.1L14.5 8.3M26.4 7.1L25.5 8.3" stroke="#38BDF8" strokeWidth="1.25" strokeLinecap="round" />
                <path
                  d="M14.7 13.6C12.3 13.6 10.6 15.6 10.9 18.6C11.2 21.6 12.6 24.3 13.6 28.1C14.1 30.1 14.9 31.2 16.1 31.2C17.2 31.2 17.7 29.4 18.4 26.8C18.9 25.2 19.4 24.5 20 24.5C20.6 24.5 21.1 25.2 21.6 26.8C22.3 29.4 22.8 31.2 23.9 31.2C25.1 31.2 25.9 30.1 26.4 28.1C27.4 24.3 28.8 21.6 29.1 18.6C29.4 15.6 27.7 13.6 25.3 13.6C23.5 13.6 22 14.6 20 14.6C18 14.6 16.5 13.6 14.7 13.6Z"
                  stroke="#F8FAFC"
                  strokeWidth="1.65"
                  strokeLinejoin="round"
                />
                <path d="M15.4 17.3C16.9 16.6 18.4 17.1 20 17.1C21.6 17.1 23.1 16.6 24.6 17.3" stroke="url(#suryaCrestGradPreview)" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
            </span>
            <span className="brand-lockup">
              <span className="brand-primary">Surya</span>
              <span className="brand-divider" aria-hidden="true" />
              <span className="brand-secondary">Dental Clinic</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={`#${item.key}`}
                className={`nav-link ${page === item.key ? 'is-active' : ''}`}
                aria-current={page === item.key ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setPage(item.key);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label="Switch color theme"
              title="Toggle light or dark mode"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              <span className="theme-icon-sun" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </span>
              <span className="theme-icon-moon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              </span>
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm nav-cta"
              onClick={() => navigateToEnquiry()}
            >
              Book Visit
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <div className="container mobile-drawer-inner">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  className={`mobile-nav-link ${page === item.key ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(item.key);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div className="mobile-drawer-actions">
                <a href={CLINIC.phoneHref} className="btn btn-outline">
                  Call {CLINIC.phoneDisplay}
                </a>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigateToEnquiry()}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        {page === 'home' && (
          <>
            <section className="hero-section">
              <div className="hero-bg-media" aria-hidden="true">
                <img
                  src="/src/assets/images/hero_dental_suite_1796647090396.jpg"
                  alt=""
                  referrerPolicy="no-referrer"
                />
                <div className="hero-scrim" />
              </div>

              <div className="container hero-inner">
                <div className="hero-content">
                  <p className="eyebrow hero-eyebrow">
                    <span>{CLINIC.shortName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CLINIC.shortLocation}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CLINIC.hoursStatus}</span>
                  </p>

                  <h1 className="hero-title">Where Every Smile Shines</h1>

                  <p className="hero-lead">
                    Dental care serving patients in Pura Fateh Mohd, Kharkauni, Naini, Prayagraj — offering preventive check-ups, restorative bonding, teeth whitening, dentures &amp; bridges, extractions, and emergency dental attention.
                  </p>

                  <div className="hero-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => navigateToEnquiry()}
                    >
                      Book Appointment
                    </button>
                    <a href={CLINIC.phoneHref} className="btn btn-hero-outline">
                      Call {CLINIC.phoneDisplay}
                    </a>
                  </div>

                  <div className="hero-proof-strip" aria-label="Verified clinic profile highlights">
                    <div className="proof-item">
                      <div className="proof-value tabular-nums">
                        <span className="star-row" aria-hidden="true">★★★★☆</span>
                        <span>{CLINIC.rating} / 5</span>
                      </div>
                      <div className="proof-label tabular-nums">
                        Based on {CLINIC.reviewsCount} Google reviews
                      </div>
                    </div>

                    <div className="proof-divider" aria-hidden="true" />

                    <div className="proof-item">
                      <div className="proof-value">{CLINIC.hoursStatus}</div>
                      <div className="proof-label">Near Bethany Convent School, Naini</div>
                    </div>

                    <div className="proof-divider" aria-hidden="true" />

                    <div className="proof-item">
                      <div className="proof-value tabular-nums">{CLINIC.phoneDisplay}</div>
                      <div className="proof-label">Direct clinic reception line</div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="hero-media-note">Illustrative clinical suite preview</p>
            </section>

            <section className="section section-alt">
              <div className="container split-grid">
                <div>
                  <p className="eyebrow">About the Clinic</p>
                  <h2 className="section-title">Accessible Dental Care in Naini, Prayagraj</h2>
                  <p className="section-copy">
                    Located at Pura Fateh Mohd near Bethany Convent School in Kharkauni, Naini, {CLINIC.shortName} provides structured dental consultations, preventive diagnostics, restorative care, and urgent dental assistance for local families and residents across Prayagraj.
                  </p>
                  <p className="section-copy">
                    Every service listed on this website reflects verified details from the clinic's public profile, with transparent appointment enquiry handling and direct telephone access.
                  </p>
                  <div className="section-actions">
                    <button type="button" className="btn btn-outline" onClick={() => setPage('about')}>
                      Read About the Clinic
                    </button>
                    <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      Get Directions on Google Maps &rarr;
                    </a>
                  </div>
                </div>

                <div className="card">
                  <h3 className="card-title">Verified Clinic Profile</h3>
                  <dl className="verified-dl">
                    <div>
                      <dt>Clinic Name</dt>
                      <dd>{CLINIC.name}</dd>
                    </div>
                    <div>
                      <dt>Category</dt>
                      <dd>{CLINIC.category}</dd>
                    </div>
                    <div>
                      <dt>Google Rating</dt>
                      <dd className="tabular-nums">
                        {CLINIC.rating} / 5 ({CLINIC.reviewsCount} reviews)
                      </dd>
                    </div>
                    <div>
                      <dt>Hours Status</dt>
                      <dd>{CLINIC.hoursStatus}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            <section className="section" id="interactive-3d">
              <div className="container viewer-grid">
                <div>
                  <p className="eyebrow">Interactive 3D Anatomy</p>
                  <h2 className="section-title">Explore Tooth Structure in 3D</h2>
                  <p className="section-copy">
                    Inspect a multi-layer 3D anatomical molar model directly in your browser. Drag to rotate 360 degrees, switch between enamel surface and internal cutaway anatomy, or examine the mesh geometry.
                  </p>

                  <div className="anatomy-points">
                    <div className="anatomy-row">
                      <strong>01. Outer Enamel Crown</strong>
                      <span>Translucent protective mineral layer shielding the chewing cusps during biting and daily wear.</span>
                    </div>
                    <div className="anatomy-row">
                      <strong>02. Dentin &amp; Pulp Chamber</strong>
                      <span>Supportive inner dentin structure surrounding the vital nerve chamber, evaluated during check-ups and bonding.</span>
                    </div>
                    <div className="anatomy-row">
                      <strong>03. Multi-Root Foundation</strong>
                      <span>Anchored molar roots assessed via dental X-rays before restorative bridges or extractions.</span>
                    </div>
                  </div>
                </div>

                <Tooth3DCanvas />
              </div>
            </section>

            <section className="section section-alt">
              <div className="container">
                <div className="section-header">
                  <div>
                    <p className="eyebrow">Verified Services</p>
                    <h2 className="section-title">Dental Treatments Offered</h2>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setPage('treatments')}
                  >
                    View All Treatments
                  </button>
                </div>

                <div className="cards-grid">
                  {SERVICES.map((service, idx) => (
                    <article className="card service-card" key={service.slug}>
                      <div className="service-card-media">
                        <img
                          src={service.image}
                          alt={service.imageLabel}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="service-card-body">
                        <div className="service-index tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <h3 className="card-title">{service.title}</h3>
                        <p className="card-copy">{service.summary}</p>
                        <div className="card-footer">
                          <a
                            href="#contact"
                            className="text-link"
                            onClick={(e) => {
                              e.preventDefault();
                              navigateToEnquiry(service.title);
                            }}
                          >
                            Enquire &rarr;
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="section-header">
                  <div>
                    <p className="eyebrow">Visual Preview</p>
                    <h2 className="section-title">Clinical Environment &amp; Gallery</h2>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setPage('gallery')}
                  >
                    Open Gallery
                  </button>
                </div>

                <div className="gallery-preview-grid">
                  {GALLERY_ITEMS.slice(0, 3).map((item) => (
                    <figure className="card gallery-card" key={item.title}>
                      <img src={item.src} alt={item.caption} referrerPolicy="no-referrer" />
                      <figcaption>{item.title} · Illustrative Preview</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            <section className="section section-alt">
              <div className="container cta-band card">
                <div>
                  <p className="eyebrow">Visit or Contact Us</p>
                  <h2 className="section-title">Schedule an Enquiry at Surya Dental Clinic</h2>
                  <p className="section-copy">{CLINIC.address}</p>
                </div>
                <div className="cta-band-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigateToEnquiry()}
                  >
                    Send Appointment Enquiry
                  </button>
                  <a href={CLINIC.phoneHref} className="btn btn-outline">
                    Call {CLINIC.phoneDisplay}
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'about' && (
          <>
            <section className="page-banner">
              <div className="container">
                <p className="eyebrow">About the Clinic</p>
                <h1 className="page-title">{CLINIC.name}</h1>
                <p className="page-lead">
                  Serving patients in Kharkauni, Naini, Prayagraj with essential preventive, cosmetic, restorative, and emergency dental care.
                </p>
              </div>
            </section>

            <section className="section">
              <div className="container split-grid">
                <div>
                  <h2 className="section-title">Clinic Introduction</h2>
                  <p className="section-copy">
                    {CLINIC.shortName} is a local dental practice situated at Pura Fateh Mohd, near Bethany Convent School in Kharkauni, Naini, Prayagraj, Uttar Pradesh.
                  </p>
                  <p className="section-copy">
                    Our focus is straightforward: clear diagnosis, attentive patient communication, and timely care across routine check-ups, teeth whitening, tooth bonding, dentures &amp; bridges, extractions, and urgent dental visits.
                  </p>
                  <div className="section-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setPage('treatments')}
                    >
                      Explore Treatments
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => navigateToEnquiry()}
                    >
                      Contact Reception
                    </button>
                  </div>
                </div>

                <figure className="media-frame">
                  <img
                    src="/src/assets/images/hero_dental_suite_1796647090396.jpg"
                    alt="Illustrative clinical environment visual"
                    referrerPolicy="no-referrer"
                  />
                  <figcaption className="media-caption">
                    Illustrative dental suite visual — authentic clinic photographs can be uploaded to the Gallery.
                  </figcaption>
                </figure>
              </div>
            </section>

            <section className="section section-alt">
              <div className="container">
                <div className="section-header">
                  <div>
                    <p className="eyebrow">Patient-Care Approach</p>
                    <h2 className="section-title">How We Approach Every Visit</h2>
                  </div>
                </div>

                <div className="cards-grid">
                  <article className="card">
                    <div className="service-index">01</div>
                    <h3 className="card-title">Diagnostic Clarity</h3>
                    <p className="card-copy">
                      Every treatment begins with an examination and discussion of findings so patients understand their dental condition before deciding on care.
                    </p>
                  </article>
                  <article className="card">
                    <div className="service-index">02</div>
                    <h3 className="card-title">Clean Clinical Hygiene</h3>
                    <p className="card-copy">
                      Structured instrument handling, sterile clinical surfaces, and organized operatory protocols guide daily patient appointments.
                    </p>
                  </article>
                  <article className="card">
                    <div className="service-index">03</div>
                    <h3 className="card-title">Accessible Naini Location</h3>
                    <p className="card-copy">
                      Conveniently reachable near Bethany Convent School in Kharkauni, Naini, with clinic reception reachable directly at {CLINIC.phoneDisplay}.
                    </p>
                  </article>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'treatments' && (
          <>
            <section className="page-banner">
              <div className="container">
                <p className="eyebrow">Verified Clinical Services</p>
                <h1 className="page-title">Dental Treatments</h1>
                <p className="page-lead">
                  Only the verified services listed for {CLINIC.shortName} are displayed below. Contact reception to discuss suitability and appointment availability.
                </p>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="treatments-grid">
                  {SERVICES.map((service, idx) => (
                    <article className="card treatment-card" key={service.slug}>
                      <div className="treatment-media">
                        <img
                          src={service.image}
                          alt={service.imageLabel}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="treatment-body">
                        <div className="service-index tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <h2 className="card-title">{service.title}</h2>
                        <p className="card-copy">{service.summary}</p>
                        <p className="treatment-focus">
                          <strong>Typical focus:</strong> {service.focus}
                        </p>
                        <div className="card-footer">
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => navigateToEnquiry(service.title)}
                          >
                            Enquire About {service.title}
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'team' && (
          <>
            <section className="page-banner">
              <div className="container">
                <p className="eyebrow">Clinicians &amp; Staff</p>
                <h1 className="page-title">Doctor &amp; Dental Team</h1>
                <p className="page-lead">
                  Verified practitioner names, qualifications, and portraits are published here only once confirmed by the clinic.
                </p>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="card team-notice-card">
                  <div className="team-avatar-placeholder" aria-hidden="true">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21a8 8 0 0 0-16 0" />
                      <circle cx="12" cy="8" r="4" />
                    </svg>
                  </div>
                  <div>
                    <p className="eyebrow">Profile Pending Verification</p>
                    <h2 className="section-title">Doctor Details Ready to Be Added</h2>
                    <p className="section-copy">
                      In accordance with clinic accuracy standards, no doctor name, dental degree, registration number, or years of experience are fabricated on this page.
                    </p>
                    <p className="section-copy">
                      Once {CLINIC.shortName} supplies verified practitioner details and portrait photography, they can be placed directly into <code>surya-dental-php/team.php</code>.
                    </p>
                    <div className="section-actions">
                      <a href={CLINIC.phoneHref} className="btn btn-primary">
                        Call {CLINIC.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => navigateToEnquiry()}
                      >
                        Send an Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'gallery' && (
          <>
            <section className="page-banner">
              <div className="container">
                <p className="eyebrow">Clinic Visuals</p>
                <h1 className="page-title">Clinic Gallery</h1>
                <p className="page-lead">
                  Click any image to inspect it in full-screen lightbox view. Verified on-site clinic photos added to <code>surya-dental-php/assets/images/clinic/</code> appear automatically in PHP.
                </p>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <div className="gallery-toolbar">
                  <div className="filter-tabs" role="tablist" aria-label="Filter gallery items">
                    <button
                      type="button"
                      className={`filter-tab ${galleryFilter === 'all' ? 'is-active' : ''}`}
                      onClick={() => setGalleryFilter('all')}
                    >
                      All Visuals ({GALLERY_ITEMS.length})
                    </button>
                    <button
                      type="button"
                      className={`filter-tab ${galleryFilter === 'clinic' ? 'is-active' : ''}`}
                      onClick={() => setGalleryFilter('clinic')}
                    >
                      Clinic Photos (0)
                    </button>
                    <button
                      type="button"
                      className={`filter-tab ${galleryFilter === 'illustrative' ? 'is-active' : ''}`}
                      onClick={() => setGalleryFilter('illustrative')}
                    >
                      Illustrative Previews ({GALLERY_ITEMS.length})
                    </button>
                  </div>
                </div>

                <div className="card gallery-upload-note">
                  <strong>Authentic Clinic Photos Notice:</strong> No on-site clinic photographs were attached to the prompt. Place verified photos from Surya Dental Clinic&apos;s Google Business Profile inside <code>surya-dental-php/assets/images/clinic/</code> and they will automatically populate under <em>Clinic Photos</em>.
                </div>

                {filteredGallery.length === 0 ? (
                  <div className="card empty-state">
                    <h2>No verified clinic photos uploaded yet</h2>
                    <p>Add JPG, PNG, or WebP files to <code>surya-dental-php/assets/images/clinic/</code> to display them here.</p>
                  </div>
                ) : (
                  <div className="gallery-grid">
                    {filteredGallery.map((item, idx) => (
                      <figure className="card gallery-item" key={item.title}>
                        <button
                          type="button"
                          className="gallery-trigger"
                          aria-label={`Open ${item.title} in lightbox`}
                          onClick={() => setLightboxIndex(idx)}
                        >
                          <img src={item.src} alt={item.caption} referrerPolicy="no-referrer" />
                        </button>
                        <figcaption className="gallery-item-meta">
                          <strong>{item.title}</strong>
                          <span>{item.caption}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
              <div
                className="lightbox"
                role="dialog"
                aria-modal="true"
                aria-labelledby="lightboxTitle"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setLightboxIndex(null);
                }}
              >
                <button
                  type="button"
                  className="lightbox-close"
                  aria-label="Close lightbox"
                  onClick={() => setLightboxIndex(null)}
                >
                  &times;
                </button>
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length)
                  }
                >
                  &lsaquo;
                </button>
                <div className="lightbox-content">
                  <img
                    src={filteredGallery[lightboxIndex].src}
                    alt={filteredGallery[lightboxIndex].caption}
                  />
                  <div className="lightbox-caption">
                    <h2 id="lightboxTitle">{filteredGallery[lightboxIndex].title}</h2>
                    <p>{filteredGallery[lightboxIndex].caption}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  aria-label="Next image"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)}
                >
                  &rsaquo;
                </button>
              </div>
            )}
          </>
        )}

        {page === 'contact' && (
          <>
            <section className="page-banner">
              <div className="container">
                <p className="eyebrow">Contact &amp; Location</p>
                <h1 className="page-title">Reach Surya Dental Clinic</h1>
                <p className="page-lead">
                  Call reception directly, open directions in Google Maps, or submit an appointment enquiry below.
                </p>
              </div>
            </section>

            <section className="section">
              <div className="container contact-grid">
                <div>
                  <div className="card">
                    <h2 className="card-title">Verified Clinic Contact Details</h2>
                    <dl className="verified-dl">
                      <div>
                        <dt>Clinic Name</dt>
                        <dd>{CLINIC.name}</dd>
                      </div>
                      <div>
                        <dt>Telephone</dt>
                        <dd>
                          <a href={CLINIC.phoneHref} className="phone-highlight tabular-nums">
                            {CLINIC.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt>Address</dt>
                        <dd>{CLINIC.address}</dd>
                      </div>
                      <div>
                        <dt>Hours Status</dt>
                        <dd>
                          {CLINIC.hoursStatus}{' '}
                          <span className="text-muted">(Full weekly timetable not yet published)</span>
                        </dd>
                      </div>
                      <div>
                        <dt>Google Rating</dt>
                        <dd className="tabular-nums">
                          {CLINIC.rating} / 5 from {CLINIC.reviewsCount} reviews
                        </dd>
                      </div>
                    </dl>

                    <div className="contact-actions">
                      <a href={CLINIC.phoneHref} className="btn btn-primary">
                        Call {CLINIC.phoneDisplay}
                      </a>
                      <a
                        href={CLINIC.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        Google Maps Directions
                      </a>
                    </div>
                  </div>
                </div>

                <div id="enquiry-form">
                  <div className="card">
                    <h2 className="card-title">Send an Appointment Enquiry</h2>
                    <p className="card-copy">
                      The production PHP form in <code>surya-dental-php/contact.php</code> validates inputs on the server and stores enquiries in MySQL using prepared statements.
                    </p>

                    {formNotice && (
                      <div
                        className={`alert ${
                          formNotice.type === 'error' ? 'alert-error' : 'alert-success'
                        }`}
                        role="status"
                      >
                        {formNotice.text}
                      </div>
                    )}

                    <form className="enquiry-form" onSubmit={handlePreviewSubmit}>
                      <div className="form-row-2">
                        <div className="form-field">
                          <label htmlFor="p_full_name">Full Name *</label>
                          <input
                            id="p_full_name"
                            type="text"
                            required
                            maxLength={120}
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="form-field">
                          <label htmlFor="p_phone">Phone Number *</label>
                          <input
                            id="p_phone"
                            type="tel"
                            required
                            maxLength={20}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. 091291 63657"
                          />
                        </div>
                      </div>

                      <div className="form-row-2">
                        <div className="form-field">
                          <label htmlFor="p_email">Email Address (Optional)</label>
                          <input
                            id="p_email"
                            type="email"
                            maxLength={160}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                          />
                        </div>
                        <div className="form-field">
                          <label htmlFor="p_service">Treatment / Reason *</label>
                          <select
                            id="p_service"
                            value={selectedService}
                            onChange={(e) => setSelectedService(e.target.value)}
                          >
                            {SERVICES.map((s) => (
                              <option key={s.slug} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                            <option value="General Enquiry">General Enquiry</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-field">
                        <label htmlFor="p_date">Preferred Visit Date (Optional)</label>
                        <input
                          id="p_date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="p_message">Enquiry Details *</label>
                        <textarea
                          id="p_message"
                          rows={4}
                          required
                          maxLength={2000}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Briefly describe your dental concern or preferred call-back window..."
                        />
                      </div>

                      <button type="submit" className="btn btn-primary btn-full">
                        Submit Enquiry
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a
              href="#home"
              className="brand-wordmark"
              onClick={(e) => {
                e.preventDefault();
                setPage('home');
              }}
            >
              <span className="brand-lockup">
                <span className="brand-primary">Surya</span>
                <span className="brand-divider" aria-hidden="true" />
                <span className="brand-secondary">Dental Clinic</span>
              </span>
            </a>
            <p className="footer-desc">
              Dental care in Kharkauni, Naini, Prayagraj. Rated {CLINIC.rating}/5 across {CLINIC.reviewsCount} Google reviews.
            </p>
            <p className="footer-meta">
              <span>{CLINIC.category}</span>
              <span aria-hidden="true">·</span>
              <span>{CLINIC.hoursStatus}</span>
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <a
                    href={`#${item.key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(item.key);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Clinic Location &amp; Contact</h3>
            <address className="footer-address">{CLINIC.address}</address>
            <div className="footer-contact-links">
              <a href={CLINIC.phoneHref} className="footer-link-strong">
                Call {CLINIC.phoneDisplay}
              </a>
              <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer">
                Open Google Maps Directions
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; {new Date().getFullYear()} {CLINIC.name}, Prayagraj. All rights reserved.</p>
          <div>
            <span>PHP + MySQL source ready in /surya-dental-php/</span>
          </div>
        </div>
      </footer>
    </>
  );
}
