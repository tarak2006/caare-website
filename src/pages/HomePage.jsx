import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, HeartPulse, ScanFace } from 'lucide-react';
import {
  CAARE_ASSETS,
  CONTACT_INFO,
  NEWS_ARTICLES,
  PRODUCTS_DATA,
  SOLUTIONS_LIST,
  STATS,
  TESTIMONIALS,
} from '../data/caareData';

export default function HomePage() {

  return (
    <>
      {/* 1. AGS HEALTH-INSPIRED EXECUTIVE HERO */}
      <section className="ags-hero">
        <div className="container">
          <div className="ags-hero-grid">
            <div>
              <div className="eyebrow-chip">
                <img src={CAARE_ASSETS.smartClinicBadge} alt="Caare Smart Clinic" />
                <span>NHA Accredited • ABDM Integrated • Phygital Health AI</span>
              </div>
              <h1 className="hero-h1">
                Connected Care &amp; Clinical AI, <span>Orchestrated</span> to Scale.
              </h1>
              <p className="hero-lead">
                Caare unites our flagship <strong>Caare Super App</strong> — integrating{' '}
                <strong>Heart AI</strong> and <strong>Oral AI</strong> — alongside{' '}
                <strong>MedRep 360</strong> and phygital clinic solutions to deliver specialized healthcare close to home.
              </p>
              <div className="btn-row">
                <Link className="btn-primary-ags" to="/products/caare-app">
                  <span>Explore Caare App</span>
                  <ArrowRight size={17} />
                </Link>
                <a className="btn-navy-ags" href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <span>Make An Appointment</span>
                  <ArrowUpRight size={17} />
                </a>
                <Link className="btn-secondary-ags" to="/solutions">
                  Explore Solutions
                </Link>
              </div>
            </div>

            <div className="hero-visual-stack">
              <div className="hero-photo-frame">
                <img src={CAARE_ASSETS.smartClinicHero} alt="Caare Smart Clinic Team & Community Care" />
              </div>
              <div className="hero-floating-kpi">
                <div className="kpi-cell">
                  <strong>25K+</strong>
                  <span>Happy Patients</span>
                </div>
                <div className="kpi-cell">
                  <strong>200+</strong>
                  <span>Specialist Doctors</span>
                </div>
                <div className="kpi-cell">
                  <strong>50K</strong>
                  <span>Problems Solved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & ECOSYSTEM STRIP */}
      <div className="trust-strip">
        <div className="container">
          <div className="trust-strip-inner">
            <span className="trust-label">Integrated Digital Health Ecosystem</span>
            <div className="trust-badges">
              <Link className="trust-pill" to="/products/caare-app"><span className="trust-dot" />Caare Super App</Link>
              <Link className="trust-pill" to="/products/heart-ai"><span className="trust-dot" />Heart AI</Link>
              <Link className="trust-pill" to="/products/oral-ai"><span className="trust-dot" />Oral AI</Link>
              <Link className="trust-pill" to="/products/medrep-360"><span className="trust-dot" />MedRep 360</Link>
              <Link className="trust-pill" to="/abha-id"><span className="trust-dot" />ABDM &amp; ABHA ID</Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3. PRODUCTS SHOWCASE (Symmetric Uniform Executive White Cards, AGS Style) */}
      <section className="sec">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Our Products</span>
            <h2 className="sec-title">Enterprise AI Platforms Engineered for Clinics, Camps &amp; Pharma</h2>
            <p className="sec-desc">
              Built on unified clinical intelligence — pairing our Caare Super App for camp and clinic operations with autonomous physician detailing via MedRep 360.
            </p>
          </div>

          <div className="products-split">
            {/* MAIN PRODUCT 1: CAARE SUPER APP */}
            <div className="product-panel-uniform">
              <div>
                <div className="product-panel-head">
                  <div>
                    <span className="product-badge-tag">Clinical Platform • app.caare.in</span>
                    <h3 className="card-title" style={{ fontSize: '1.55rem', marginTop: '0.65rem' }}>
                      {PRODUCTS_DATA.caareApp.name}
                    </h3>
                  </div>
                  <a
                    href={PRODUCTS_DATA.caareApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-ags"
                    style={{ padding: '0.45rem 0.95rem', fontSize: '0.8rem' }}
                  >
                    Open App <ArrowUpRight size={14} />
                  </a>
                </div>

                <p className="card-text" style={{ marginBottom: '0.75rem' }}>
                  {PRODUCTS_DATA.caareApp.summary}
                </p>

                <ul className="product-bullets-clean">
                  {PRODUCTS_DATA.caareApp.capabilities.slice(0, 4).map((cap, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="btn-row" style={{ marginTop: '0.5rem' }}>
                <Link className="btn-primary-ags" to="/products/caare-app">
                  <span>Explore Caare Super App</span>
                  <ArrowRight size={16} />
                </Link>
                <a className="btn-secondary-ags" href={PRODUCTS_DATA.caareApp.guideUrl} target="_blank" rel="noopener noreferrer">
                  User Guide <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* MAIN PRODUCT 2: MEDREP 360 (Uniform Matching White Card) */}
            <div className="product-panel-uniform navy-accent">
              <div>
                <div className="product-panel-head">
                  <div>
                    <span className="product-badge-tag navy">Pharma Engagement AI • medrep360.cc</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginTop: '0.65rem' }}>
                      <img src={CAARE_ASSETS.medrepLogo} alt="MedRep 360 Logo" style={{ width: '34px', height: '34px', objectFit: 'contain' }} />
                      <h3 className="card-title" style={{ fontSize: '1.55rem', marginBottom: 0 }}>
                        {PRODUCTS_DATA.medrep360.name}
                      </h3>
                    </div>
                  </div>
                  <a
                    href={PRODUCTS_DATA.medrep360.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-ags"
                    style={{ padding: '0.45rem 0.95rem', fontSize: '0.8rem' }}
                  >
                    Visit Site <ArrowUpRight size={14} />
                  </a>
                </div>

                <p className="card-text" style={{ marginBottom: '0.75rem' }}>
                  {PRODUCTS_DATA.medrep360.summary}
                </p>

                <ul className="product-bullets-clean">
                  {PRODUCTS_DATA.medrep360.capabilities.map((cap, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} color="#002677" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="btn-row" style={{ marginTop: '0.5rem' }}>
                <Link className="btn-navy-ags" to="/products/medrep-360">
                  <span>Explore MedRep 360</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  className="btn-secondary-ags"
                  href={PRODUCTS_DATA.medrep360.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>medrep360.cc</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* SEPARATE HIGHLIGHTED SUB-PRODUCTS: HEART AI & ORAL AI (PART OF CAARE SUPER APP) */}
          <div className="subproducts-showcase-band">
            <div className="subproducts-band-head">
              <div>
                <span className="sec-kicker" style={{ marginBottom: '0.2rem' }}>Part of Caare Super App</span>
                <h3 className="subproducts-band-title">Integrated AI Screening Modules Built Into Caare Super App</h3>
              </div>
              <Link className="card-link" style={{ marginTop: 0 }} to="/products/caare-app">
                See Full Super App Workflow →
              </Link>
            </div>

            <div className="products-split">
              {PRODUCTS_DATA.caareApp.subProducts.map((sub) => (
                <div className="subproduct-highlight-card" key={sub.id}>
                  <div className="subproduct-highlight-top">
                    <img className="subproduct-highlight-img" src={sub.image} alt={sub.name} />
                    <div>
                      <span className="part-of-pill" style={{ marginBottom: '0.6rem' }}>
                        {sub.id === 'heart-ai' ? <HeartPulse size={14} /> : <ScanFace size={14} />}
                        <span>Part of Caare Super App • {sub.id === 'heart-ai' ? 'Video Vitals' : 'Dental AI'}</span>
                      </span>
                      <h4 className="card-title" style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
                        {sub.name}
                      </h4>
                      <p className="card-text" style={{ marginBottom: 0 }}>
                        {sub.summary}
                      </p>
                    </div>
                  </div>
                  <div className="btn-row" style={{ justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Synced automatically inside Caare Super App
                    </span>
                    <Link className="btn-primary-ags" style={{ padding: '0.55rem 1.2rem', fontSize: '0.86rem' }} to={sub.route}>
                      <span>Explore {sub.name}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPACT SOLUTIONS OVERVIEW STRIP */}
      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', maxWidth: '100%' }}>
            <div style={{ maxWidth: '640px' }}>
              <span className="sec-kicker">Solutions</span>
              <h2 className="sec-title">Healthcare Delivery Solutions</h2>
              <p className="sec-desc">
                Focused care models across rural clinics, senior living, and connected wearables.
              </p>
            </div>
            <Link className="btn-navy-ags" to="/solutions">
              <span>Explore All Solutions</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {SOLUTIONS_LIST.map((sol) => (
              <div className="media-card" key={sol.id}>
                <img
                  src={sol.image}
                  alt={sol.name}
                  className={sol.id === 'bionn' ? 'img-contain' : ''}
                  style={{ height: '210px' }}
                />
                <div className="media-card-body">
                  <span className="sec-kicker" style={{ marginBottom: '0.25rem' }}>{sol.category}</span>
                  <h3 className="card-title" style={{ fontSize: '1.08rem', marginBottom: '0.4rem' }}>{sol.name}</h3>
                  <p className="card-text" style={{ fontSize: '0.86rem', marginBottom: '0.9rem' }}>
                    {sol.shortDesc.length > 96 ? `${sol.shortDesc.slice(0, 96).trimEnd()}…` : sol.shortDesc}
                  </p>
                  <Link className="card-link" to={sol.route}>
                    <span>View Solution</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GET INVOLVED & IMPACT STATS DARK BAND */}
      <section className="sec bg-dark">
        <div className="container">
          <div className="ags-hero-grid" style={{ marginBottom: '3.25rem' }}>
            <div>
              <span className="sec-kicker" style={{ color: '#67B8FF' }}>Get Involved</span>
              <h2 className="sec-title">Modern &amp; Advanced Technology for You &amp; Your Family Health Care</h2>
              <p className="sec-desc">
                Cutting-edge AI screening, Smart Clinic infrastructure, and ABDM-integrated specialist telemedicine ensuring better outcomes at lower cost.
              </p>
              <div className="btn-row" style={{ marginTop: '1.75rem' }}>
                <a className="btn-primary-ags" href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <span>Make An Appointment</span>
                  <ArrowUpRight size={16} />
                </a>
                <Link
                  className="btn-secondary-ags"
                  to="/about"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
                >
                  About Us &amp; Leadership →
                </Link>
              </div>
            </div>
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.getInvolvedPhoto} alt="Caare Modern Clinical Diagnostics" style={{ maxHeight: '360px' }} />
            </div>
          </div>

          <div className="stats-grid-4" style={{ paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            {STATS.map((st) => (
              <div key={st.label}>
                <div className="stat-num">{st.value}</div>
                <div className="stat-lbl">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="sec">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Testimonials</span>
            <h2 className="sec-title">Customer Experience</h2>
            <p className="sec-desc">
              Customers consistently report positive experiences with Caare’s solutions, citing easy access to specialists, seamless care coordination, and empowerment in managing health.
            </p>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div className="card" key={t.name}>
                <div>
                  <div style={{ color: '#F59E0B', letterSpacing: '2px', marginBottom: '0.75rem' }}>★★★★★</div>
                  <p className="card-text" style={{ fontStyle: 'italic' }}>“{t.quote}”</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                  <img
                    src={t.photo}
                    alt={t.name}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 800, color: 'var(--ags-navy-dark)', fontSize: '0.95rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RECOGNITION & NEWS ARTICLES */}
      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', maxWidth: '100%' }}>
            <div>
              <span className="sec-kicker">From Blog &amp; Recognitions</span>
              <h2 className="sec-title">News, Awards &amp; Field Milestones</h2>
            </div>
            <Link className="btn-secondary-ags" to="/news">View Full Photo Archive →</Link>
          </div>
          <div className="grid-4">
            {NEWS_ARTICLES.slice(0, 4).map((art) => (
              <Link className="media-card" key={art.id} to={`/news#${art.id}`}>
                <img src={art.image} alt={art.title} style={{ height: '175px' }} />
                <div className="media-card-body">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--ags-emerald)', marginBottom: '0.4rem' }}>
                    {art.date} • {art.category}
                  </span>
                  <h3 className="card-title" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>{art.title}</h3>
                  <span className="card-link">Read Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT / LET'S JOIN FORCES */}
      <section className="sec">
        <div className="container">
          <div className="sub-hero-grid">
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.communityHWFull} alt="Caare Community Health Workers" style={{ maxHeight: '360px' }} />
            </div>
            <div>
              <span className="sec-kicker">Contact Us</span>
              <h2 className="sec-title">Let&apos;s join forces.</h2>
              <p className="sec-desc">
                Let’s combine our efforts to generate a positive and lasting impact on our communities and beyond.
              </p>
              <div style={{ margin: '1.25rem 0', padding: '1rem 1.25rem', background: 'var(--bg-gray)', borderRadius: '10px', borderLeft: '4px solid var(--ags-emerald)' }}>
                <strong style={{ display: 'block', color: 'var(--ags-navy-dark)', marginBottom: '0.2rem' }}>Address</strong>
                <span style={{ fontSize: '0.88rem' }}>{CONTACT_INFO.company} — {CONTACT_INFO.address}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.5rem', fontSize: '0.94rem' }}>
                <div><strong>Phone:</strong> <a href="tel:+918897208298" style={{ color: 'var(--ags-navy)', fontWeight: 700 }}>{CONTACT_INFO.phone}</a></div>
                <div><strong>Email:</strong> <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: 'var(--ags-navy)', fontWeight: 700 }}>{CONTACT_INFO.email}</a></div>
              </div>
              <div className="btn-row" style={{ marginTop: 0 }}>
                <Link className="btn-primary-ags" to="/contact">Contact Our Team →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
