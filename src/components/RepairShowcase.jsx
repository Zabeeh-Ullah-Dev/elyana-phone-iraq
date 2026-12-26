import { motion, useReducedMotion } from 'framer-motion';
import { SmartImage } from './SmartImage';

const SHOWCASE_IMAGES = [
  '/src/assets/images/service_screen_repair_1798290855300.jpg',
  '/src/assets/images/hero_repair_craft_1798290854292.jpg',
  '/src/assets/images/service_battery_care_1798290856139.jpg',
  '/src/assets/images/service_camera_optics_1798290856316.jpg',
];

export function RepairShowcase({ t }) {
  const prefersReducedMotion = useReducedMotion();
  const [featured, ...rest] = t.showcase.items;

  return (
    <section
      aria-label={t.showcase.heading}
      className="py-16 md:py-22 bg-[#FFF8EE] border-b border-[#E4CFA9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-10 md:mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B]">
            {t.showcase.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {t.showcase.subtitle}
          </p>
        </motion.div>

        {/* Asymmetric editorial photo bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Large featured image */}
          {featured && (
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 group relative overflow-hidden rounded-3xl border border-[#E4CFA9] bg-[#064E3B] aspect-[4/3] lg:aspect-auto lg:min-h-[440px] shadow-[0_20px_48px_-24px_rgba(6,78,59,0.38)]"
            >
              <SmartImage
                src={SHOWCASE_IMAGES[0]}
                alt={featured.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052920]/88 via-[#052920]/25 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-[#FFF8EE]">
                <h3 className="font-heading text-2xl sm:text-[1.7rem] font-bold leading-snug">
                  {featured.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-[15px] text-[#E6D5B8] max-w-md leading-relaxed">
                  {featured.caption}
                </p>
              </figcaption>
            </motion.figure>
          )}

          {/* Right stacked 3 editorial frames */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {rest.map((item, idx) => {
              const isWide = idx === 0;
              return (
                <motion.figure
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`group relative overflow-hidden rounded-3xl border border-[#E4CFA9] bg-[#064E3B] shadow-[0_16px_40px_-24px_rgba(6,78,59,0.34)] ${
                    isWide ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <SmartImage
                    src={SHOWCASE_IMAGES[idx + 1]}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052920]/88 via-[#052920]/22 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#FFF8EE]">
                    <h3 className="font-heading text-lg sm:text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#E6D5B8] leading-relaxed">
                      {item.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
