import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, Droplets, MessageCircle } from 'lucide-react';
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
            const isWholesale = product.id === 'wholesale';
            const Icon = isWholesale ? Building2 : Droplets;

            return (
              <StaggerItem key={product.id}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-earth/20 bg-cream/30 p-6 sm:p-8 lg:p-10 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-card">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-earth/20 bg-offwhite px-3.5 py-1 text-xs font-semibold text-earth-dark transition-colors duration-200 group-hover:border-gold/60">
                        {product.tag}
                      </span>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-gold-light transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl xl:text-3xl font-bold text-forest transition-colors duration-200 group-hover:text-forest-dark">
                      {product.title}
                    </h3>

                    <p className="mt-3 text-base sm:text-lg leading-relaxed text-forest/80">
                      {product.description}
                    </p>

                    <div className="mt-5 rounded-2xl border border-earth/15 bg-offwhite/90 p-4 sm:p-5 transition-transform duration-300 group-hover:scale-[1.01]">
                      <p className="text-xs font-semibold uppercase tracking-wide text-earth">
                        {product.audienceLabel}
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-forest">
                        {product.audience}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-5 border-t border-earth/15">
                    <motion.a
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      href={buildWhatsAppUrl(product.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm sm:text-base font-semibold text-offwhite transition-colors duration-200 hover:bg-forest-dark"
                    >
                      <MessageCircle className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{product.cta}</span>
                    </motion.a>

                    <motion.button
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      type="button"
                      onClick={() => onSelectEnquiryType(product.id)}
                      aria-label={`${product.title} - ${t.products.ctaContact}`}
                      className="group/btn inline-flex items-center justify-center gap-1.5 rounded-full border border-earth/30 bg-offwhite px-5 py-3.5 text-sm sm:text-base font-semibold text-forest transition-colors duration-200 hover:bg-cream"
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
