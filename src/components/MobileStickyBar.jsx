import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../utils/whatsapp';

export function MobileStickyBar({ t }) {
  const whatsappHref = buildWhatsAppUrl(t.hero.primaryMessage);

  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[#FFF8EE]/95 backdrop-blur-md border-t border-[#E4CFA9] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(6,78,59,0.2)]">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#F5E6CC] border border-[#E4CFA9] text-[#064E3B] text-sm font-bold active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>{t.mobileBar.call}</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#064E3B] text-[#FFF8EE] text-sm font-bold active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#E6B83A]" aria-hidden="true" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
