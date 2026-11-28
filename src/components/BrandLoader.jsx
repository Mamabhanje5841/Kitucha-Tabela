import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { LogoMark } from './MediaPlaceholder';

/**
 * Lightweight, non-blocking branded entrance overlay (~550ms) featuring the
 * official MAMA BHANJE Dairy logo, Marathi & English names, and tagline.
 */
export function BrandLoader() {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 550);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-offwhite/95 backdrop-blur-sm px-4 text-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <LogoMark
              src={businessConfig.media.logo.src}
              alt={businessConfig.media.logo.alt}
              size="lg"
              className="border-gold/60 shadow-card"
            />
            <p className="mt-4 font-heading text-xl sm:text-2xl font-extrabold tracking-wide text-forest">
              {businessConfig.businessNameEnglish}
            </p>
            <p className="mt-0.5 text-base sm:text-lg font-bold text-earth">
              मामा भांजे डेअरी
            </p>
            <p className="mt-1.5 text-xs sm:text-sm font-medium text-forest/75">
              {businessConfig.businessTagline[language]}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
