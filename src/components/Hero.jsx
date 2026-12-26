import { ArrowDown, MessageCircle, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { PhoneDiagnosticsMockup } from './PhoneDiagnosticsMockup';

export function Hero({ t }) {
  const prefersReducedMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl(t.hero.primaryMessage);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF8EE] pattern-ivory pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle warm radial depth (not purple/cyan AI glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-0 w-[420px] h-[420px] rounded-full bg-[#F5E6CC]/65 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Clean unboxed location & rating line (no pill soup) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1.5 sm:gap-x-2.5 text-sm font-medium text-[#064E3B] mb-5">
              <span>{t.hero.locationLine}</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#D4A017]">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#8A6405] font-semibold tabular-nums">
                <Star className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" aria-hidden="true" />
                {t.hero.ratingLine}
              </span>
            </div>

            <h1 className="font-heading text-[clamp(2.35rem,4.7vw,4rem)] font-bold leading-[1.08] tracking-tight text-[#064E3B] max-w-2xl">
              {t.hero.title}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4B5563] max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] py-3.5 px-7 rounded-2xl bg-[#064E3B] text-[#FFF8EE] text-base font-semibold hover:bg-[#053E2F] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_30px_-14px_rgba(6,78,59,0.55)] whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] py-3.5 px-7 rounded-2xl bg-[#F5E6CC]/90 border border-[#E4CFA9] text-[#064E3B] text-base font-semibold hover:bg-[#F5E6CC] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown className="w-4 h-4 text-[#8A6405]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Visual Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <PhoneDiagnosticsMockup t={t} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
