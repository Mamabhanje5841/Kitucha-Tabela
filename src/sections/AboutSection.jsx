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
    <section id="about" className="w-full bg-offwhite py-14 sm:py-18 lg:py-22 xl:py-24">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-8 lg:gap-10 xl:gap-12">
          {/* LEFT SIDE: Authentic Owner Photograph with Milk Cans */}
          <div className="md:col-span-5 xl:col-span-4">
            <ScaleReveal>
              <div className="group mx-auto w-full max-w-[380px] md:max-w-[440px] rounded-3xl border border-earth/20 bg-cream/40 p-2.5 sm:p-3 shadow-card transition-shadow duration-300 hover:shadow-xl">
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-gold/35 bg-cream/60">
                  <img
                    src={businessConfig.media.aboutOwnerPhoto.src}
                    alt={`${businessConfig.ownerDisplayName[language]} — ${businessConfig.businessName[language]}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_62%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </ScaleReveal>
          </div>

          {/* RIGHT SIDE: About Us Heading, Introduction, Motto & 3 Feature Cards */}
          <div className="md:col-span-7 xl:col-span-8">
            <RevealSection>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide uppercase text-earth mb-3">
                <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
                {t.about.eyebrow}
                <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
              </span>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-forest">
                {t.about.heading}
              </h2>

              <p className="mt-3.5 text-base sm:text-lg font-medium leading-relaxed text-forest/90">
                {t.about.description}
              </p>

              <p className="mt-3 text-sm sm:text-base xl:text-[1.05rem] leading-relaxed text-forest/80">
                {t.about.extendedCopy}
              </p>

              {/* Guiding Motto Banner */}
              <div className="mt-6 rounded-2xl border border-earth/20 bg-cream/45 px-5 py-4 sm:px-6 sm:py-5 shadow-soft">
                <span className="text-xs font-semibold uppercase tracking-widest text-earth">
                  {t.about.mottoLabel}
                </span>
                <p className="mt-1 font-heading text-xl sm:text-2xl font-bold text-forest">
                  {t.about.motto}
                </p>
              </div>
            </RevealSection>

            {/* 3 Feature Cards Below Introduction */}
            <StaggerContainer className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-5">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <StaggerItem key={pillar.title}>
                    <div className="group flex h-full items-start gap-3.5 xl:flex-col xl:gap-3 rounded-2xl border border-earth/15 bg-cream/25 p-5 shadow-soft transition-all duration-300 hover:border-gold/70 hover:bg-cream/45 hover:-translate-y-1 hover:shadow-card">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-gold-light shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-forest leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-forest/75">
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
