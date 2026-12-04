import { Link } from 'react-router-dom';
import { CAARE_ASSETS, CONTACT_INFO } from '../data/caareData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src={CAARE_ASSETS.logoWhite}
              alt="Caare Logo"
              style={{ height: '36px', width: 'auto', marginBottom: '1rem' }}
            />
            <p style={{ lineHeight: 1.65, color: '#CBD5E1', marginBottom: '1rem' }}>
              Caare, accredited by India&apos;s National Health Authority (NHA), partners with diagnostics and
              pharmaceutical leaders to deliver AI healthcare products and phygital clinic solutions.
            </p>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.5 }}>
              <strong style={{ color: '#FFFFFF' }}>{CONTACT_INFO.company}</strong>
              <br />
              {CONTACT_INFO.address}
            </p>
          </div>

          <div>
            <div className="footer-head">Products</div>
            <ul className="footer-list">
              <li><Link to="/products/caare-app">Caare Super App</Link></li>
              <li><Link to="/products/heart-ai">Heart AI (Sub-Product)</Link></li>
              <li><Link to="/products/oral-ai">Oral AI (Sub-Product)</Link></li>
              <li><Link to="/products/medrep-360">MedRep 360</Link></li>
              <li><a href={CONTACT_INFO.appGuideUrl} target="_blank" rel="noopener noreferrer">Caare App User Guide ↗</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Solutions</div>
            <ul className="footer-list">
              <li><Link to="/solutions">What We Offer (SaaS)</Link></li>
              <li><Link to="/solutions/rural-clinics">Rural Clinics</Link></li>
              <li><Link to="/solutions/elderly-care">Elderly Care</Link></li>
              <li><Link to="/solutions/mental-health">Mental Health</Link></li>
              <li><Link to="/solutions/bionn">Bionn Wearable</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Company &amp; Platforms</div>
            <ul className="footer-list">
              <li><Link to="/abha-id">ABHA ID</Link></li>
              <li><Link to="/about">About Us (Who We Are)</Link></li>
              <li><Link to="/news">News &amp; Articles</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href={CONTACT_INFO.doctorWebUrl} target="_blank" rel="noopener noreferrer">Caare Doctor Web ↗</a></li>
              <li><a href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">Caare Super App ↗</a></li>
              <li>
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}>{CONTACT_INFO.phone}</a> •{' '}
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/caare" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> •{' '}
                <a href="https://www.instagram.com/caare.in/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 {CONTACT_INFO.company}. All rights reserved.</div>
          <div>
            <Link to="/legal#privacy">Privacy Policy</Link> •{' '}
            <Link to="/legal#terms">Terms &amp; Conditions</Link> •{' '}
            <Link to="/legal#refund">Refund and Returns Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
