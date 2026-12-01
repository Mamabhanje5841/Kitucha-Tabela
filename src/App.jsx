import { lazy, Suspense, useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './hooks/useLanguage';
import { BrandLoader } from './components/BrandLoader';
import { Navbar } from './components/Navbar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './sections/HeroSection';

// Lazy-load below-the-fold sections so initial load prioritizes Intro, Navbar & Hero
const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const OwnerSection = lazy(() =>
  import('./sections/OwnerSection').then((m) => ({ default: m.OwnerSection }))
);
const ProductsSection = lazy(() =>
  import('./sections/ProductsSection').then((m) => ({ default: m.ProductsSection }))
);
const FarmSection = lazy(() =>
  import('./sections/FarmSection').then((m) => ({ default: m.FarmSection }))
);
const VideoSection = lazy(() =>
  import('./sections/VideoSection').then((m) => ({ default: m.VideoSection }))
);
const WholesaleSection = lazy(() =>
  import('./sections/WholesaleSection').then((m) => ({ default: m.WholesaleSection }))
);
const ContactSection = lazy(() =>
  import('./sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const FooterSection = lazy(() =>
  import('./sections/FooterSection').then((m) => ({ default: m.FooterSection }))
);

export default function App() {
  const [selectedEnquiryType, setSelectedEnquiryType] = useState('retail');

  const handleSelectEnquiryType = useCallback((type) => {
    setSelectedEnquiryType(type);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrandLoader />

        <div className="min-h-screen flex flex-col bg-offwhite text-forest">
          <Navbar />

          <main className="flex-1">
            <HeroSection onSelectEnquiryType={handleSelectEnquiryType} />
            <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
              <AboutSection />
              <OwnerSection />
              <ProductsSection onSelectEnquiryType={handleSelectEnquiryType} />
              <FarmSection />
              <VideoSection />
              <WholesaleSection onSelectEnquiryType={handleSelectEnquiryType} />
              <ContactSection selectedEnquiryType={selectedEnquiryType} />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <FooterSection />
          </Suspense>
          <FloatingWhatsApp />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
