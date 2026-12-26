export function ServiceMarquee({ t }) {
  const repeated = [...t.services.marqueeItems, ...t.services.marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden bg-[#064E3B] py-3.5 border-y border-[#D4A017]/30 select-none"
    >
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-6 pe-6 whitespace-nowrap"
          >
            <span className="font-heading text-sm sm:text-base font-medium tracking-wide text-[#FFF8EE]">
              {label}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A017] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
