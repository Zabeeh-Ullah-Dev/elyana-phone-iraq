import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function FaqSection({ t }) {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState(t.faq.items[0]?.id ?? null);

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#FFF8EE]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B]">
            {t.faq.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {t.faq.subtitle}
          </p>
        </motion.div>

        <div className="space-y-3">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#F5E6CC]/65 border-[#D4A017]'
                    : 'bg-[#FFF8EE] border-[#E4CFA9] hover:border-[#D4A017]/70'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <span className="font-heading text-lg sm:text-xl font-semibold text-[#064E3B]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8A6405] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base leading-relaxed text-[#4B5563]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
