import {
  BatteryCharging,
  Camera,
  Check,
  Cpu,
  MessageCircle,
  Smartphone,
  Star,
  Volume2,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const checkIcons = [Smartphone, BatteryCharging, Zap, Camera, Volume2, Cpu];

export function PhoneDiagnosticsMockup({ t }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[500px] pt-2 pb-4 sm:py-2 flex flex-col items-center">
      <div className="relative w-full flex items-center justify-center sm:pt-12 sm:pb-10 sm:px-10">
        {/* Subtle architectural sand frame behind phone */}
        <div
          aria-hidden="true"
          className="absolute inset-x-10 sm:inset-x-20 top-14 bottom-12 rounded-[2.5rem] bg-[#F5E6CC] border border-[#E4CFA9] -rotate-2"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-12 sm:inset-x-22 top-12 bottom-14 rounded-[2.5rem] bg-[#064E3B] pattern-emerald rotate-2 shadow-[0_24px_60px_-20px_rgba(6,78,59,0.4)]"
        />

        {/* Floating phone device frame */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10 mx-auto w-[274px] sm:w-[292px] rounded-[2.6rem] p-2.5 bg-gradient-to-b from-[#2A3330] via-[#131917] to-[#0B1210] shadow-[0_32px_64px_-20px_rgba(6,78,59,0.48)] border border-[#D4A017]/35"
        >
          {/* Subtle side hardware buttons */}
          <div
            aria-hidden="true"
            className="absolute -left-[3px] top-24 w-[3px] h-10 rounded-l bg-[#2C3633]"
          />
          <div
            aria-hidden="true"
            className="absolute -left-[3px] top-36 w-[3px] h-10 rounded-l bg-[#2C3633]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-[3px] top-28 w-[3px] h-14 rounded-r bg-[#2C3633]"
          />

          {/* Phone screen */}
          <div className="relative overflow-hidden rounded-[2.05rem] bg-[#064E3B] pattern-emerald text-[#FFF8EE] px-4 pt-4 pb-5">
            {/* Speaker notch */}
            <div className="mx-auto w-24 h-5 rounded-full bg-[#091813] mb-4 flex items-center justify-center">
              <div className="w-8 h-1 rounded-full bg-[#1C3A31]" />
            </div>

            {/* Gentle animated gold scan beam */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ y: [-40, 380] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear', repeatDelay: 1.4 }}
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#D4A017]/14 to-transparent"
              />
            )}

            {/* Diagnostics header */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#FFF8EE]/12">
              <div>
                <p className="text-sm font-semibold text-[#FFF8EE]">{t.hero.diagTitle}</p>
                <p className="text-[11px] text-[#E6D5B8]">{t.hero.diagSubtitle}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#D4A017]/20 border border-[#D4A017]/40 flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
              </div>
            </div>

            {/* Diagnostic check rows */}
            <div className="space-y-2">
              {t.hero.diagChecks.map((check, idx) => {
                const Icon = checkIcons[idx] ?? Smartphone;
                return (
                  <motion.div
                    key={check.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + idx * 0.06, duration: 0.35 }}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#053B2C]/85 border border-[#FFF8EE]/10 px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#FFF8EE]/10 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-[#E6B83A]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[#FFF8EE] truncate">
                        {check.label}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E6B83A] shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      {check.note}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Screen footer schematic line */}
            <div className="mt-4 pt-3 border-t border-[#FFF8EE]/12 flex items-center justify-between text-[11px] text-[#E6D5B8]">
              <span dir="ltr" className="tabular-nums">{t.hero.floatingWaSub}</span>
              <span dir="ltr" className="font-semibold text-[#E6B83A] tabular-nums">4.9 / 5</span>
            </div>

            {/* Home indicator */}
            <div
              aria-hidden="true"
              className="mx-auto mt-3 w-24 h-1 rounded-full bg-[#FFF8EE]/25"
            />
          </div>
        </motion.div>

        {/* Desktop floating Google Rating card (cleanly above bezel — zero overlap) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.45 }}
          className="hidden sm:block absolute start-0 top-0 z-20 rounded-2xl bg-[#FFF8EE] border border-[#E4CFA9] px-3.5 py-2.5 shadow-[0_14px_34px_-14px_rgba(6,78,59,0.28)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F5E6CC] flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-[#064E3B] tabular-nums whitespace-nowrap">
                {t.hero.floatingRatingTitle}
              </p>
              <p className="text-[11px] text-[#4B5563] whitespace-nowrap">
                {t.hero.floatingRatingSub}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Desktop floating WhatsApp card (cleanly below bezel — zero overlap) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.45 }}
          className="hidden sm:block absolute end-0 bottom-0 z-20 rounded-2xl bg-[#FFF8EE] border border-[#E4CFA9] px-3.5 py-2.5 shadow-[0_14px_34px_-14px_rgba(6,78,59,0.28)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#064E3B] flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-[#064E3B] whitespace-nowrap">
                {t.hero.floatingWaTitle}
              </p>
              <p className="text-[11px] text-[#4B5563] tabular-nums whitespace-nowrap" dir="ltr">
                {t.hero.floatingWaSub}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile stacked companion cards beneath bezel (zero overlap on small screens) */}
      <div className="sm:hidden mt-6 grid grid-cols-1 gap-2.5 w-full max-w-[280px]">
        <div className="rounded-2xl bg-[#FFF8EE] border border-[#E4CFA9] px-3.5 py-2.5 shadow-sm flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#F5E6CC] flex items-center justify-center shrink-0">
            <Star className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold text-[#064E3B] tabular-nums">
              {t.hero.floatingRatingTitle}
            </p>
            <p className="text-[11px] text-[#4B5563]">
              {t.hero.floatingRatingSub}
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-[#FFF8EE] border border-[#E4CFA9] px-3.5 py-2.5 shadow-sm flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#064E3B] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold text-[#064E3B]">
              {t.hero.floatingWaTitle}
            </p>
            <p className="text-[11px] text-[#4B5563] tabular-nums" dir="ltr">
              {t.hero.floatingWaSub}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
