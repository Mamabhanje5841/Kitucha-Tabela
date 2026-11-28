import { CakeSlice, Milk, Store } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const cardIcons = [Milk, Store, CakeSlice];

export function WhyChooseUsSection() {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="w-full bg-offwhite py-14 sm:py-18 lg:py-22 xl:py-24">
      <div className="site-container">
        <SectionHeader
          eyebrow={t.whyUs.eyebrow}
          title={t.whyUs.heading}
          subtitle={t.whyUs.subheading}
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 lg:gap-7">
          {t.whyUs.cards.map((card, index) => {
            const Icon = cardIcons[index % cardIcons.length];

            return (
              <StaggerItem key={card.title}>
                <article className="group flex h-full flex-col rounded-2xl border border-earth/20 bg-cream/35 p-6 sm:p-7 lg:p-8 shadow-soft transition-all duration-300 hover:border-gold/70 hover:bg-cream/55 hover:-translate-y-1.5 hover:shadow-card">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-gold-light shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className="h-0.5 w-8 rounded-full bg-gold/60 transition-all duration-300 group-hover:w-12 group-hover:bg-gold"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-bold text-forest leading-snug">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-forest/80">
                    {card.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
