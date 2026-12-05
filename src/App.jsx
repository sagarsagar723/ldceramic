import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { TRANSLATIONS } from './i18n/translations';
import Navbar from './components/Navbar';
import QuoteModal from './components/QuoteModal';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import IndiaToThailandPage from './pages/IndiaToThailandPage';
import CollectionsPage from './pages/CollectionsPage';
import CatalogPage from './pages/CatalogPage';
import GodownDeliveryPage from './pages/GodownDeliveryPage';
import B2BTradePage from './pages/B2BTradePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import SitemapPage from './pages/SitemapPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [lang, setLang] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang && TRANSLATIONS[urlLang]) return urlLang;
    const saved = localStorage.getItem('ld_ceramic_lang');
    if (saved && TRANSLATIONS[saved]) return saved;
    return 'th';
  });

  const [requestedSize, setRequestedSize] = useState(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.th;

  // Dynamic SEO & <html lang="..."> synchronization
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.seo.description);
    }
    localStorage.setItem('ld_ceramic_lang', lang);
  }, [lang, t]);

  const handleOpenGeneralQuote = () => {
    setRequestedSize(null);
    setQuoteOpen(true);
  };

  const handleRequestCatalogue = (size) => {
    setRequestedSize(size);
    setQuoteOpen(true);
  };

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1A1816]">
        <Navbar
          lang={lang}
          setLang={setLang}
          t={t}
          quoteCount={0}
          onOpenQuote={handleOpenGeneralQuote}
        />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage t={t} />} />
            <Route path="/india-to-thailand" element={<IndiaToThailandPage t={t} />} />
            <Route path="/collections" element={<CollectionsPage t={t} />} />
            <Route
              path="/catalog"
              element={
                <CatalogPage
                  t={t}
                  onRequestCatalogue={handleRequestCatalogue}
                />
              }
            />
            <Route
              path="/warehouse-delivery"
              element={<GodownDeliveryPage t={t} onOpenQuote={handleOpenGeneralQuote} />}
            />
            <Route
              path="/godown-delivery"
              element={<GodownDeliveryPage t={t} onOpenQuote={handleOpenGeneralQuote} />}
            />
            <Route
              path="/b2b-trade"
              element={<B2BTradePage t={t} onOpenQuote={handleOpenGeneralQuote} />}
            />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage lang={lang} />} />
            <Route path="/terms-and-conditions" element={<TermsPage lang={lang} />} />
            <Route path="/sitemap" element={<SitemapPage t={t} />} />
            <Route path="*" element={<HomePage t={t} />} />
          </Routes>
        </main>
        <Footer t={t} lang={lang} setLang={setLang} />
        <FloatingActions />
        <QuoteModal
          isOpen={quoteOpen}
          onClose={() => setQuoteOpen(false)}
          t={t}
          requestedSize={requestedSize}
        />
      </div>
    </HashRouter>
  );
}

export default App;
