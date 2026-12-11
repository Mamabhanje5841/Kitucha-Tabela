import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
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
      className="w-full bg-cream/45 py-12 sm:py-16 lg:py-20 border-y border-earth/15"
    >
      <div className="site-container">
        <RevealSection className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 rounded-3xl border border-earth/20 bg-offwhite p-5 sm:p-8 md:grid-cols-12 lg:gap-10 lg:p-10 shadow-card">
            {/* Owner Portrait — Original Photograph */}
            <div className="md:col-span-5 lg:col-span-5">
              <ScaleReveal>
                <div className="group mx-auto max-w-[300px] sm:max-w-xs md:max-w-none rounded-2xl border border-gold/40 bg-cream/35 p-2 shadow-soft transition-shadow duration-300 hover:shadow-card">
                  <PhotoPlaceholder
                    src={businessConfig.media.ownerPortrait.src}
                    alt={`${businessConfig.ownerDisplayName[language]} — ${businessConfig.businessName[language]}, ${businessConfig.shortLocation[language]}`}
                    badge={t.owner.placeholder.badge}
                    title={t.owner.placeholder.title}
                    subtitle={t.owner.placeholder.subtitle}
                    aspectClass="aspect-[3/4]"
                    variant="portrait"
                    imageClassName="object-[50%_42%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </ScaleReveal>
            </div>

            {/* Concise Owner Identity & Direct Contact Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView={prefersReducedMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 'some' }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.06 }
                }
              }}
              className="md:col-span-7 lg:col-span-7"
            >
              <motion.span
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 8 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.4, ease: EASE_OUT_EXPO }
                        }
                      }
                }
                className="inline-block rounded-full border border-gold/50 bg-cream/60 px-3.5 py-1 text-xs font-semibold tracking-wide text-earth-dark"
              >
                {t.owner.sectionLabel}
              </motion.span>

              <motion.h2
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 12 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.42, ease: EASE_OUT_EXPO }
                        }
                      }
                }
                className="mt-4 font-heading text-2xl sm:text-3xl xl:text-4xl font-bold text-forest"
              >
                {businessConfig.ownerDisplayName[language]}
              </motion.h2>

              <motion.p
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 8 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.4, ease: EASE_OUT_EXPO }
                        }
                      }
                }
                className="mt-2 text-sm sm:text-base font-semibold text-earth"
              >
                {t.owner.businessLocation}
              </motion.p>

              <motion.p
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 12 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.42, ease: EASE_OUT_EXPO }
                        }
                      }
                }
                className="mt-4 text-base sm:text-lg leading-relaxed text-forest/90 max-w-xl"
              >
                {t.owner.description}
              </motion.p>

              <motion.div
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
                className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              >
                <a
                  href={businessConfig.contact.telHref}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-earth/30 bg-cream/65 px-6 py-3 text-center text-sm sm:text-base font-semibold text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream hover:border-earth-dark active:scale-[0.98]"
                >
                  <PhoneCall
                    className="h-4 w-4 text-earth shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.owner.ctaContact}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-center text-sm sm:text-base font-semibold text-offwhite shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-card active:scale-[0.98]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.owner.ctaWhatsApp}</span>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
