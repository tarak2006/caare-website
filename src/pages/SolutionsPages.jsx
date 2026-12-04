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
                <img src={sol.image} alt={sol.name} />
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
          <div className="wide-banner" style={{ marginTop: '2.25rem' }}>
            <img src={CAARE_ASSETS.phygitalDiagram} alt="Caare Phygital Clinic Model" style={{ maxHeight: '420px', objectFit: 'contain', margin: '0 auto', padding: '1rem' }} />
          </div>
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
                Delivering specialist geriatric care in familiar settings — improving continuity of care, enabling proactive vital monitoring, and eliminating difficult hospital travel.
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
              <p className="sec-desc">— Abhishek Prasad, Manager, Ashiana Senior Living</p>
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

export function MentalHealthPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/solutions">Solutions</Link> / <span>Mental Health</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Specialist Connect • Triage Telehealth Model</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Addressing the Rural Mental Health Crisis</h1>
              <p className="hero-lead">
                Confidential remote assessment, rapid clinical triage, and stigma-free video consultations connecting rural patients with qualified mental health specialists.
              </p>
              <div className="btn-row"><Link className="btn-primary-ags" to="/contact">Connect With Us →</Link></div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.getInvolvedPhoto} alt="Caare Mental Health" style={{ maxHeight: '380px' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="wide-banner"><img src={CAARE_ASSETS.mentalHealthBanner} alt="Caare Mental Health Banner" /></div>
          <div className="grid-2">
            <div className="card"><h3 className="card-title">01. Comprehensive Assessment &amp; Triage</h3><p className="card-text">Remote evaluation via video, phone, and standardized questionnaires prioritizes urgent needs and creates tailored care plans.</p></div>
            <div className="card"><h3 className="card-title">02. Expanded Specialist Access</h3><p className="card-text">Connects rural communities directly to urban psychiatrists and counselors for therapy and medication management.</p></div>
            <div className="card"><h3 className="card-title">03. Stigma Reduction</h3><p className="card-text">Confidential telehealth empowers individuals to seek care privately alongside local community mental health education.</p></div>
            <div className="card"><h3 className="card-title">04. Cost-Effective &amp; Sustainable</h3><p className="card-text">Reduces infrastructure barriers and prevents severe escalation through continuous follow-up and outcomes tracking.</p></div>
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
              <span className="sec-kicker">Wearable &amp; AI Biomarker Analytics</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Bionn Smart Health Wearable Band</h1>
              <p className="hero-lead">
                Combines medical-grade multi-sensor tracking (HR, HRV, BP, SpO₂, ECG, temperature, and motion) with proprietary AI sensor fusion to predict critical biomarkers like HbA1c and cholesterol.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.bionnUrl} target="_blank" rel="noopener noreferrer">Visit bionn.online <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/products/heart-ai">See Heart AI →</Link>
              </div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.videoVitals} alt="Bionn Biomarker Tracking" style={{ maxHeight: '380px' }} /></div>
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
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.abha1} alt="Caare ABHA ID" style={{ maxHeight: '380px', padding: '1rem' }} /></div>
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
                <img src={s.img} alt={s.title} style={{ height: '270px', objectFit: 'contain', background: '#F8FAFC', padding: '0.5rem' }} />
                <div className="media-card-body"><strong style={{ color: 'var(--ags-navy-dark)' }}>{s.title}</strong></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
