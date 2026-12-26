import { Clock, Globe, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS, buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactSection({ lang, t }) {
  const prefersReducedMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl(t.hero.primaryMessage);
  const mapRequestHref = buildWhatsAppUrl(t.contact.mapRequestMessage);

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-[#F5E6CC]/55 pattern-ivory border-t border-[#E4CFA9]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Details Card */}
          <div className="lg:col-span-6 rounded-3xl bg-[#FFF8EE] border border-[#E4CFA9] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-start gap-4 pb-5 border-b border-[#E4CFA9]/70">
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#E6B83A] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8A6405]">{t.contact.cityLabel}</p>
                  <p className="mt-0.5 text-lg font-bold text-[#064E3B]">
                    {lang === 'ar'
                      ? `${BUSINESS.nameAr} — ${t.contact.cityValue}`
                      : `${BUSINESS.nameEn} — ${t.contact.cityValue}`}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {t.contact.addressLabel}:{' '}
                    <span className="font-medium text-[#1F2937]">{t.contact.addressValue}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-5 border-b border-[#E4CFA9]/70">
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#E6B83A] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8A6405]">{t.contact.phoneLabel}</p>
                  <a
                    href={BUSINESS.phoneHref}
                    dir="ltr"
                    className="mt-0.5 inline-block text-lg font-bold text-[#064E3B] hover:text-[#8A6405] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-5 border-b border-[#E4CFA9]/70">
                <div className="w-11 h-11 rounded-xl bg-[#F5E6CC] text-[#064E3B] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8A6405]">{t.contact.hoursLabel}</p>
                  <p className="mt-0.5 text-base font-semibold text-[#1F2937]">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F5E6CC] text-[#064E3B] flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8A6405]">{t.contact.websiteLabel}</p>
                  <p className="mt-0.5 text-base font-semibold text-[#1F2937]" dir="ltr">
                    {BUSINESS.domain}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-[#064E3B] text-[#FFF8EE] text-sm sm:text-base font-semibold hover:bg-[#053E2F] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
                <span>{t.contact.whatsappBtn}</span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-[#F5E6CC] border border-[#E4CFA9] text-[#064E3B] text-sm sm:text-base font-semibold hover:bg-[#EBD5AE] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t.contact.callBtn}</span>
              </a>
            </div>
          </div>

          {/* Stylized Duhok Map Placeholder Card (zero fake street addresses) */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-3xl bg-[#064E3B] pattern-emerald text-[#FFF8EE] p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[340px]">
            {/* Abstract topographic/road SVG schematic */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 260"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
              fill="none"
            >
              <path
                d="M-20 190 C 60 150, 140 210, 230 140 C 310 75, 360 110, 420 70"
                stroke="#D4A017"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              <path
                d="M40 -10 C 90 60, 180 80, 210 150 C 240 215, 290 230, 360 280"
                stroke="#FFF8EE"
                strokeWidth="1.2"
              />
              <path
                d="M-10 80 C 120 110, 240 40, 420 120"
                stroke="#FFF8EE"
                strokeWidth="0.9"
              />
              <circle cx="200" cy="130" r="38" stroke="#D4A017" strokeWidth="1.2" strokeOpacity="0.55" />
              <circle cx="200" cy="130" r="68" stroke="#D4A017" strokeWidth="0.9" strokeOpacity="0.3" />
            </svg>

            <div className="relative z-10 max-w-sm flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-[#D4A017] text-[#064E3B] flex items-center justify-center shadow-[0_14px_30px_-10px_rgba(212,160,23,0.6)] mb-5">
                <MapPin className="w-8 h-8" aria-hidden="true" />
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFF8EE]">
                {t.contact.mapTitle}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#E6D5B8] leading-relaxed">
                {t.contact.mapSubtitle}
              </p>

              <a
                href={mapRequestHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#FFF8EE] text-[#064E3B] text-sm sm:text-base font-bold hover:bg-[#F5E6CC] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
                <span>{t.contact.mapCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
