import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, PhoneCall, Quote } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { PhotoPlaceholder } from '../components/MediaPlaceholder';
import { RevealSection, ScaleReveal } from '../components/MotionPrimitives';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function OwnerSection() {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(t.owner.whatsappMessage);

  return (
    <section
      id="owner"
      className="w-full bg-cream/45 py-14 sm:py-18 lg:py-22 xl:py-24 border-y border-earth/15"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow={t.owner.eyebrow}
          title={t.owner.heading}
          subtitle={t.owner.supportingText}
        />

        <RevealSection>
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-earth/20 bg-offwhite p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:p-10 xl:p-12 shadow-card">
            {/* Owner Portrait — Original Photograph with Gentle Reveal & Hover Scale */}
            <div className="lg:col-span-5 xl:col-span-4">
              <ScaleReveal>
                <div className="group mx-auto max-w-sm lg:max-w-none rounded-2xl border border-gold/40 bg-cream/35 p-2 shadow-soft transition-shadow duration-300 hover:shadow-card">
                  <PhotoPlaceholder
                    src={businessConfig.media.ownerPortrait.src}
                    alt={businessConfig.ownerDisplayName[language]}
                    badge={t.owner.placeholder.badge}
                    title={t.owner.placeholder.title}
                    subtitle={t.owner.placeholder.subtitle}
                    aspectClass="aspect-[3/4]"
                    variant="portrait"
                    imageClassName="object-[50%_42%] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </ScaleReveal>
            </div>

            {/* Owner Introduction, Philosophy & Direct Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView={prefersReducedMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.12 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08 }
                }
              }}
              className="lg:col-span-7 xl:col-span-8"
            >
              <motion.span
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT_EXPO } }
                      }
                }
                className="inline-block rounded-full border border-gold/50 bg-cream/60 px-3.5 py-1 text-xs font-semibold text-earth-dark"
              >
                {t.owner.roleLabel}
              </motion.span>

              <motion.h3
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 14 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } }
                      }
                }
                className="mt-4 font-heading text-2xl sm:text-3xl xl:text-4xl font-bold text-forest"
              >
                {businessConfig.ownerDisplayName[language]}
              </motion.h3>

              <motion.p
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT_EXPO } }
                      }
                }
                className="mt-1.5 text-sm sm:text-base font-medium text-earth"
              >
                {businessConfig.businessName[language]} • {businessConfig.shortLocation[language]}
              </motion.p>

              <motion.p
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } }
                      }
                }
                className="mt-5 text-base sm:text-lg xl:text-xl leading-relaxed text-forest/90"
              >
                {t.owner.introduction}
              </motion.p>

              <motion.div
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 14 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } }
                      }
                }
                className="mt-6 rounded-2xl border-l-4 border-gold bg-cream/45 p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-earth">
                  <Quote className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span>{t.owner.philosophyLabel}</span>
                </div>
                <p className="mt-2 text-sm sm:text-base xl:text-lg italic leading-relaxed text-forest">
                  {t.owner.philosophy}
                </p>
              </motion.div>

              <motion.div
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 12 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT_EXPO } }
                      }
                }
                className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              >
                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  href={businessConfig.contact.telHref}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-earth/30 bg-cream/65 px-6 py-3.5 text-sm sm:text-base font-semibold text-forest transition-colors duration-200 hover:bg-cream hover:border-earth-dark"
                >
                  <PhoneCall
                    className="h-4 w-4 text-earth shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.owner.ctaContact}</span>
                </motion.a>

                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm sm:text-base font-semibold text-offwhite shadow-soft transition-colors duration-200 hover:bg-forest-dark hover:shadow-card"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.owner.ctaWhatsApp}</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
