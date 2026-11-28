import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const href = buildWhatsAppUrl(t.contact.whatsappDefaultGreeting);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.nav.whatsappBtn}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      className="group fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-offwhite shadow-card border border-gold/50 transition-colors duration-200 hover:bg-forest-dark"
    >
      {/* Subtle GPU-accelerated breathing halo */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 rounded-full border border-gold/60"
        />
      )}

      <MessageCircle
        className="relative z-10 h-5 w-5 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      />
      <span className="relative z-10 hidden sm:inline whitespace-nowrap">
        {t.nav.whatsappBtn}
      </span>
    </motion.a>
  );
}
