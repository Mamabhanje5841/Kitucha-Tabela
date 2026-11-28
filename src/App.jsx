import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './hooks/useLanguage';
import { BrandLoader } from './components/BrandLoader';
import { Navbar } from './components/Navbar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { OwnerSection } from './sections/OwnerSection';
import { ProductsSection } from './sections/ProductsSection';
import { FarmSection } from './sections/FarmSection';
import { GallerySection } from './sections/GallerySection';
import { VideoSection } from './sections/VideoSection';
import { WholesaleSection } from './sections/WholesaleSection';
import { WhyChooseUsSection } from './sections/WhyChooseUsSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

export default function App() {
  const [selectedEnquiryType, setSelectedEnquiryType] = useState('retail');

  const handleSelectEnquiryType = (type) => {
    setSelectedEnquiryType(type);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrandLoader />

        <div className="min-h-screen flex flex-col bg-offwhite text-forest">
          <Navbar />

          <main className="flex-1">
            <HeroSection onSelectEnquiryType={handleSelectEnquiryType} />
            <AboutSection />
            <OwnerSection />
            <ProductsSection onSelectEnquiryType={handleSelectEnquiryType} />
            <FarmSection />
            <GallerySection />
            <VideoSection />
            <WholesaleSection onSelectEnquiryType={handleSelectEnquiryType} />
            <WhyChooseUsSection />
            <ContactSection selectedEnquiryType={selectedEnquiryType} />
          </main>

          <FooterSection />
          <FloatingWhatsApp />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
