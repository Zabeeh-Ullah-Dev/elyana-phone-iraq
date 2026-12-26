import { useState } from 'react';
import { Wrench } from 'lucide-react';

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#064E3B] pattern-emerald flex flex-col items-center justify-center p-6 text-center text-[#FFF8EE]"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#D4A017]/20 border border-[#D4A017]/40 flex items-center justify-center mb-3">
          <Wrench className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#E6D5B8] max-w-[200px]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
