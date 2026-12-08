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
              <img src={CAARE_ASSETS.caareAppHero} alt="Caare Super App Live Clinic Teleconsultation" style={{ maxHeight: '400px' }} />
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
          <img src={CAARE_ASSETS.patientFlow} alt="Caare Patient Flow" className="centered-feature-img" />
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
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products/caare-app">Caare Super App</Link> / <span>Heart AI</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Caare Super App Sub-Product • Video Vitals</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Transforming Health Monitoring with AI-Powered Video Technology</h1>
              <p className="hero-lead">
                Caare Heart AI is a health data platform that leverages advanced artificial intelligence and video technology to measure vital biomarkers effortlessly — offering a seamless way to monitor your health and wellness from anywhere using just your smartphone or tablet.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">Launch Caare App <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/contact">Request Demo →</Link>
              </div>
            </div>
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.heartAiPhoto} alt="Caare Heart AI Video Health Consultation" style={{ maxHeight: '420px' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">Key Features</span><h2 className="sec-title">Clinical Vital Biomarkers Without Extra Equipment</h2></div>
          <div className="grid-2">
            <div className="card"><h3 className="card-title">AI-Driven Biomarker Analysis</h3><p className="card-text">Harness the power of AI to measure vital health metrics like heart rate, respiratory rate, and more — all through a simple video on your device.</p></div>
            <div className="card"><h3 className="card-title">Remote Monitoring Made Easy</h3><p className="card-text">Stay connected to your health with real-time monitoring, no matter where you are. Ideal for maintaining well-being without constant trips to the clinic.</p></div>
            <div className="card"><h3 className="card-title">User-Friendly Interface</h3><p className="card-text">Our intuitive platform makes health monitoring accessible to everyone. With just a few taps, you can check your vitals and track your wellness over time.</p></div>
            <div className="card"><h3 className="card-title">Secure and Private</h3><p className="card-text">Your health data is protected with state-of-the-art security measures and ABDM-aligned privacy standards inside the shared patient record.</p></div>
          </div>
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sec-header"><span className="sec-kicker">How It Works</span><h2 className="sec-title">Caare Heart AI: Your Health, In Your Hands</h2></div>
          <div className="grid-3">
            <div className="card"><h3 className="card-title">01. Capture</h3><p className="card-text">Open the Caare Heart AI app on your smartphone or tablet and start a video session.</p></div>
            <div className="card"><h3 className="card-title">02. Analyze</h3><p className="card-text">The AI-powered engine analyzes the video to extract key biomarkers like heart rate, respiratory rate, and more.</p></div>
            <div className="card"><h3 className="card-title">03. Monitor</h3><p className="card-text">View your results instantly on the app. Track your health metrics over time and share them with your healthcare provider if needed.</p></div>
          </div>

          <div className="sub-hero-grid" style={{ marginTop: '2.75rem' }}>
            <div>
              <span className="sec-kicker">Who Can Benefit &amp; Why Caare Heart AI</span>
              <h2 className="sec-title">Accessible Vitals for Individuals, Clinics &amp; Care Teams</h2>
              <ul className="product-bullets-clean">
                <li><CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} /><span><strong>Individuals:</strong> Manage chronic conditions or stay proactive about wellness with an easy-to-use mobile experience.</span></li>
                <li><CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} /><span><strong>Healthcare Providers:</strong> Remotely monitor vital signs seamlessly inside telehealth workflows with real-time shared patient records.</span></li>
                <li><CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} /><span><strong>Corporate Wellness Programs:</strong> Scalable insights into employee well-being without specialized hardware.</span></li>
              </ul>
            </div>
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.heartAiConsult} alt="Caare Specialist Consultation and Patient Vitals Review" style={{ maxHeight: '360px' }} />
            </div>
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
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products/caare-app">Caare Super App</Link> / <span>Oral AI</span></div>
          <div className="sub-hero-grid">
            <div>
              <span className="sec-kicker">Caare Super App Sub-Product • Dental Diagnostics</span>
              <h1 className="hero-h1" style={{ fontSize: 'clamp(2rem,3.5vw,2.9rem)' }}>Empowering Dentists with AI-Driven Oral Solutions</h1>
              <p className="hero-lead">
                Caare Oral AI analyzes smartphone camera images to empower dentists and camp teams in remote areas — delivering AI insights on cavities, gum disease, and oral lesions without costly X-ray equipment.
              </p>
              <div className="btn-row">
                <a className="btn-primary-ags" href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">Launch Caare App <ArrowUpRight size={16} /></a>
                <Link className="btn-secondary-ags" to="/contact">Schedule Demo →</Link>
              </div>
            </div>
            <div className="hero-photo-frame hero-photo-fit">
              <img src={CAARE_ASSETS.dentalReport} alt="Caare Oral AI Examination Report" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="sec-header">
            <span className="sec-kicker">Computer Vision Oral Disease Detection</span>
            <h2 className="sec-title">Precise Cavity &amp; Lesion Marking From Phone Camera Images</h2>
            <p className="sec-desc">
              Unlike basic classification tools, Caare Oral AI identifies and marks each area of interest — enabling precise tracking over time and specialist consultation across rural camps and dental clinics.
            </p>
          </div>
          <div className="wide-banner">
            <img src={CAARE_ASSETS.dentistryBanner2} alt="Caare Oral AI Tooth and Cavity Marking" />
          </div>
          <div className="grid-3">
            <div className="card"><h3 className="card-title">01. Capture Images</h3><p className="card-text">Patients or camp assistants simply take photos of the mouth using a standard smartphone camera.</p></div>
            <div className="card"><h3 className="card-title">02. AI Analysis</h3><p className="card-text">Caare Oral AI’s computer vision algorithms analyze the images and mark each potential oral health issue.</p></div>
            <div className="card"><h3 className="card-title">03. Dentist Review &amp; Referral</h3><p className="card-text">Provides detailed reports on detected conditions and syncs into the Caare Super App tooth chart, prescriptions, and clinic referrals.</p></div>
          </div>
          <div className="grid-2" style={{ marginTop: '1.75rem' }}>
            <div className="card"><h3 className="card-title">Basic Model</h3><p className="card-text">An AI model solution that detects and marks cracks, caries, cavities, stains/calculus, gum disease, and ulcers or cancerous lesions.</p></div>
            <div className="card"><h3 className="card-title">Comprehensive Model</h3><p className="card-text">An AI model solution that detects and marks specific oral disease types, including gum disease types and cancerous lesion types, to boost diagnostic accuracy.</p></div>
          </div>
        </div>
      </section>

      <section className="sec bg-gray">
        <div className="container">
          <div className="sub-hero-grid">
            <div className="hero-photo-frame">
              <img src={CAARE_ASSETS.oralAiClinic} alt="Caare Partner Dental Clinic Care" style={{ maxHeight: '380px' }} />
            </div>
            <div>
              <span className="sec-kicker">Closing the Rural Dental Care Gap</span>
              <h2 className="sec-title">Early Detection for Better Outcomes</h2>
              <p className="sec-desc" style={{ marginBottom: '1.1rem' }}>
                Undiagnosed cavities and oral diseases can progress to pain, severe infections, tooth loss, and systemic complications. Caare Oral AI bridges the gap in underserved communities with smartphone-based screening and specialist teleconsultation.
              </p>
              <ul className="product-bullets-clean" style={{ marginBottom: 0 }}>
                <li><CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} /><span>Upload patient pictures from camps and get instant AI insights</span></li>
                <li><CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} /><span>Consult remotely with dental specialists for diagnosis and treatment plans</span></li>
                <li><CheckCircle2 size={16} color="#2B65BF" style={{ flexShrink: 0, marginTop: '3px' }} /><span>Track individual teeth and lesions over time inside Caare Super App</span></li>
              </ul>
            </div>
          </div>

          <p className="clinical-disclaimer">
            <strong>Disclaimer:</strong> Caare Oral AI is a developing solution designed to identify potential oral and dental issues. A dentist&apos;s evaluation is always required for final diagnosis, treatment planning, and next steps.
          </p>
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
            <div className="hero-photo-frame hero-photo-fit">
              <img src={CAARE_ASSETS.medrepLogo} alt="MedRep 360 Logo" style={{ maxHeight: '320px', padding: '2rem' }} />
            </div>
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
