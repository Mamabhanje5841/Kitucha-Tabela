import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(t.contact.whatsappDefaultGreeting);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.nav.whatsappBtn}
      className="group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-forest p-3 sm:px-4 sm:py-3 text-sm font-semibold text-offwhite shadow-card border border-gold/60 transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-dark active:scale-[0.97]"
    >
      <MessageCircle
        className="h-5 w-5 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      />
      <span className="hidden sm:inline whitespace-nowrap">
        {t.nav.whatsappBtn}
      </span>
    </a>
  );
}
