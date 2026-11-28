import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { PhotoPlaceholder } from '../components/MediaPlaceholder';
import { StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function FarmSection() {
  const { t } = useLanguage();

  return (
    <section
      id="farm"
      className="w-full bg-cream/35 py-14 sm:py-18 lg:py-22 xl:py-24 border-y border-earth/15"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow={t.farm.eyebrow}
          title={t.farm.heading}
          subtitle={t.farm.supportingText}
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-6 lg:gap-7">
          {t.farm.slots.map((slot, index) => {
            const mediaEntry = businessConfig.media.farmEnvironment.find(
              (item) => item.id === slot.id
            );
            // First 2 cards span 3 cols each on tablet/desktop; remaining 3 span 2 cols each
            const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
            const aspectClass = index < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';

            return (
              <StaggerItem key={slot.id} className={spanClass}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-earth/20 bg-offwhite p-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-gold/70">
                  <PhotoPlaceholder
                    src={mediaEntry?.src || null}
                    alt={slot.title}
                    badge={slot.tag}
                    title={slot.title}
                    subtitle={slot.caption}
                    aspectClass={aspectClass}
                  />
                  <div className="px-2 pt-3 pb-1">
                    <h3 className="text-base font-bold text-forest transition-colors duration-200 group-hover:text-earth">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-sm text-forest/75 leading-relaxed">
                      {slot.caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
