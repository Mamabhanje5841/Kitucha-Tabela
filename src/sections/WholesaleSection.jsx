import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Maximize2, MessageCircle, X } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { PhotoPlaceholder } from '../components/MediaPlaceholder';
import { RevealSection, ScaleReveal } from '../components/MotionPrimitives';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function WholesaleSection({ onSelectEnquiryType }) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const featureSrc = businessConfig.media.wholesaleFeature.src;

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <section
      id="wholesale"
      className="relative w-full overflow-hidden bg-forest py-14 sm:py-18 lg:py-22 xl:py-24 text-offwhite"
    >
      {/* Subtle GPU-only decorative background accents */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-gold/15"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-gold/10"
          />
        </>
      )}

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Wholesale Content */}
          <RevealSection className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wide text-gold-light">
              <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
              {t.wholesale.eyebrow}
            </span>

            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl xl:text-[2.6rem] font-bold text-offwhite leading-tight">
              {t.wholesale.heading}
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-cream/95">
              {t.wholesale.description}
            </p>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-cream/80">
              {t.wholesale.supportingNote}
            </p>

            <div className="mt-7">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gold-light">
                {t.wholesale.targetsTitle}
              </p>

              <motion.ul
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView={prefersReducedMotion ? undefined : 'visible'}
                viewport={{ once: true, amount: 0.15 }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.05 } }
                }}
                className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {t.wholesale.targets.map((target) => (
                  <motion.li
                    key={target}
                    variants={
                      prefersReducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 10 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.4, ease: EASE_OUT_EXPO }
                            }
                          }
                    }
                    className="group flex items-center gap-2.5 rounded-xl border border-gold/20 bg-forest-dark/60 px-3.5 py-2.5 text-sm font-medium text-offwhite transition-colors duration-200 hover:border-gold/55 hover:bg-forest-dark/85"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{target}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <motion.button
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                type="button"
                onClick={() => onSelectEnquiryType('wholesale')}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm sm:text-base font-bold text-forest-dark shadow-gold transition-colors duration-200 hover:bg-gold-light"
              >
                <span>{t.wholesale.ctaPrimary}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href={buildWhatsAppUrl(t.wholesale.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 bg-forest-dark/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-offwhite transition-colors duration-200 hover:border-gold hover:bg-forest-dark"
              >
                <MessageCircle
                  className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{t.wholesale.ctaWhatsApp}</span>
              </motion.a>
            </div>
          </RevealSection>

          {/* Right Wholesale Milk Supply Photo Card */}
          <ScaleReveal delay={0.12} className="lg:col-span-5">
            {featureSrc ? (
              <motion.button
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group flex w-full flex-col overflow-hidden rounded-3xl border border-gold/35 bg-forest-dark/70 p-3 sm:p-4 text-left shadow-card transition-all duration-300 hover:border-gold/70 hover:shadow-xl"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-gold/25 bg-forest-dark">
                  <img
                    src={featureSrc}
                    alt={t.wholesale.mediaPlaceholder.alt || t.wholesale.mediaPlaceholder.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 bg-forest-dark/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-offwhite/95 text-forest shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="px-1 pt-4 pb-1">
                  <span className="inline-block rounded-full border border-gold/40 bg-forest px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                    {t.wholesale.mediaPlaceholder.badge}
                  </span>
                  <h3 className="mt-2.5 font-heading text-lg sm:text-xl font-bold text-offwhite">
                    {t.wholesale.mediaPlaceholder.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-cream/85">
                    {t.wholesale.mediaPlaceholder.subtitle}
                  </p>
                </div>
              </motion.button>
            ) : (
              <div className="group rounded-3xl border border-gold/30 bg-forest-dark/60 p-3 shadow-card transition-shadow duration-300 hover:border-gold/55">
                <PhotoPlaceholder
                  src={null}
                  alt={t.wholesale.mediaPlaceholder.title}
                  badge={t.wholesale.mediaPlaceholder.badge}
                  title={t.wholesale.mediaPlaceholder.title}
                  subtitle={t.wholesale.mediaPlaceholder.subtitle}
                  aspectClass="aspect-square"
                  variant="dark"
                />
              </div>
            )}
          </ScaleReveal>
        </div>
      </div>

      {/* Lightbox Modal for Milk Cans Photo */}
      <AnimatePresence>
        {lightboxOpen && featureSrc && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={t.wholesale.mediaPlaceholder.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/85 p-4 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-gold/40 bg-offwhite p-4 sm:p-6 text-forest shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-earth">
                    {t.wholesale.mediaPlaceholder.badge}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-forest">
                    {t.wholesale.mediaPlaceholder.title}
                  </h3>
                </div>
                <motion.button
                  whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label={t.farm.closeLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/25 bg-cream/60 text-forest hover:bg-cream transition-colors"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl border border-earth/20 bg-forest-dark">
                <img
                  src={featureSrc}
                  alt={t.wholesale.mediaPlaceholder.alt || t.wholesale.mediaPlaceholder.title}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <p className="mt-4 text-sm text-forest/80">
                {t.wholesale.mediaPlaceholder.subtitle}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
