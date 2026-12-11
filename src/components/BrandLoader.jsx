import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { businessConfig } from '../config/businessConfig';
import { LogoMark } from './MediaPlaceholder';

const INTRO_DURATION_MS = 2200;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

/**
 * Full-screen intro overlay shown on every fresh visit or page refresh (~2.2s),
 * highlighting Kittu's original portrait first, followed by the KITUCHA TABELA mark.
 */
export function BrandLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const kittuSrc = businessConfig.media.preloader?.src || businessConfig.media.hero.src;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, INTRO_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-loader"
          role="status"
          aria-live="polite"
          aria-label="आमच्या लाडक्या किट्टूचा तबेला ❤️ — KITUCHA TABELA"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.45, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-cream via-offwhite to-cream px-4 py-6 text-center will-change-[opacity]"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="flex max-w-full flex-col items-center"
          >
            {/* Main Element: Original Kittu Portrait */}
            {kittuSrc && (
              <div className="mx-auto w-full max-w-[260px] sm:max-w-[310px] md:max-w-[340px] overflow-hidden rounded-3xl border border-gold/45 bg-offwhite p-2 sm:p-2.5 shadow-card">
                <img
                  src={kittuSrc}
                  alt="आमच्या लाडक्या किट्टूचा तबेला ❤️"
                  width={768}
                  height={1024}
                  loading="eager"
                  fetchpriority="high"
                  decoding="sync"
                  className="mx-auto block h-auto max-h-[48dvh] sm:max-h-[54dvh] w-full rounded-2xl object-contain"
                />
              </div>
            )}

            {/* Caption */}
            <p className="mt-4 font-heading text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-forest">
              आमच्या लाडक्या किट्टूचा तबेला ❤️
            </p>

            {/* Secondary Brand Identity (Logo + Name Only) */}
            <div className="mt-4 sm:mt-5 flex flex-col items-center gap-2">
              <LogoMark
                src={businessConfig.media.logo.src}
                alt={businessConfig.media.logo.alt}
                size="md"
              />
              <p className="font-heading text-sm sm:text-base font-extrabold tracking-[0.14em] text-forest/90">
                {businessConfig.businessNameEnglish}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
