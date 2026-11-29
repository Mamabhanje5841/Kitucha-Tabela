import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Maximize2,
  Moon,
  Sunrise,
  Warehouse,
  Wheat,
  X
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { PhotoPlaceholder } from '../components/MediaPlaceholder';
import { RevealSection, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const slotIcons = {
  'main-gotha': Warehouse,
  'buffalo-closeup': Camera,
  'morning-gotha': Sunrise,
  'night-gotha': Moon,
  'daily-work': ClipboardList,
  'pendh-melnyacha-photo': Wheat
};

export function GallerySection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const items = t.gallery.items;
  const featuredItem = items[0];
  const remainingItems = items.slice(1);
  const featuredMedia = businessConfig.media.gallery.find(
    (entry) => entry.id === featuredItem?.id
  );

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const activeMedia =
    activeItem &&
    businessConfig.media.gallery.find((entry) => entry.id === activeItem.id);
  const ActiveIcon = activeItem ? slotIcons[activeItem.id] || Camera : Camera;

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length]);

  return (
    <section id="gallery" className="w-full bg-offwhite py-14 sm:py-18 lg:py-22 xl:py-24">
      <div className="site-container">
        <SectionHeader
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.heading}
          subtitle={t.gallery.subheading}
        />

        {/* Featured Slot 1: Main Gotha Photo (Prominent Layout) */}
        {featuredItem && (
          <RevealSection className="mb-6 lg:mb-8">
            <motion.button
              whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group grid w-full grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-earth/25 bg-cream/35 p-4 sm:p-5 lg:grid-cols-12 lg:gap-8 lg:p-6 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-xl"
            >
              <div className="relative lg:col-span-7 overflow-hidden rounded-2xl">
                <PhotoPlaceholder
                  src={featuredMedia?.src || null}
                  alt={featuredItem.title}
                  badge={featuredItem.category}
                  title={featuredItem.title}
                  subtitle={featuredItem.description}
                  aspectClass="aspect-[16/9]"
                  icon={slotIcons[featuredItem.id] || Warehouse}
                >
                  <span
                    className="pointer-events-none absolute inset-0 z-10 bg-forest-dark/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-offwhite/95 text-forest shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </PhotoPlaceholder>
              </div>

              <div className="lg:col-span-5 px-1 sm:px-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-offwhite px-3.5 py-1 text-xs font-semibold text-earth-dark">
                  {t.gallery.featuredBadge}
                </span>

                <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-forest group-hover:text-earth transition-colors duration-200">
                  {featuredItem.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-forest/80">
                  {featuredItem.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest group-hover:text-earth transition-colors">
                  <Maximize2 className="h-4 w-4 text-earth" aria-hidden="true" />
                  {t.gallery.lightboxHint}
                </span>
              </div>
            </motion.button>
          </RevealSection>
        )}

        {/* Remaining 5 Balanced Photo Slots (2-up + 3-up on md/lg; 1-up on mobile) */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-6 lg:gap-7">
          {remainingItems.map((item, idx) => {
            const actualIndex = idx + 1;
            const mediaEntry = businessConfig.media.gallery.find(
              (entry) => entry.id === item.id
            );
            const SlotIcon = slotIcons[item.id] || Camera;
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            const aspectClass = idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';

            return (
              <StaggerItem key={item.id} className={spanClass}>
                <motion.button
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  type="button"
                  onClick={() => setActiveIndex(actualIndex)}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-earth/20 bg-offwhite p-3 text-left shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-card"
                >
                  <div className="relative w-full overflow-hidden rounded-2xl">
                    <PhotoPlaceholder
                      src={mediaEntry?.src || null}
                      alt={item.alt || item.title}
                      badge={item.category}
                      title={item.title}
                      subtitle={item.description}
                      aspectClass={aspectClass}
                      fit={mediaEntry?.fit || 'cover'}
                      className={mediaEntry?.fit === 'contain' ? '!bg-forest-dark' : ''}
                      icon={SlotIcon}
                    >
                      <span
                        className="pointer-events-none absolute inset-0 z-10 bg-forest-dark/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      <span className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-offwhite/95 text-forest shadow-sm transition-transform duration-300 group-hover:scale-110">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </PhotoPlaceholder>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-2 pt-3 pb-1">
                    <div>
                      {mediaEntry?.src && (
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-earth mb-1">
                          {item.category}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-forest group-hover:text-earth transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-forest/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-2 text-xs font-medium text-earth/85">
                      {t.gallery.lightboxHint}
                    </p>
                  </div>
                </motion.button>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Accessible Lightbox Modal with Smooth Slide Navigation */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/85 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-gold/40 bg-offwhite p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-earth">
                    {activeItem.category}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-forest">
                    {activeItem.title}
                  </h3>
                </div>
                <motion.button
                  whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={t.gallery.closeLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/25 bg-cream/60 text-forest hover:bg-cream transition-colors"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PhotoPlaceholder
                    src={activeMedia?.src || null}
                    alt={activeItem.alt || activeItem.title}
                    badge={activeItem.category}
                    title={activeItem.title}
                    subtitle={t.gallery.placeholderNotice}
                    aspectClass={activeMedia?.src ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[16/10]'}
                    fit={activeMedia?.src ? 'contain' : 'cover'}
                    className={activeMedia?.src ? '!bg-forest-dark' : ''}
                    icon={ActiveIcon}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-forest/80 max-w-lg">{activeItem.description}</p>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                    }
                    aria-label={t.gallery.prevLabel}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/30 bg-cream/50 text-forest hover:bg-cream transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </motion.button>
                  <span className="text-xs font-semibold text-forest/70 px-1">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <motion.button
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                    aria-label={t.gallery.nextLabel}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/30 bg-cream/50 text-forest hover:bg-cream transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
