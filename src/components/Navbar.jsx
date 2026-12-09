import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, X, ArrowUpRight } from 'lucide-react';
import { CAARE_ASSETS, CONTACT_INFO, PRODUCTS_DATA, SOLUTIONS_LIST } from '../data/caareData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [caareSubOpen, setCaareSubOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand-link" to="/" onClick={() => setMobileOpen(false)}>
          <img src={CAARE_ASSETS.logoDark} alt="Caare Healthcare Services" />
        </Link>

        <ul className="nav-links">
          <li className="nav-item">
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/" end>
              Home
            </NavLink>
          </li>

          <li
            className="nav-item"
            onMouseLeave={() => setCaareSubOpen(false)}
          >
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/products/caare-app">
              <span>Products</span>
              <ChevronDown size={14} />
            </NavLink>
            <div className="mega-dropdown">
              <div className="mega-head">
                <span>Caare Flagship Products</span>
                <Link className="mega-all-link" to="/products/caare-app">All Products →</Link>
              </div>

              {/* Product 1: Caare Super App with hover/click expandable sub-products */}
              <div
                className="mega-expandable-group"
                onMouseEnter={() => setCaareSubOpen(true)}
                onMouseLeave={() => setCaareSubOpen(false)}
              >
                <div className="mega-card-row">
                  <Link className="mega-card" to="/products/caare-app" style={{ flex: 1 }}>
                    <div className="mega-card-title">
                      <span>{PRODUCTS_DATA.caareApp.name}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--ags-emerald)' }}>app.caare.in</span>
                    </div>
                    <p className="mega-card-desc">{PRODUCTS_DATA.caareApp.tagline}</p>
                  </Link>
                  <button
                    type="button"
                    className={`mega-arrow-btn ${caareSubOpen ? 'open' : ''}`}
                    aria-label="Toggle Caare App sub-products"
                    aria-expanded={caareSubOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setCaareSubOpen((prev) => !prev);
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                {caareSubOpen && (
                  <div className="mega-sub-row">
                    {PRODUCTS_DATA.caareApp.subProducts.map((sub) => (
                      <Link className="mega-sub-pill" key={sub.id} to={sub.route}>
                        <strong>{sub.name}</strong>
                        <span>{sub.id === 'heart-ai' ? 'Video Vitals AI' : 'Dental AI'}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Horizontal separator line between Caare Super App and MedRep 360 */}
              <div className="mega-divider" />

              {/* Product 2: MedRep 360 */}
              <Link className="mega-card" to="/products/medrep-360">
                <div className="mega-card-title">
                  <span>{PRODUCTS_DATA.medrep360.name}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--ags-navy)' }}>medrep360.cc</span>
                </div>
                <p className="mega-card-desc">AI-powered virtual medical representative for Pharma</p>
              </Link>
            </div>
          </li>

          <li className="nav-item">
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/solutions">
              <span>Solutions</span>
              <ChevronDown size={14} />
            </NavLink>
            <div className="mega-dropdown">
              <div className="mega-head">
                <span>Care &amp; SaaS Solutions</span>
                <Link className="mega-all-link" to="/solutions">All Solutions →</Link>
              </div>
              {SOLUTIONS_LIST.map((sol) => (
                <Link className="mega-card" key={sol.id} to={sol.route}>
                  <div className="mega-card-title">
                    <span>{sol.name}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{sol.category}</span>
                  </div>
                  <p className="mega-card-desc">{sol.shortDesc.slice(0, 88)}...</p>
                </Link>
              ))}
            </div>
          </li>

          <li className="nav-item">
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/abha-id">
              ABHA ID
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/about">
              About Us
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/news">
              News
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className={({ isActive }) => `nav-trigger ${isActive ? 'active' : ''}`} to="/contact">
              Contact
            </NavLink>
          </li>
        </ul>

        <div className="nav-cta-group">
          <a className="btn-outline-nav" href={CONTACT_INFO.appUrl} target="_blank" rel="noopener noreferrer">
            <span>Caare App</span>
            <ArrowUpRight size={14} />
          </a>
          <a className="btn-emerald-nav" href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Make An Appointment
          </a>
        </div>

        <button
          className="mobile-toggle"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
        <div className="mobile-product-row">
          <Link to="/products/caare-app" onClick={() => setMobileOpen(false)} style={{ borderBottom: 'none', flex: 1 }}>
            Product: Caare Super App
          </Link>
          <button
            type="button"
            className={`mega-arrow-btn ${caareSubOpen ? 'open' : ''}`}
            aria-label="Toggle sub-products"
            onClick={() => setCaareSubOpen((prev) => !prev)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
        {caareSubOpen && (
          <div style={{ paddingLeft: '1rem', borderLeft: '2px solid var(--ags-emerald)', marginBottom: '0.35rem' }}>
            <Link to="/products/heart-ai" onClick={() => setMobileOpen(false)}>Heart AI</Link>
            <Link to="/products/oral-ai" onClick={() => setMobileOpen(false)}>Oral AI</Link>
          </div>
        )}
        <Link to="/products/medrep-360" onClick={() => setMobileOpen(false)}>Product: MedRep 360</Link>
        <Link to="/solutions" onClick={() => setMobileOpen(false)}>All Solutions</Link>
        {SOLUTIONS_LIST.map((s) => (
          <Link key={s.id} to={s.route} onClick={() => setMobileOpen(false)} style={{ paddingLeft: '1.25rem' }}>
            {s.name}
          </Link>
        ))}
        <Link to="/abha-id" onClick={() => setMobileOpen(false)}>ABHA ID</Link>
        <Link to="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
        <Link to="/news" onClick={() => setMobileOpen(false)}>News &amp; Articles</Link>
        <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
      </div>
    </header>
  );
}
