import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  CAARE_ASSETS,
  CLINIC_GALLERY,
  CONTACT_INFO,
  ELDERLY_GALLERY,
  SOLUTIONS_LIST,
  WHAT_WE_OFFER,
} from '../data/caareData';

/* Solutions Overview Page — Houses "What We Offer (Healthcare Software as a Service)" + All Solutions */
export function SolutionsOverviewPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Solutions &amp; What We Offer</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">What We Offer • Healthcare Software as a Service</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Comprehensive Phygital Care &amp; Digital Health Solutions</h1>
              <p className="hero-lead">
                Accredited by India’s National Health Authority (NHA) and certified under ABDM, Caare combines hybrid Smart Clinics, remote specialty care, wearables, and ABHA digital health records.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">Make An Appointment <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/products/caare-app">Explore Caare App →</Link>
              </div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.vellaradaAbbott} alt="Caare Healthcare Solutions" style={{ maxHeight: '380px' }} /></div>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER — Moved off Home onto this related Solutions page */}
      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">What We Offer</span>
            <h2 className="sec-title">Healthcare Software as a Service</h2>
            <p className="sec-desc">Six core pillars powering Caare’s accredited, hybrid healthcare delivery network across India.</p>
          </div>
          <div className="grid-3">
            {WHAT_WE_OFFER.map((item) => (
              <div className="card" key={item.title}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
                    <CheckCircle2 size={18} color="#2B65BF" />
                    <h3 className="card-title" style={{ marginBottom: 0 }}>{item.title}</h3>
                  </div>
                  <p className="card-text" style={{ marginBottom: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL SOLUTIONS */}
      <section className="sec">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Care &amp; Ecosystem Solutions</span>
            <h2 className="sec-title">Explore Each Caare Solution</h2>
          </div>
          <div className="grid-3">
            {SOLUTIONS_LIST.map((sol) => (
              <div className="media-card" key={sol.id}>
                <img src={sol.image} alt={sol.name} className={sol.id === 'bionn' ? 'img-contain' : ''} />
                <div className="media-card-body">
                  <span className="sec-kicker" style={{ marginBottom: '0.3rem' }}>{sol.category}</span>
                  <h3 className="card-title">{sol.name}</h3>
                  <p className="card-text">{sol.shortDesc}</p>
                  <Link className="card-link" to={sol.route}><span>Explore {sol.name}</span> <ArrowRight size={15} /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function RuralClinicsPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/solutions">Solutions</Link> / <span>Rural Clinics</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Phygital Clinics (Physical + Digital)</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Bridging the Gap: Phygital Clinics Transform Rural Healthcare</h1>
              <p className="hero-lead">
                Combining the trust of a physical local clinic with specialist telemedicine, point-of-care diagnostics, and pharmacy services across Kerala, UP, Jharkhand, MP, and Rajasthan.
              </p>
              <div className="btn-row">
                <Link className="btn-primary-ags" to="/products/caare-app">See Caare Super App →</Link>
                <Link className="btn-secondary-ags" to="/contact">Partner With Us →</Link>
              </div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.vellaradaAbbott} alt="Caare Rural Clinics" style={{ maxHeight: '380px' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="wide-banner"><img src={CAARE_ASSETS.ruralClinicsBanner} alt="Caare Rural Clinics Banner" /></div>
          <div className="grid-3">
            <div className="card"><h3 className="card-title">The Perfect Blend</h3><p className="card-text">A local primary clinician is always available in-clinic for initial consultations, vitals, and community trust.</p></div>
            <div className="card"><h3 className="card-title">Specialist Care at Fingertips</h3><p className="card-text">Patients connect remotely with urban specialists via secure telemedicine without long-distance travel.</p></div>
            <div className="card"><h3 className="card-title">Point-of-Care Diagnostics</h3><p className="card-text">Rapid diagnostic devices integrated inside clinics deliver faster test results and informed treatment plans.</p></div>
          </div>
          <img src={CAARE_ASSETS.phygitalDiagram} alt="Caare Phygital Clinic Model" className="centered-feature-img" />
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">Regional Footprint</span><h2 className="sec-title">Caare Clinics &amp; Activities Across India</h2></div>
          <div className="grid-4">
            {CLINIC_GALLERY.map((item) => (
              <div className="media-card" key={item.title}>
                <img src={item.src} alt={item.title} />
                <div className="media-card-body" style={{ padding: '0.9rem 1rem' }}>
                  <strong style={{ fontSize: '0.88rem', color: 'var(--ags-navy-dark)' }}>{item.title}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ElderlyCarePage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/solutions">Solutions</Link> / <span>Elderly Care</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Geriatric &amp; Senior Living Care</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Caare Assisted Telemedicine for Seniors</h1>
              <p className="hero-lead">
                Delivering specialist geriatric care in familiar settings, improving continuity of care, enabling proactive vital monitoring, and eliminating difficult hospital travel.
              </p>
              <div className="btn-row"><Link className="btn-primary-ags" to="/contact">Schedule Consultation →</Link></div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.elderlyMain} alt="Caare Elderly Care" style={{ maxHeight: '380px' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="wide-banner"><img src={CAARE_ASSETS.elderlyBanner} alt="Caare Elderly Care Banner" /></div>
          <div className="grid-3">
            <div className="card"><h3 className="card-title">Reduced Travel Burden</h3><p className="card-text">Eliminates exhausting trips to doctors’ offices for seniors with mobility limitations or chronic conditions.</p></div>
            <div className="card"><h3 className="card-title">Continuity of Care</h3><p className="card-text">Familiar on-site nurses collaborate smoothly with specialists for seamless ongoing treatment.</p></div>
            <div className="card"><h3 className="card-title">Proactive Monitoring &amp; Lower Cost</h3><p className="card-text">Regular vital check-ins detect issues early and minimize avoidable hospitalizations.</p></div>
          </div>
          <div className="sub-hero-grid" style={{ marginTop: '2.5rem' }}>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.elderlySolution} alt="Ashiana Senior Living Care" style={{ maxHeight: '360px' }} /></div>
            <div>
              <span className="sec-kicker">Senior Living Impact</span>
              <h2 className="sec-title">“Seniors favor Caare for its user-friendly interface via health workers and accessible healthcare options.”</h2>
              <p className="sec-desc">Abhishek Prasad, Manager, Ashiana Senior Living</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">Field Moments</span><h2 className="sec-title">Elderly Care in Action</h2></div>
          <div className="grid-3">
            {ELDERLY_GALLERY.map((item) => (
              <div className="media-card" key={item.title}>
                <img src={item.src} alt={item.title} />
                <div className="media-card-body" style={{ padding: '0.95rem 1.1rem' }}><strong style={{ color: 'var(--ags-navy-dark)' }}>{item.title}</strong></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function BionnPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/solutions">Solutions</Link> / <span>Bionn</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Deepmouli Innovations • bionn.online</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Democratizing Contactless &amp; Wearable Health Monitoring</h1>
              <p className="hero-lead">
                Bionn combines multi-sensor fusion (ECG, BP, SpO₂, temperature) with AI-driven biomarker prediction (HbA1c, cholesterol) in a single, affordable wearable, delivering continuous, non-invasive, medical-grade monitoring at a fraction of the cost.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.bionnUrl} target="_blank" rel="noopener noreferrer">Visit bionn.online <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/products/heart-ai">See Heart AI →</Link>
              </div>
            </div>
            <div className="hero-photo-frame hero-photo-fit">
              <img src={CAARE_ASSETS.bionnGraphic} alt="Bionn Wearable Multi-Sensor Fusion & Edge AI Architecture" style={{ maxHeight: '380px', padding: '0.75rem' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Pioneering AI-Driven Health Monitoring</span>
            <h2 className="sec-title">Bridging Clinical Accuracy and Everyday Accessibility</h2>
            <p className="sec-desc">
              Unlike episodic tests or unreliable wearables, Bionn is designed by the Caare Healthtech founding team to enable preventive healthcare at scale across urban and rural India.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3 className="card-title">Proactive Care</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Detects early signs of cardiovascular and metabolic risks through continuous multi-sensor fusion and AI biomarker prediction (HbA1c, cholesterol).</p>
            </div>
            <div className="card">
              <h3 className="card-title">Accessible &amp; Offline-Capable</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Works seamlessly on low-cost devices and remains offline-capable for rural use, bringing medical-grade monitoring beyond major cities.</p>
            </div>
            <div className="card">
              <h3 className="card-title">Privacy-First Edge AI</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Performs on-device AI processing with no raw data transmission, paired with ABDM compliance for seamless EHR interoperability.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Regulatory, IP &amp; Strategic Foundation</span>
            <h2 className="sec-title">Backed by Patent, MD-13 License &amp; Analog Devices NDA</h2>
            <p className="sec-desc">
              Built on proven Caare Healthtech expertise, including India’s first rPPG-based contactless vital monitoring and Ayushman Bharat Digital Mission (ABDM) EHR integration.
            </p>
          </div>
          <div className="grid-3">
            <div className="media-card">
              <img className="img-contain" src={CAARE_ASSETS.bionnPatent} alt="Provisional Patent - Intellectual Property India" style={{ height: '150px' }} />
              <div className="media-card-body">
                <h3 className="card-title" style={{ fontSize: '1.08rem' }}>Provisional Patent</h3>
                <p className="card-text" style={{ marginBottom: 0 }}>Proprietary multi-sensor fusion and AI biomarker prediction architecture protected by a provisional patent.</p>
              </div>
            </div>
            <div className="media-card">
              <img className="img-contain" src={CAARE_ASSETS.bionnCdsco} alt="CDSCO MD-13 License" style={{ height: '150px' }} />
              <div className="media-card-body">
                <h3 className="card-title" style={{ fontSize: '1.08rem' }}>MD-13 License</h3>
                <p className="card-text" style={{ marginBottom: 0 }}>Supported by CDSCO MD-13 licensing for medical-grade clinical testing and regulatory compliance.</p>
              </div>
            </div>
            <div className="media-card">
              <img className="img-contain" src={CAARE_ASSETS.bionnAnalogDevices} alt="Analog Devices NDA" style={{ height: '150px' }} />
              <div className="media-card-body">
                <h3 className="card-title" style={{ fontSize: '1.08rem' }}>NDA with Analog Devices</h3>
                <p className="card-text" style={{ marginBottom: 0 }}>Backed by a Non-Disclosure Agreement (NDA) with Analog Devices for medical-grade sensing hardware.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AbhaIdPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>ABHA ID</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Ayushman Bharat Digital Mission (ABDM)</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Unlock Your Health. Secure, Simple, Centralized.</h1>
              <p className="hero-lead">
                ABHA stores prescriptions, lab reports, and health records in one secure digital account. Log in to Caare and finish ABHA registration in minutes using your Aadhaar ID.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">Open Caare App <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="hero-photo-frame hero-photo-fit"><img src={CAARE_ASSETS.abha1} alt="Caare ABHA ID" style={{ maxHeight: '380px', padding: '0.75rem' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="grid-4">
            {[
              { img: CAARE_ASSETS.abha1, title: 'Step 1: Log in to Caare' },
              { img: CAARE_ASSETS.abha2, title: 'Step 2: Visit Profile' },
              { img: CAARE_ASSETS.abha3, title: 'Step 3: Link Aadhaar ID' },
              { img: CAARE_ASSETS.abha4, title: 'Step 4: Access ABHA Records' },
            ].map((s) => (
              <div className="media-card" key={s.title}>
                <img className="img-contain" src={s.img} alt={s.title} style={{ height: '270px' }} />
                <div className="media-card-body"><strong style={{ color: 'var(--ags-navy-dark)' }}>{s.title}</strong></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
