import { MapPin, MessageCircle, Star, Users } from 'lucide-react';
import { BUSINESS } from '../utils/whatsapp';
import { AnimatedCounter } from './AnimatedCounter';

export function TrustBar({ t }) {
  return (
    <section
      aria-label="Verified highlights"
      className="bg-[#064E3B] pattern-emerald text-[#FFF8EE] border-y border-[#D4A017]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-9">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y-0 lg:divide-x rtl:lg:divide-x-reverse lg:divide-[#FFF8EE]/12">
          <div className="flex items-center gap-3.5 lg:px-4 first:lg:ps-0">
            <div className="w-11 h-11 rounded-xl bg-[#D4A017]/18 border border-[#D4A017]/35 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-[#E6B83A] text-[#E6B83A]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-2xl md:text-3xl font-bold text-[#FFF8EE] leading-none">
                <AnimatedCounter value={BUSINESS.rating} decimals={1} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#E6D5B8]">{t.trust.ratingLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-6">
            <div className="w-11 h-11 rounded-xl bg-[#D4A017]/18 border border-[#D4A017]/35 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-2xl md:text-3xl font-bold text-[#FFF8EE] leading-none">
                <AnimatedCounter value={BUSINESS.reviewsCount} decimals={0} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#E6D5B8]">{t.trust.reviewsLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-6">
            <div className="w-11 h-11 rounded-xl bg-[#D4A017]/18 border border-[#D4A017]/35 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-xl md:text-2xl font-bold text-[#FFF8EE] leading-none">
                {t.trust.locationValue}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#E6D5B8]">{t.trust.locationLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-6">
            <div className="w-11 h-11 rounded-xl bg-[#D4A017]/18 border border-[#D4A017]/35 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-[#E6B83A]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-xl md:text-2xl font-bold text-[#FFF8EE] leading-none">
                {t.trust.bookingValue}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#E6D5B8]">{t.trust.bookingLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
