import { ArrowUpRight, Check, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS } from '../utils/whatsapp';
import { AnimatedCounter } from './AnimatedCounter';

export function Reviews({ t }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="reviews"
      className="py-16 md:py-24 bg-[#F5E6CC]/65 pattern-ivory border-y border-[#E4CFA9]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-[#064E3B] pattern-emerald text-[#FFF8EE] p-8 sm:p-10 lg:p-14 shadow-[0_26px_64px_-24px_rgba(6,78,59,0.5)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Score showcase */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 text-center lg:text-start"
            >
              <div className="flex items-center justify-center lg:justify-start gap-1.5 mb-4" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-6 h-6 fill-[#E6B83A] text-[#E6B83A]"
                  />
                ))}
              </div>

              <div dir="ltr" className="font-heading text-6xl sm:text-7xl font-bold leading-none text-[#FFF8EE] inline-flex items-baseline gap-2">
                <AnimatedCounter value={BUSINESS.rating} decimals={1} />
                <span className="text-3xl sm:text-4xl text-[#E6B83A]">/ 5</span>
              </div>

              <p className="mt-3 text-base font-semibold text-[#E6B83A] tabular-nums">
                <AnimatedCounter value={BUSINESS.reviewsCount} decimals={0} />{' '}
                {t.trust.reviewsLabel}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#E6D5B8] max-w-md mx-auto lg:mx-0">
                {t.reviews.subtitle}
              </p>

              <a
                href={BUSINESS.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#D4A017] text-[#1F2937] text-sm sm:text-base font-bold hover:bg-[#E6B83A] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>{t.reviews.googleBtn}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Generic themes only — zero invented named testimonials */}
            <div className="lg:col-span-7 lg:ps-8 lg:border-s lg:border-[#FFF8EE]/14">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFF8EE]">
                {t.reviews.themesTitle}
              </h2>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {t.reviews.themes.map((theme) => (
                  <div
                    key={theme}
                    className="flex items-start gap-3 rounded-2xl bg-[#053E2F]/90 border border-[#D4A017]/22 p-4"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#D4A017]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
                    </div>
                    <p className="text-sm sm:text-[15px] font-medium text-[#FFF8EE] leading-snug">
                      {theme}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs sm:text-sm text-[#E6D5B8]/90 leading-relaxed">
                {t.reviews.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
