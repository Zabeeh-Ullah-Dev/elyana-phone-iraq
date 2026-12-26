import { motion, useReducedMotion } from 'framer-motion';

export function HowItWorks({ t }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-12 md:mb-14"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B]">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Subtle connecting hairline across desktop columns */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 inset-x-10 h-[1px] bg-gradient-to-r from-[#D4A017]/20 via-[#D4A017]/70 to-[#D4A017]/20"
          />

          {t.howItWorks.steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative flex flex-col rounded-2xl bg-[#F5E6CC]/55 border border-[#E4CFA9] p-6"
            >
              <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#064E3B] text-[#E6B83A] border border-[#D4A017]/40 flex items-center justify-center font-heading text-lg font-bold tabular-nums mb-5 shadow-sm">
                {step.number}
              </div>
              <h3 className="font-heading text-xl font-bold text-[#064E3B] leading-snug">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
