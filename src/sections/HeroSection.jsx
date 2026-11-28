import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { PhotoPlaceholder } from '../components/MediaPlaceholder';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function HeroSection({ onSelectEnquiryType }) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { hero } = businessConfig.media;

  const fadeProps = (delay = 0, y = 16) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE_OUT_EXPO }
        };

  const buttonStagger = prefersReducedMotion
    ? {}
    : {
        initial: 'hidden',
        animate: 'visible',
        variants: {
          hidden: {},
          visible: {
            transition: { delayChildren: 0.22, staggerChildren: 0.08 }
          }
        }
      };

  const buttonItem = prefersReducedMotion
    ? {}
    : {
        variants: {
          hidden: { opacity: 0, y: 12 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, ease: EASE_OUT_EXPO }
          }
        }
      };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-gradient-to-b from-cream/55 via-offwhite to-offwhite pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 xl:pt-16 xl:pb-24"
    >
      {/* Subtle decorative gold top rule */}
      <div className="heritage-divider mb-6 sm:mb-9 opacity-70" aria-hidden="true" />

      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              {...fadeProps(0.04, 10)}
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-earth/25 bg-cream/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-earth-dark"
            >
              <MapPin className="h-3.5 w-3.5 text-earth shrink-0" aria-hidden="true" />
              <span className="break-words">{t.hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              {...fadeProps(0.1, 14)}
              className="font-heading text-[1.75rem] sm:text-4xl lg:text-[2.65rem] xl:text-5xl 2xl:text-[3.35rem] font-extrabold text-forest leading-[1.24] break-words"
            >
              {t.hero.heading}
            </motion.h1>

            <motion.p
              {...fadeProps(0.18, 16)}
              className="mt-4 sm:mt-5 text-base sm:text-lg xl:text-xl text-forest/85 leading-relaxed max-w-2xl"
            >
              {t.hero.subheading}
            </motion.p>

            {/* Staggered Primary & Secondary Action Buttons */}
            <motion.div
              {...buttonStagger}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <motion.div {...buttonItem}>
                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  href={buildWhatsAppUrl(t.hero.whatsappOrderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex sm:inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm sm:text-base font-semibold text-offwhite shadow-soft transition-colors duration-200 hover:bg-forest-dark hover:shadow-card"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.hero.ctaOrder}</span>
                </motion.a>
              </motion.div>

              <motion.div {...buttonItem}>
                <motion.button
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  type="button"
                  onClick={() => onSelectEnquiryType('wholesale')}
                  className="group flex w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 rounded-full border border-earth bg-cream/65 px-6 py-3.5 text-sm sm:text-base font-semibold text-forest transition-colors duration-200 hover:bg-cream hover:border-earth-dark"
                >
                  <Building2
                    className="h-4 w-4 text-earth shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.hero.ctaWholesale}</span>
                </motion.button>
              </motion.div>

              <motion.div {...buttonItem}>
                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  href="#contact"
                  className="group flex sm:inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/20 bg-offwhite px-5 py-3.5 text-sm sm:text-base font-semibold text-forest transition-colors duration-200 hover:border-forest hover:bg-cream/40"
                >
                  <PhoneCall className="h-4 w-4 text-earth shrink-0" aria-hidden="true" />
                  <span>{t.hero.ctaContact}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Large Hero Media Placeholder Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="relative lg:col-span-6"
          >
            {/* Subtle floating decorative gold elements */}
            {!prefersReducedMotion && (
              <>
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -top-2.5 right-6 z-10 h-3 w-3 rounded-full bg-gold/65 shadow-sm"
                />
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  className="pointer-events-none absolute -bottom-2 left-8 z-10 h-2.5 w-2.5 rounded-full bg-earth/45"
                />
              </>
            )}

            <div className="relative rounded-3xl border border-earth/20 bg-offwhite p-2.5 sm:p-3.5 shadow-card transition-shadow duration-300 hover:shadow-xl">
              {hero.type === 'video' && hero.src ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-forest-dark">
                  <video
                    src={hero.src}
                    poster={hero.poster || undefined}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <PhotoPlaceholder
                  src={hero.src}
                  alt={t.hero.mediaPlaceholder.title}
                  badge={t.hero.mediaPlaceholder.badge}
                  title={t.hero.mediaPlaceholder.title}
                  subtitle={t.hero.mediaPlaceholder.subtitle}
                  aspectClass="aspect-[16/10]"
                />
              )}

              {/* Subtle bottom spec strip */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-forest/70">
                <span>{t.hero.mediaPlaceholder.specNote}</span>
                <span className="font-semibold text-earth">
                  {businessConfig.shortLocation[language]}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust-Focused Highlights Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
          variants={{
            hidden: {},
            visible: {
              transition: { delayChildren: 0.34, staggerChildren: 0.08 }
            }
          }}
          className="mt-10 sm:mt-12 lg:mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6"
        >
          {t.hero.highlights.map((item) => (
            <motion.div
              key={item.title}
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 16 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, ease: EASE_OUT_EXPO }
                      }
                    }
              }
              className="group rounded-2xl border border-earth/15 bg-offwhite p-5 sm:p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card"
            >
              <div
                className="mb-2.5 h-1 w-8 rounded-full bg-gold transition-all duration-300 group-hover:w-12"
                aria-hidden="true"
              />
              <h2 className="text-base sm:text-lg font-bold text-forest">{item.title}</h2>
              <p className="mt-1 text-sm text-forest/75 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
