import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock, Linkedin, Mail, MapPin, PhoneCall } from 'lucide-react';
import {
  CAARE_ASSETS,
  CONTACT_INFO,
  NEWS_ARCHIVE_GALLERY,
  NEWS_ARTICLES,
  WHO_WE_ARE,
} from '../data/caareData';

/* About Us Page — Houses "Who We Are", Core Team, and Strategic Advisory Board */
export function AboutPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>About Us</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Who We Are</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>{WHO_WE_ARE.headline}</h1>
              <p className="hero-lead">{WHO_WE_ARE.intro}</p>
              <ul className="checklist-2col">
                {WHO_WE_ARE.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} color="#2B65BF" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ padding: '1rem 1.25rem', background: '#FFFFFF', border: '1px solid var(--border-subtle)', borderLeft: '4px solid var(--ags-emerald)', borderRadius: '10px' }}>
                <strong style={{ display: 'block', color: 'var(--ags-navy-dark)' }}>{WHO_WE_ARE.experienceTitle}</strong>
                <span style={{ fontSize: '0.88rem' }}>{WHO_WE_ARE.experienceDesc}</span>
              </div>
            </div>
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.whoWeArePhoto} alt="Caare Who We Are Teleconsultation" style={{ maxHeight: '460px' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">Our Team</span><h2 className="sec-title">Core Team</h2></div>
          <div className="grid-5">
            {WHO_WE_ARE.coreTeam.map((m) => (
              <div className="team-card" key={m.name}>
                <img className="team-avatar-square" src={m.photo} alt={m.name} />
                <div className="team-card-body">
                  <span className="team-role">{m.role}</span>
                  <div className="team-name">{m.name}</div>
                  <p className="team-bio">{m.bio}</p>
                  <div className="team-social-row">
                    {m.linkedin && (
                      <a
                        className="team-social-btn"
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} LinkedIn`}
                      >
                        <Linkedin size={14} />
                        <span>LinkedIn</span>
                      </a>
                    )}
                    {m.email && (
                      <a
                        className="team-social-btn"
                        href={`mailto:${m.email}`}
                        aria-label={`Email ${m.name}`}
                      >
                        <Mail size={14} />
                        <span>Email</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">Strategic Guidance</span><h2 className="sec-title">Advisors</h2></div>
          <div className="grid-5">
            {WHO_WE_ARE.advisors.map((a) => (
              <div className="team-card" key={a.name}>
                <img className="team-avatar-square" src={a.photo} alt={a.name} />
                <div className="team-card-body">
                  <span className="team-role">{a.role}</span>
                  <div className="team-name">{a.name}</div>
                  <p className="team-bio" style={{ marginBottom: 0 }}>{a.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ marginTop: '2.5rem' }}>
            <div className="media-card">
              <img src={CAARE_ASSETS.aboutGraphic} alt="Caare Healthcare Ecosystem" style={{ height: '280px', objectFit: 'contain', background: '#FFFFFF', padding: '1rem' }} />
              <div className="media-card-body"><strong>Caare Health Ecosystem</strong></div>
            </div>
            <div className="media-card">
              <img src={CAARE_ASSETS.smartClinicExterior} alt="Caare Smart Clinic Launch Team" style={{ height: '280px' }} />
              <div className="media-card-body"><strong>Caare Smart Clinic Team</strong></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>News &amp; Articles</span></div>
          <span className="sec-kicker">From Blog • Recognition &amp; Field Milestones</span>
          <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Caare News, Awards &amp; Photo Archive</h1>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="grid-2">
            {NEWS_ARTICLES.map((art) => (
              <div className="media-card" id={art.id} key={art.id}>
                <img src={art.image} alt={art.title} style={{ height: '240px' }} />
                <div className="media-card-body">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--ags-emerald)', marginBottom: '0.4rem' }}>
                    {art.date} • {art.category}
                  </span>
                  <h2 className="card-title">{art.title}</h2>
                  <p className="card-text">{art.summary}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: 'auto', alignItems: 'center' }}>
                    <Link className="card-link" style={{ marginTop: 0 }} to={art.route}>{art.cta} →</Link>
                    {art.externalUrl && (
                      <a
                        className="card-link"
                        style={{ marginTop: 0, color: 'var(--ags-navy)' }}
                        href={art.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Read Winner Feature <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3.5rem' }}>
            <div className="sec-header"><span className="sec-kicker">Field &amp; Award Archive</span><h2 className="sec-title">Tribal Telemedicine Clinic Launch &amp; Recognition Gallery</h2></div>
            <div className="grid-4">
              {NEWS_ARCHIVE_GALLERY.map((item) => (
                <div className="media-card" key={item.title}>
                  <img src={item.src} alt={item.title} />
                  <div className="media-card-body" style={{ padding: '0.9rem 1rem' }}><strong style={{ fontSize: '0.86rem', color: 'var(--ags-navy-dark)' }}>{item.title}</strong></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const CONTACT_SOCIALS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/Caare.in',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/Caare_in',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.1 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.19 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.11 12.11 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/caare',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/caare.in/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: CONTACT_INFO.whatsappUrl,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="contact-hero-sec">
        <div className="container">
          <span className="contact-badge">Contact Us</span>
          <h1 className="contact-hero-title">Let&apos;s Discuss!</h1>
          <p className="contact-hero-sub">
            Let&apos;s have a detailed discussion about Caare and its impact on healthcare accessibility and innovation.
          </p>
          <p className="contact-social-label">Follow us on social media :</p>
          <div className="contact-social-row">
            {CONTACT_SOCIALS.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                title={soc.label}
                className="contact-social-circle"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-cards-band">
        <div className="container">
          <div className="contact-info-grid-4">
            <div className="contact-info-card">
              <div className="contact-card-head">
                <span className="contact-icon-ring"><MapPin size={20} strokeWidth={1.6} /></span>
                <div>
                  <h2 className="contact-card-title">Location</h2>
                  <div className="contact-card-sub">Visit us at :</div>
                </div>
              </div>
              <p className="contact-card-val">
                {CONTACT_INFO.address.replace(' – ', ' - ')}
              </p>
            </div>

            <div className="contact-info-card">
              <div className="contact-card-head">
                <span className="contact-icon-ring"><PhoneCall size={20} strokeWidth={1.6} /></span>
                <div>
                  <h2 className="contact-card-title">24/7 Service</h2>
                  <div className="contact-card-sub">Call us on :</div>
                </div>
              </div>
              <p className="contact-card-val">
                <a href="tel:+918897208298">+91- 8897208298</a>
              </p>
            </div>

            <div className="contact-info-card">
              <div className="contact-card-head">
                <span className="contact-icon-ring"><Mail size={20} strokeWidth={1.6} /></span>
                <div>
                  <h2 className="contact-card-title">Drop A Line</h2>
                  <div className="contact-card-sub">Mail address :</div>
                </div>
              </div>
              <p className="contact-card-val">
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </p>
            </div>

            <div className="contact-info-card">
              <div className="contact-card-head">
                <span className="contact-icon-ring"><Clock size={20} strokeWidth={1.6} /></span>
                <div>
                  <h2 className="contact-card-title">Office Hours</h2>
                  <div className="contact-card-sub">Opening Time :</div>
                </div>
              </div>
              <p className="contact-card-val">{CONTACT_INFO.hours}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="sec-kicker">Direct Inquiry</span>
              <h2 className="sec-title">Start a Conversation With Caare</h2>
              <p className="sec-desc" style={{ marginBottom: '1.5rem' }}>
                Connect with {CONTACT_INFO.company} for partnerships, Caare Super App deployments, Heart AI, Oral AI, MedRep 360, or clinical support.
              </p>
              <div className="wide-banner" style={{ marginBottom: 0 }}>
                <img src={CAARE_ASSETS.contactBanner} alt="Contact Caare Healthcare" style={{ maxHeight: '360px', objectFit: 'contain' }} />
              </div>
            </div>

            <div className="form-card">
              <h3 className="card-title">Send Us a Message</h3>
              <p className="card-text" style={{ marginBottom: '1.25rem' }}>Our team responds within one business day.</p>
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" type="text" placeholder="Dr. / Mr. / Ms. Full Name" required /></div>
                <div className="form-group"><label className="form-label">Email or Phone</label><input className="form-input" type="text" placeholder="name@organization.com / +91..." required /></div>
                <div className="form-group">
                  <label className="form-label">Product or Solution</label>
                  <select className="form-input">
                    <option>Caare Super App</option>
                    <option>Heart AI</option>
                    <option>Oral AI</option>
                    <option>MedRep 360</option>
                    <option>Rural Clinics / Elderly Care / Mental Health</option>
                    <option>Bionn Wearable / ABHA ID</option>
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Message</label><textarea className="form-input" rows="4" placeholder="Tell us about your requirements..." /></div>
                <button className="btn-primary-ags" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Send Inquiry →</button>
                {submitted && (
                  <p style={{ marginTop: '0.85rem', color: 'var(--ags-emerald)', fontWeight: 700, fontSize: '0.88rem' }}>
                    Inquiry captured in preview! Connect this form to your backend or WordPress endpoint for live delivery.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Legal &amp; Policies</span></div>
          <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.8rem)' }}>Privacy Policy, Terms &amp; Refund Policy</h1>
        </div>
      </section>
      <section className="sec">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" id="privacy"><h2 className="card-title">Privacy Policy</h2><p className="card-text" style={{ marginBottom: 0 }}>{CONTACT_INFO.company} protects patient and clinician health data in compliance with ABDM and applicable Indian healthcare data protection standards.</p></div>
          <div className="card" id="terms"><h2 className="card-title">Terms &amp; Conditions</h2><p className="card-text" style={{ marginBottom: 0 }}>Use of Caare Super App, Heart AI, Oral AI, MedRep 360, and telemedicine services is governed by clinical consent and applicable healthcare regulations.</p></div>
          <div className="card" id="refund"><h2 className="card-title">Refund and Returns Policy</h2><p className="card-text" style={{ marginBottom: 0 }}>For consultation rescheduling or billing inquiries, contact {CONTACT_INFO.email} or {CONTACT_INFO.phone}.</p></div>
        </div>
      </section>
    </>
  );
}
