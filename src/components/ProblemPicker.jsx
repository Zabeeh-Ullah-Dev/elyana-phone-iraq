import { useState } from 'react';
import {
  BatteryCharging,
  Camera,
  Check,
  Copy,
  Cpu,
  Droplets,
  HelpCircle,
  MessageCircle,
  Smartphone,
  Volume2,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildProblemMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const PROBLEM_ICONS = {
  screen: Smartphone,
  battery: BatteryCharging,
  charging: Zap,
  camera: Camera,
  water: Droplets,
  software: Cpu,
  audio: Volume2,
  other: HelpCircle,
};

export function ProblemPicker({ lang, t }) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProblem, setSelectedProblem] = useState('screen');
  const [selectedBrand, setSelectedBrand] = useState('iphone');
  const [modelNote, setModelNote] = useState('');
  const [copied, setCopied] = useState(false);

  const problemObj =
    t.picker.problems.find((p) => p.id === selectedProblem) ?? t.picker.problems[0];
  const brandObj =
    t.picker.brands.find((b) => b.id === selectedBrand) ?? t.picker.brands[0];

  const message = buildProblemMessage({
    lang,
    problemLabel: problemObj.label,
    brandLabel: brandObj.label,
    modelNote,
  });

  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="problem-picker" className="py-16 md:py-24 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-10 md:mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#064E3B]">
            {t.picker.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {t.picker.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive Controls */}
          <div className="lg:col-span-7 flex flex-col gap-8 rounded-3xl bg-[#F5E6CC]/65 border border-[#E4CFA9] p-6 sm:p-8">
            {/* Step 1: Problem */}
            <div>
              <p className="text-sm font-semibold text-[#064E3B] mb-3.5">
                {t.picker.step1Label}
              </p>
              <div
                role="radiogroup"
                aria-label={t.picker.step1Label}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              >
                {t.picker.problems.map((problem) => {
                  const Icon = PROBLEM_ICONS[problem.id];
                  const active = selectedProblem === problem.id;
                  return (
                    <button
                      key={problem.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedProblem(problem.id)}
                      className={`group flex flex-col items-start gap-2 rounded-2xl p-3.5 text-start border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-[#064E3B] text-[#FFF8EE] border-[#064E3B] shadow-md -translate-y-0.5'
                          : 'bg-[#FFF8EE] text-[#1F2937] border-[#E4CFA9] hover:border-[#D4A017] hover:-translate-y-0.5'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          active ? 'text-[#E6B83A]' : 'text-[#064E3B]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold leading-snug">
                        {problem.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Brand */}
            <div>
              <p className="text-sm font-semibold text-[#064E3B] mb-3.5">
                {t.picker.step2Label}
              </p>
              <div
                role="radiogroup"
                aria-label={t.picker.step2Label}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              >
                {t.picker.brands.map((brand) => {
                  const active = selectedBrand === brand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedBrand(brand.id)}
                      className={`h-11 px-4 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#D4A017] text-[#1F2937] border-[#D4A017] shadow-sm'
                          : 'bg-[#FFF8EE] text-[#1F2937] border-[#E4CFA9] hover:border-[#064E3B]'
                      }`}
                    >
                      {brand.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Model Input */}
            <div>
              <label
                htmlFor="phone-model-input"
                className="block text-sm font-semibold text-[#064E3B] mb-2"
              >
                {t.picker.modelLabel}
              </label>
              <input
                id="phone-model-input"
                type="text"
                value={modelNote}
                onChange={(e) => setModelNote(e.target.value)}
                placeholder={t.picker.modelPlaceholder}
                maxLength={60}
                className="w-full h-12 px-4 rounded-xl bg-[#FFF8EE] border border-[#E4CFA9] text-[#1F2937] placeholder:text-[#6B7280] text-sm sm:text-base focus:border-[#064E3B] transition-colors"
              />
            </div>
          </div>

          {/* Live WhatsApp Message Preview */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#064E3B] pattern-emerald text-[#FFF8EE] p-6 sm:p-8 shadow-[0_24px_56px_-22px_rgba(6,78,59,0.5)]">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#FFF8EE]/14">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#FFF8EE]">
                    {t.picker.previewTitle}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#E6D5B8]">
                    {t.picker.previewHint}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#D4A017]/20 border border-[#D4A017]/40 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
                </div>
              </div>

              <motion.div
                key={`${lang}-${selectedProblem}-${selectedBrand}-${modelNote}`}
                initial={prefersReducedMotion ? false : { opacity: 0.65, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                data-testid="whatsapp-preview-message"
                className="mt-6 rounded-2xl bg-[#FFF8EE] text-[#1F2937] p-5 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line shadow-sm"
              >
                {message}
              </motion.div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="picker-whatsapp-link"
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-[#D4A017] text-[#1F2937] text-sm sm:text-base font-bold hover:bg-[#E6B83A] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.picker.sendBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-xl bg-[#053E2F] border border-[#FFF8EE]/20 text-[#FFF8EE] text-sm font-semibold hover:bg-[#0C644D] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
                    <span>{t.picker.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
                    <span>{t.picker.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
