import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildAccessoryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { SmartImage } from './SmartImage';

const ACCESSORY_IMAGES = {
  cases: '/src/assets/images/accessory_cases_1798291112810.jpg',
  protectors: '/src/assets/images/accessory_screen_protector_1798291115261.jpg',
  chargers: '/src/assets/images/accessory_fast_charger_1798291138873.jpg',
  audio: '/src/assets/images/accessory_audio_cables_1798291112405.jpg',
};

export function AccessoriesSection({ lang, t }) {
  const prefersReducedMotion = useReducedMotion();
  const customWaUrl = buildWhatsAppUrl(t.accessories.customCtaMessage);

  return (
    <section
      id="accessories"
      className="py-16 md:py-24 bg-[#FFF8EE] border-t border-[#E4CFA9]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B]">
              {t.accessories.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
              {t.accessories.subtitle}
            </p>
          </div>
          <p className="text-sm font-semibold text-[#8A6405] shrink-0">
            {t.accessories.availabilityNote}
          </p>
        </motion.div>

        {/* 4 Accessory Product Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.accessories.items.map((item, idx) => {
            const imgSrc = ACCESSORY_IMAGES[item.id] ?? ACCESSORY_IMAGES.cases;
            const waUrl = buildWhatsAppUrl(buildAccessoryMessage(lang, item.title));

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-[#F5E6CC]/55 border border-[#E4CFA9] transition-all duration-200 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-[0_18px_38px_-18px_rgba(6,78,59,0.22)]"
              >
                <div>
                  <div className="relative overflow-hidden aspect-[4/3] bg-[#064E3B]">
                    <SmartImage
                      src={imgSrc}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 sm:p-6 pb-4">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-heading text-xl font-bold text-[#064E3B] leading-snug">
                        {item.title}
                      </h3>
                      <span className="font-heading text-base font-semibold text-[#8A6405]/70 tabular-nums shrink-0">
                        {item.number}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-4 border-t border-[#E4CFA9]/90 flex items-center justify-between gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#8A6405] transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                      {item.cta}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#064E3B]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean model-check banner */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-3xl bg-[#F5E6CC]/75 border border-[#E4CFA9] px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="max-w-xl">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#064E3B]">
              {t.accessories.customCtaTitle}
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#4B5563]">
              {t.accessories.customCtaDesc}
            </p>
          </div>
          <a
            href={customWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#064E3B] text-[#FFF8EE] text-sm sm:text-base font-semibold hover:bg-[#053E2F] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
            <span>{t.accessories.customCtaBtn}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
