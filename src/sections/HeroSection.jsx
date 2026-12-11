import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, MessageCircle, PhoneCall } from 'lucide-react';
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
      className="relative w-full overflow-hidden bg-gradient-to-b from-cream/55 via-offwhite to-offwhite py-5 sm:py-10 lg:py-14 xl:py-16"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-8 lg:gap-10 xl:gap-14">
          {/* Left Copy Column */}
          <div className="md:col-span-7">
            <motion.div
              {...fadeProps(0.04, 10)}
              className="mb-4 inline-flex max-w-full items-center rounded-full border border-earth/25 bg-cream/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-earth-dark"
            >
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

            {/* Action Buttons */}
            <motion.div
              {...buttonStagger}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <motion.div {...buttonItem}>
                <a
                  href={buildWhatsAppUrl(t.hero.whatsappOrderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] sm:inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 sm:px-6 py-3.5 text-center text-sm sm:text-base font-semibold text-offwhite shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-card active:scale-[0.98]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.hero.ctaOrder}</span>
                </a>
              </motion.div>

              <motion.div {...buttonItem}>
                <button
                  type="button"
                  onClick={() => onSelectEnquiryType('wholesale')}
                  className="group flex min-h-[44px] w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 rounded-full border border-earth bg-cream/65 px-5 sm:px-6 py-3.5 text-center text-sm sm:text-base font-semibold text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream hover:border-earth-dark active:scale-[0.98]"
                >
                  <Building2
                    className="h-4 w-4 text-earth shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.hero.ctaWholesale}</span>
                </button>
              </motion.div>

              <motion.div {...buttonItem}>
                <a
                  href="#contact"
                  className="group flex min-h-[44px] sm:inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/20 bg-offwhite px-5 py-3.5 text-center text-sm sm:text-base font-semibold text-forest transition-all duration-200 hover:-translate-y-0.5 hover:border-forest hover:bg-cream/40 active:scale-[0.98]"
                >
                  <PhoneCall className="h-4 w-4 text-earth shrink-0" aria-hidden="true" />
                  <span>{t.hero.ctaContact}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Hero Portrait Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="md:col-span-5"
          >
            <figure className="mx-auto md:ml-auto md:mr-0 w-full max-w-[250px] sm:max-w-[300px] md:max-w-[300px] lg:max-w-[345px] xl:max-w-[375px] 2xl:max-w-[410px] rounded-3xl border border-earth/20 bg-offwhite p-2.5 sm:p-3 shadow-card transition-shadow duration-300 hover:shadow-xl">
              {hero.src ? (
                <div className="overflow-hidden rounded-2xl border border-gold/40 bg-cream/40 shadow-sm">
                  <img
                    src={hero.src}
                    alt={`${t.hero.caption} — ${businessConfig.businessName[language]}, ${businessConfig.heroLocation[language]}`}
                    width={768}
                    height={1024}
                    loading="eager"
                    fetchpriority="high"
                    decoding="sync"
                    className="block h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <PhotoPlaceholder
                  src={hero.src}
                  alt={t.hero.mediaPlaceholder.title}
                  badge={t.hero.mediaPlaceholder.badge}
                  title={t.hero.mediaPlaceholder.title}
                  subtitle={t.hero.mediaPlaceholder.subtitle}
                  aspectClass="aspect-[3/4]"
                  className="border-gold/35 shadow-sm"
                />
              )}

              <figcaption className="pt-3 pb-1 text-center font-heading text-base sm:text-lg lg:text-xl font-bold text-forest tracking-wide">
                {t.hero.caption}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
