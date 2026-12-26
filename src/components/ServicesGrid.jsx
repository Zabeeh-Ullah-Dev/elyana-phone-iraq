import {
  ArrowUpRight,
  BatteryCharging,
  Camera,
  Cpu,
  Droplets,
  MessageCircle,
  Smartphone,
  Volume2,
  Wrench,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildServiceMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const SERVICE_ICONS = {
  screen: Smartphone,
  battery: BatteryCharging,
  charging: Zap,
  camera: Camera,
  water: Droplets,
  software: Cpu,
  audio: Volume2,
  diagnostics: Wrench,
};

export function ServicesGrid({ lang, t }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="py-16 md:py-24 bg-[#F5E6CC]/45 pattern-ivory">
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
              {t.services.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
          <p className="text-sm font-semibold text-[#8A6405] shrink-0">
            {t.services.priceNote}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.services.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] ?? Wrench;
            const waUrl = buildWhatsAppUrl(buildServiceMessage(lang, service.title));

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                className="group flex flex-col justify-between rounded-2xl bg-[#FFF8EE] border border-[#E4CFA9] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-[0_18px_38px_-18px_rgba(6,78,59,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#E6B83A] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-lg font-semibold text-[#8A6405]/70 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#064E3B] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {service.benefit}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 pt-4 border-t border-[#E4CFA9]/80 inline-flex items-center justify-between gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#8A6405] transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                    {service.cta}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#064E3B]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
