import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CONTENT } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ProblemPicker } from './components/ProblemPicker';
import { ServiceMarquee } from './components/ServiceMarquee';
import { RepairShowcase } from './components/RepairShowcase';
import { ServicesGrid } from './components/ServicesGrid';
import { AccessoriesSection } from './components/AccessoriesSection';
import { WhyUs } from './components/WhyUs';
import { HowItWorks } from './components/HowItWorks';
import { Reviews } from './components/Reviews';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

const LANG_STORAGE_KEY = 'elyana-phone-lang';

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'en';
  }
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  return saved === 'ar' ? 'ar' : 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const t = CONTENT[lang];

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF8EE] text-[#1F2937]">
        <Header lang={lang} onToggleLang={handleToggleLang} t={t} />
        <main>
          <Hero t={t} />
          <TrustBar t={t} />
          <ProblemPicker lang={lang} t={t} />
          <ServiceMarquee t={t} />
          <RepairShowcase t={t} />
          <ServicesGrid lang={lang} t={t} />
          <AccessoriesSection lang={lang} t={t} />
          <WhyUs t={t} />
          <HowItWorks t={t} />
          <Reviews t={t} />
          <FaqSection t={t} />
          <ContactSection lang={lang} t={t} />
        </main>
        <Footer lang={lang} t={t} />
        <MobileStickyBar t={t} />
      </div>
    </MotionConfig>
  );
}
