import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Home, MessageCircle, Store } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function ProductsSection({ onSelectEnquiryType }) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="products" className="w-full bg-offwhite py-14 sm:py-18 lg:py-22 xl:py-24">
      <div className="site-container">
        <SectionHeader
          eyebrow={t.products.eyebrow}
          title={t.products.heading}
          subtitle={t.products.subheading}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {t.products.items.map((product) => {
            const isCommercial = product.id === 'wholesale';
            const Icon = isCommercial ? Store : Home;

            return (
              <StaggerItem key={product.id}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:-translate-y-1.5 ${
                    isCommercial
                      ? 'border-gold/40 bg-forest text-offwhite shadow-card hover:border-gold hover:shadow-xl'
                      : 'border-earth/25 bg-cream/45 text-forest shadow-soft hover:border-gold/80 hover:shadow-card'
                  }`}
                >
                  {/* Top subtle accent rule to visually anchor each card */}
                  <div
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-1 ${
                      isCommercial
                        ? 'bg-gradient-to-r from-gold-dark via-gold-light to-gold'
                        : 'bg-gradient-to-r from-earth/70 via-gold to-forest/80'
                    }`}
                    aria-hidden="true"
                  />

                  <div>
                    {/* Category Badge & Distinct Icon */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors duration-200 ${
                          isCommercial
                            ? 'border-gold/40 bg-forest-dark/70 text-gold-light group-hover:border-gold'
                            : 'border-earth/25 bg-offwhite text-earth-dark group-hover:border-gold/70'
                        }`}
                      >
                        {product.tag}
                      </span>

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                          isCommercial
                            ? 'border-gold/45 bg-forest-dark text-gold-light'
                            : 'border-earth/25 bg-offwhite text-earth'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3
                      className={`mt-5 font-heading text-2xl xl:text-3xl font-bold leading-snug ${
                        isCommercial ? 'text-offwhite' : 'text-forest'
                      }`}
                    >
                      {product.title}
                    </h3>

                    <p
                      className={`mt-3 text-base sm:text-lg leading-relaxed ${
                        isCommercial ? 'text-cream/90' : 'text-forest/85'
                      }`}
                    >
                      {product.description}
                    </p>

                    {/* Distinct Suitable For Checklist */}
                    <div
                      className={`mt-6 rounded-2xl border p-4 sm:p-5 transition-transform duration-300 group-hover:scale-[1.01] ${
                        isCommercial
                          ? 'border-gold/25 bg-forest-dark/65'
                          : 'border-earth/20 bg-offwhite/90'
                      }`}
                    >
                      <p
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isCommercial ? 'text-gold-light' : 'text-earth'
                        }`}
                      >
                        {product.audienceLabel}
                      </p>

                      <ul className="mt-3 space-y-2.5">
                        {product.audienceItems.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-sm sm:text-base font-medium ${
                              isCommercial ? 'text-offwhite/95' : 'text-forest'
                            }`}
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isCommercial ? 'text-gold' : 'text-earth'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Distinct Card Actions */}
                  <div
                    className={`mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-5 border-t ${
                      isCommercial ? 'border-gold/25' : 'border-earth/20'
                    }`}
                  >
                    <motion.a
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      href={buildWhatsAppUrl(product.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-200 ${
                        isCommercial
                          ? 'bg-gold text-forest-dark shadow-gold hover:bg-gold-light font-bold'
                          : 'bg-forest text-offwhite shadow-soft hover:bg-forest-dark'
                      }`}
                    >
                      <MessageCircle
                        className={`h-4 w-4 shrink-0 ${
                          isCommercial ? 'text-forest-dark' : 'text-gold-light'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{product.cta}</span>
                    </motion.a>

                    <motion.button
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      type="button"
                      onClick={() => onSelectEnquiryType(product.id)}
                      aria-label={`${product.title} - ${t.products.ctaContact}`}
                      className={`group/btn inline-flex items-center justify-center gap-1.5 rounded-full border px-5 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-200 ${
                        isCommercial
                          ? 'border-gold/45 bg-forest-dark/60 text-offwhite hover:border-gold hover:bg-forest-dark'
                          : 'border-earth/30 bg-offwhite text-forest hover:bg-cream'
                      }`}
                    >
                      <span>{t.products.ctaContact}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
