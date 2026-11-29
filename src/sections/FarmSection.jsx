import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

function formatPhotoTag(num, language) {
  const padded = String(num).padStart(2, '0');
  if (language === 'mr') {
    const devanagari = padded.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
    return `छायाचित्र ${devanagari}`;
  }
  return `Photo ${padded}`;
}

export function FarmSection() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  // Only show photo cards that have an actual original photograph available,
  // numbered sequentially from 01 without gaps.
  const visiblePhotos = t.farm.items
    .map((item) => {
      const mediaEntry = businessConfig.media.farmPhotos.find(
        (entry) => entry.id === item.id
      );
      return { ...item, src: mediaEntry?.src || null };
    })
    .filter((item) => Boolean(item.src))
    .map((item, idx) => ({
      ...item,
      tag: formatPhotoTag(idx + 1, language)
    }));

  const activeItem = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && visiblePhotos.length > 1) {
        setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
      } else if (e.key === 'ArrowLeft' && visiblePhotos.length > 1) {
        setActiveIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visiblePhotos.length]);

  if (visiblePhotos.length === 0) {
    return null;
  }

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

        {/* Responsive Grid: 3 cols on desktop, 2 cols on tablet, 1 col on mobile */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visiblePhotos.map((item, idx) => (
            <StaggerItem key={item.id}>
              <motion.button
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-earth/20 bg-offwhite p-3 text-left shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:border-gold/70"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-earth/20 bg-forest-dark">
                  {/* Subtle ambient backdrop keeps full subject uncropped inside uniform 4:3 cards */}
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-35 blur-md scale-110"
                  />
                  <img
                    src={item.src}
                    alt={item.alt || item.title}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 z-10 bg-forest-dark/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-offwhite/95 text-forest shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2 pt-3 pb-1">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-earth mb-1">
                      {item.tag}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-forest transition-colors duration-200 group-hover:text-earth">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-forest/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-3 text-xs font-medium text-earth/90">
                    {t.farm.lightboxHint}
                  </p>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Click-to-Enlarge Lightbox Modal */}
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
                    {activeItem.tag}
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
                  aria-label={t.farm.closeLabel}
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
                  className="flex w-full items-center justify-center overflow-hidden rounded-2xl border border-earth/20 bg-forest-dark"
                >
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt || activeItem.title}
                    className="max-h-[72vh] w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-forest/80 max-w-lg">{activeItem.description}</p>

                {visiblePhotos.length > 1 && (
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                        )
                      }
                      aria-label={t.farm.prevLabel}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/30 bg-cream/50 text-forest hover:bg-cream transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </motion.button>
                    <span className="text-xs font-semibold text-forest/70 px-1">
                      {activeIndex + 1} / {visiblePhotos.length}
                    </span>
                    <motion.button
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % visiblePhotos.length)
                      }
                      aria-label={t.farm.nextLabel}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/30 bg-cream/50 text-forest hover:bg-cream transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
