import { MapPin, MessageCircle, SearchCheck, ShieldCheck, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { SmartImage } from './SmartImage';

const WHY_ICONS = [SearchCheck, MessageCircle, ShieldCheck, MapPin, Star];

export function WhyUs({ t }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="py-16 md:py-24 bg-[#064E3B] pattern-emerald text-[#FFF8EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial intro + featured studio image */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight text-[#FFF8EE]">
              {t.whyUs.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#E6D5B8]">
              {t.whyUs.subtitle}
            </p>

            {/* Thin decorative gold geometric rule */}
            <div className="mt-7 flex items-center gap-3" aria-hidden="true">
              <div className="h-[1px] w-16 bg-[#D4A017]" />
              <div className="w-2 h-2 rotate-45 border border-[#D4A017]" />
              <div className="h-[1px] w-8 bg-[#D4A017]/50" />
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#D4A017]/35 bg-[#053E2F] aspect-[4/3] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.45)]">
              <SmartImage
                src="/src/assets/images/service_diagnostics_lab_1798290855768.jpg"
                alt={t.showcase.whyImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right structured list (5 verified reasons) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.whyUs.items.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? SearchCheck;
              const isLast = idx === t.whyUs.items.length - 1;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`rounded-2xl bg-[#053E2F]/90 border border-[#D4A017]/25 p-6 transition-all duration-200 hover:border-[#D4A017]/60 ${
                    isLast ? 'sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4' : ''
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D4A017]/18 border border-[#D4A017]/40 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
                  </div>
                  <div className={isLast ? '' : 'mt-4'}>
                    <h3 className="font-heading text-xl font-bold text-[#FFF8EE]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E6D5B8]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
