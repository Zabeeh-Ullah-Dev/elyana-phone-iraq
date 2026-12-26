import { MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS, buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer({ lang, t }) {
  const whatsappHref = buildWhatsAppUrl(t.hero.primaryMessage);

  return (
    <footer className="bg-[#053E2F] pattern-emerald text-[#FFF8EE] pt-14 pb-24 md:pb-12 border-t border-[#D4A017]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#FFF8EE]/12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-9 h-9" />
              <span className="font-heading text-xl font-bold text-[#FFF8EE]">
                {lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#E6D5B8] max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#E6B83A] mb-4">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E6D5B8]">
              <li><a href="#services" className="hover:text-[#FFF8EE] transition-colors">{t.nav.services}</a></li>
              <li><a href="#accessories" className="hover:text-[#FFF8EE] transition-colors">{t.nav.accessories}</a></li>
              <li><a href="#why-us" className="hover:text-[#FFF8EE] transition-colors">{t.nav.whyUs}</a></li>
              <li><a href="#how-it-works" className="hover:text-[#FFF8EE] transition-colors">{t.nav.howItWorks}</a></li>
              <li><a href="#reviews" className="hover:text-[#FFF8EE] transition-colors">{t.nav.reviews}</a></li>
              <li><a href="#faq" className="hover:text-[#FFF8EE] transition-colors">{t.nav.faq}</a></li>
              <li><a href="#contact" className="hover:text-[#FFF8EE] transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E6B83A] mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E6D5B8]">
              {t.services.items.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-[#FFF8EE] transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact summary */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E6B83A] mb-4">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#E6D5B8]">
              <p>{lang === 'ar' ? BUSINESS.cityAr : BUSINESS.cityEn}</p>
              <a
                href={BUSINESS.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-2 hover:text-[#FFF8EE] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <p dir="ltr">{BUSINESS.domain}</p>
              <div className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#D4A017] text-[#1F2937] text-sm font-bold hover:bg-[#E6B83A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.nav.whatsapp}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E6D5B8]/85">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
