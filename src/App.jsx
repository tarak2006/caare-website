import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { CaareAppPage, HeartAiPage, MedRepPage, OralAiPage } from './pages/ProductPages';
import {
  AbhaIdPage,
  BionnPage,
  ElderlyCarePage,
  MentalHealthPage,
  RuralClinicsPage,
  SolutionsOverviewPage,
} from './pages/SolutionsPages';
import { AboutPage, ContactPage, LegalPage, NewsPage } from './pages/CompanyPages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/caare-app" element={<CaareAppPage />} />
          <Route path="/products/heart-ai" element={<HeartAiPage />} />
          <Route path="/products/oral-ai" element={<OralAiPage />} />
          <Route path="/products/medrep-360" element={<MedRepPage />} />
          <Route path="/solutions" element={<SolutionsOverviewPage />} />
          <Route path="/solutions/rural-clinics" element={<RuralClinicsPage />} />
          <Route path="/solutions/elderly-care" element={<ElderlyCarePage />} />
          <Route path="/solutions/mental-health" element={<MentalHealthPage />} />
          <Route path="/solutions/bionn" element={<BionnPage />} />
          <Route path="/abha-id" element={<AbhaIdPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
