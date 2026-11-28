import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { PhotoPlaceholder } from '../components/MediaPlaceholder';
import { RevealSection, ScaleReveal } from '../components/MotionPrimitives';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function WholesaleSection({ onSelectEnquiryType }) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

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

          {/* Right Wholesale Media Placeholder */}
          <ScaleReveal delay={0.12} className="lg:col-span-5">
            <div className="group rounded-3xl border border-gold/30 bg-forest-dark/60 p-3 shadow-card transition-shadow duration-300 hover:border-gold/55">
              <PhotoPlaceholder
                src={businessConfig.media.wholesaleFeature.src}
                alt={t.wholesale.mediaPlaceholder.title}
                badge={t.wholesale.mediaPlaceholder.badge}
                title={t.wholesale.mediaPlaceholder.title}
                subtitle={t.wholesale.mediaPlaceholder.subtitle}
                aspectClass="aspect-square"
                variant="dark"
              />
            </div>
          </ScaleReveal>
        </div>
      </div>
    </section>
  );
}
