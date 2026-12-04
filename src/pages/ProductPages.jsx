import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CAARE_ASSETS, CONTACT_INFO, PRODUCTS_DATA } from '../data/caareData';

export function CaareAppPage() {
  const { caareApp } = PRODUCTS_DATA;
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Products</span> / <span>Caare Super App</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Core Product • app.caare.in</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>{caareApp.name}</h1>
              <p className="hero-lead">{caareApp.summary}</p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={caareApp.url} target="_blank" rel="noopener noreferrer">
                  Launch Caare App <ArrowUpRight size={16} />
                </a>
                <a className="btn-secondary-ags" href={caareApp.guideUrl} target="_blank" rel="noopener noreferrer">
                  Read User Guide <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.smartClinicHero} alt="Caare Super App" style={{ maxHeight: '380px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Sub-products: Heart AI & Oral AI */}
      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Integrated AI Sub-Products</span>
            <h2 className="sec-title">Heart AI &amp; Oral AI Inside the Caare Super App</h2>
            <p className="sec-desc">
              Every camp and clinic running Caare App gains built-in contactless vital monitoring and AI-driven dental screening synced directly to the shared patient record.
            </p>
          </div>
          <div className="grid-2">
            {caareApp.subProducts.map((sub) => (
              <div className="media-card" key={sub.id}>
                <img
                  src={sub.image}
                  alt={sub.name}
                  style={{ height: '240px' }}
                />
                <div className="media-card-body">
                  <span className="sec-kicker" style={{ marginBottom: '0.35rem' }}>{sub.badge}</span>
                  <h3 className="card-title">{sub.name}</h3>
                  <p className="card-text">{sub.summary}</p>
                  <Link className="card-link" to={sub.route}>
                    <span>Explore {sub.name}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified App Workflows from app.caare.in/guide */}
      <section className="sec">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Platform Architecture</span>
            <h2 className="sec-title">Camp &amp; Clinic System on One Shared Patient Record</h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3 className="card-title">10 Role-Based Staff Workflows</h3>
              <p className="card-text">Super admin, Organisation admin, Camp manager, Registration staff, Clinic front desk, Nurse/dental assistant, Dentist/doctor, Health educator, Monitoring, and Finance — each sees only what their role needs.</p>
            </div>
            <div className="card">
              <h3 className="card-title">Vitals Red Flags &amp; Prescriptions</h3>
              <p className="card-text">Nurses record vitals with automated red-flag alerts for doctors; clinicians mark tooth charts, apply prescription templates with allergy warnings, and track camp-to-clinic referrals.</p>
            </div>
            <div className="card">
              <h3 className="card-title">EN / हिंदी Voice &amp; Day Close</h3>
              <p className="card-text">Built-in English &amp; Hindi speech-to-text, offline audio visit notes, front-desk token queues, fee receipts, Day Close reconciliation, and de-identified Excel reports.</p>
            </div>
          </div>
          <div className="wide-banner" style={{ marginTop: '2.25rem', marginBottom: 0 }}>
            <img src={CAARE_ASSETS.patientFlow} alt="Caare Patient Flow" style={{ maxHeight: '520px', objectFit: 'contain', margin: '0 auto', padding: '1rem' }} />
          </div>
        </div>
      </section>
    </>
  );
}

export function HeartAiPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products/caare-app">Caare App</Link> / <span>Heart AI</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Caare App Sub-Product • Video Vitals</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Transforming Health Monitoring with AI-Powered Video Technology</h1>
              <p className="hero-lead">
                Caare Heart AI leverages artificial intelligence and video technology to measure vital biomarkers effortlessly — using just your smartphone or tablet.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">Launch Caare App <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/contact">Request Demo →</Link>
              </div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.videoVitals} alt="Caare Heart AI Video Vitals" style={{ maxHeight: '380px' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">Key Features</span><h2 className="sec-title">Clinical Vital Biomarkers Without Extra Hardware</h2></div>
          <div className="grid-2">
            <div className="card"><h3 className="card-title">AI-Driven Biomarker Analysis</h3><p className="card-text">Measure vital health metrics like heart rate, respiratory rate, blood pressure trends, and blood oxygen through a quick video session.</p></div>
            <div className="card"><h3 className="card-title">Remote Monitoring Made Easy</h3><p className="card-text">Real-time wellness monitoring anywhere — ideal for chronic care and preventive follow-ups without frequent clinic trips.</p></div>
            <div className="card"><h3 className="card-title">User-Friendly Interface</h3><p className="card-text">Intuitive workflow designed for patients, nurses, and camp workers to capture and track vitals in seconds.</p></div>
            <div className="card"><h3 className="card-title">Secure and Private</h3><p className="card-text">Protected with modern encryption and ABDM-aligned privacy standards inside the shared patient record.</p></div>
          </div>
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">How It Works</span><h2 className="sec-title">Your Health, In Your Hands</h2></div>
          <div className="grid-3">
            <div className="card"><h3 className="card-title">01. Capture</h3><p className="card-text">Open Caare Heart AI on your smartphone or tablet and start a short contactless video session.</p></div>
            <div className="card"><h3 className="card-title">02. Analyze</h3><p className="card-text">Our AI engine analyzes video signals to extract key physiological biomarkers accurately.</p></div>
            <div className="card"><h3 className="card-title">03. Monitor</h3><p className="card-text">View results instantly, track trends over time, and share seamlessly with your Caare doctor.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}

export function OralAiPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products/caare-app">Caare App</Link> / <span>Oral AI</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Caare App Sub-Product • Dental Diagnostics</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Empowering Dentists with AI-Driven Oral Solutions</h1>
              <p className="hero-lead">
                Caare Oral AI analyzes smartphone camera photos to help dentists and camp teams detect cavities, gum disease, and oral lesions in remote areas without costly X-ray setups.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">Launch Caare App <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/contact">Schedule Demo →</Link>
              </div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.dentalReport} alt="Caare Oral AI Examination Report" style={{ maxHeight: '420px' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="wide-banner"><img src={CAARE_ASSETS.dentistryBanner1} alt="Caare Oral AI Banner" /></div>
          <div className="grid-3">
            <div className="card"><h3 className="card-title">01. Capture Images</h3><p className="card-text">Patients or camp assistants capture clear intraoral photos using a standard smartphone camera.</p></div>
            <div className="card"><h3 className="card-title">02. AI Screening &amp; Marking</h3><p className="card-text">Computer vision pinpoints each area of interest — cracks, caries, cavities, stains, gum disease, and ulcers or cancerous lesions.</p></div>
            <div className="card"><h3 className="card-title">03. Dentist Review &amp; Referral</h3><p className="card-text">Syncs into the Caare App tooth chart with prescription templates, allergy alerts, and clinic referral tracking.</p></div>
          </div>
          <div className="grid-2" style={{ marginTop: '1.75rem' }}>
            <div className="card"><h3 className="card-title">Basic Screening Model</h3><p className="card-text">Detects and marks cracks, caries, cavities, stains/calculus, gum disease, and oral ulcers or suspicious lesions.</p></div>
            <div className="card"><h3 className="card-title">Comprehensive Diagnostic Model</h3><p className="card-text">Classifies specific gum disease types and cancerous/pre-cancerous oral lesion categories for rapid specialist triage.</p></div>
          </div>
          <div className="wide-banner" style={{ marginTop: '2rem', marginBottom: 0 }}><img src={CAARE_ASSETS.dentistryBanner2} alt="Caare Oral AI Dental Care" /></div>
        </div>
      </section>
    </>
  );
}

export function MedRepPage() {
  const { medrep360 } = PRODUCTS_DATA;
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Products</span> / <span>MedRep 360</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Enterprise Product • Pharma &amp; Diagnostics AI</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Revolutionizing Pharma Engagement with AI</h1>
              <p className="hero-lead">{medrep360.summary}</p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={medrep360.externalUrl} target="_blank" rel="noopener noreferrer">Open medrep360.cc <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/contact">Enterprise Inquiry →</Link>
              </div>
            </div>
            <div className="hero-photo-frame"><img src={CAARE_ASSETS.smartClinicHero} alt="MedRep 360 Platform" style={{ maxHeight: '380px' }} /></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="wide-banner"><img src={CAARE_ASSETS.pharmaBanner} alt="MedRep 360 Pharma Banner" /></div>
          <div className="sec-header"><span className="sec-kicker">Empowering Doctors &amp; Commercial Teams</span><h2 className="sec-title">On-Demand Clinical Intelligence &amp; Scalable Outreach</h2></div>
          <div className="grid-2">
            {medrep360.capabilities.map((c, idx) => (
              <div className="card" key={idx}>
                <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={20} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <p className="card-text" style={{ marginBottom: 0, fontWeight: 600 }}>{c}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
