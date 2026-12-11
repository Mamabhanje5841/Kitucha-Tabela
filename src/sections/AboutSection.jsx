import { HeartHandshake, ShieldCheck, Sprout } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import {
  RevealSection,
  ScaleReveal,
  StaggerContainer,
  StaggerItem
} from '../components/MotionPrimitives';

const pillarIcons = [Sprout, ShieldCheck, HeartHandshake];

export function AboutSection() {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="w-full bg-offwhite py-12 sm:py-16 lg:py-20">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-8 md:grid-cols-12 md:gap-x-8 md:gap-y-7 lg:gap-x-10 lg:gap-y-6">
          {/* HEADER + COPY + MOTTO */}
          <div className="order-1 md:col-span-7 md:col-start-1 md:row-start-1 lg:col-span-8">
              <RevealSection>
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide uppercase text-earth mb-2.5">
                  <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
                  {t.about.eyebrow}
                  <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
                </span>

                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-forest">
                  {t.about.heading}
                </h2>

                <p className="mt-3.5 border-l-4 border-gold pl-4 py-0.5 text-base sm:text-lg lg:text-[1.125rem] font-semibold leading-relaxed text-forest">
                  {t.about.description}
                </p>

                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-forest/80">
                  {t.about.extendedCopy}
                </p>

                {/* Guiding Motto Banner */}
                <div className="mt-5 rounded-2xl border border-earth/20 bg-cream/45 px-5 py-3.5 sm:px-6 sm:py-4 shadow-soft">
                  <span className="text-xs font-semibold uppercase tracking-widest text-earth">
                    {t.about.mottoLabel}
                  </span>
                  <p className="mt-1 font-heading text-xl sm:text-2xl font-bold text-forest">
                    {t.about.motto}
                  </p>
                </div>
              </RevealSection>
            </div>

          {/* PHOTO COLUMN: Right on Tablet/Desktop (spans copy + cards on lg+), after intro on Mobile */}
          <div className="order-2 md:col-span-5 md:col-start-8 md:row-start-1 lg:col-span-4 lg:col-start-9 lg:row-span-2 flex justify-center md:justify-end">
            <ScaleReveal className="w-full max-w-[260px] sm:max-w-[285px] md:max-w-[270px] lg:max-w-[330px] 2xl:max-w-[355px]">
                <div className="group w-full rounded-3xl border border-earth/20 bg-cream/40 p-2.5 sm:p-3 shadow-card transition-shadow duration-300 hover:shadow-xl">
                  <div className="relative w-full overflow-hidden rounded-2xl border border-gold/35 bg-cream/60">
                    <img
                      src={businessConfig.media.aboutOwnerPhoto.src}
                      alt={`${businessConfig.ownerDisplayName[language]} — ${businessConfig.businessName[language]}, ${businessConfig.heroLocation[language]}`}
                      width={576}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </ScaleReveal>
            </div>

            {/* 3 FEATURE CARDS: Full-width row on Tablet, aligned under copy beside Photo on Desktop */}
            <div className="order-3 md:col-span-12 md:row-start-2 lg:col-span-8 lg:col-start-1">
              <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-4">
                {t.about.pillars.map((pillar, idx) => {
                  const Icon = pillarIcons[idx % pillarIcons.length];
                  return (
                    <StaggerItem key={pillar.title}>
                      <div className="group flex h-full items-start gap-3.5 md:flex-col md:gap-2.5 rounded-2xl border border-earth/15 bg-cream/25 p-4 sm:p-5 shadow-soft transition-all duration-300 hover:border-gold/70 hover:bg-cream/45 hover:-translate-y-1 hover:shadow-card">
                        <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-gold-light shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-forest leading-snug">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-forest/75">
                            {pillar.text}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>
  );
}
