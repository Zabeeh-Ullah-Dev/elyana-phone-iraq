import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { BUSINESS, buildWhatsAppUrl } from '../utils/whatsapp';

export function Header({ lang, onToggleLang, t }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#accessories', label: t.nav.accessories },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#how-it-works', label: t.nav.howItWorks },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(t.hero.primaryMessage);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFF8EE]/95 backdrop-blur-md border-b border-[#E4CFA9]/80 shadow-[0_6px_24px_-16px_rgba(6,78,59,0.2)]'
          : 'bg-[#FFF8EE]/90 border-b border-[#E4CFA9]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark + geometric phone repair mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:rounded-lg"
        >
          <BrandMark className="w-8 h-8 md:w-9 md:h-9 transition-transform duration-200 group-hover:-translate-y-0.5" />
          <span className="font-heading text-lg md:text-xl font-bold tracking-tight text-[#064E3B]">
            {lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#1F2937]/85"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#064E3B] transition-colors after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#D4A017] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary WhatsApp CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="h-9 px-3 rounded-lg border border-[#E4CFA9] bg-[#F5E6CC]/60 text-xs font-semibold text-[#064E3B] hover:bg-[#F5E6CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
          >
            {t.nav.toggleLabel}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#064E3B] text-[#FFF8EE] text-sm font-semibold hover:bg-[#053E2F] transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
            <span>{t.nav.whatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E4CFA9] bg-[#FFF8EE] text-[#064E3B] hover:bg-[#F5E6CC] transition-colors shrink-0 cursor-pointer"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#E4CFA9] bg-[#FFF8EE]"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-3 rounded-xl text-base font-medium text-[#1F2937] hover:bg-[#F5E6CC]/70 hover:text-[#064E3B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-[#064E3B] text-[#FFF8EE] text-base font-semibold hover:bg-[#053E2F] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
