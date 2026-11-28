import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  Droplets,
  Film,
  Orbit,
  Play,
  Sparkles,
  Sprout,
  Wheat,
  X
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { VideoPlaceholder } from '../components/MediaPlaceholder';
import { RevealSection, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const videoIcons = {
  'video-360-gotha': Orbit,
  'video-milking': Droplets,
  'video-buffalo': Film,
  'video-fodder-feeding': Sprout,
  'video-pendh-melnyacha': Wheat,
  'video-gotha-cleaning': Sparkles,
  'video-daily-activities': Clock
};

export function VideoSection() {
  const { t } = useLanguage();
  const [activeVideo, setActiveVideo] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const items = t.videos.items;
  const featuredItem = items[0];
  const remainingItems = items.slice(1);
  const featuredMedia = businessConfig.media.videos.find(
    (entry) => entry.id === featuredItem?.id
  );
  const FeaturedIcon = featuredItem ? videoIcons[featuredItem.id] || Orbit : Orbit;

  useEffect(() => {
    if (!activeVideo) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  const openVideo = (item, mediaEntry) => {
    setActiveVideo({
      ...item,
      src: mediaEntry?.src || null,
      poster: mediaEntry?.poster || null
    });
  };

  return (
    <section
      id="videos"
      className="w-full bg-cream/40 py-14 sm:py-18 lg:py-22 xl:py-24 border-y border-earth/15"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow={t.videos.eyebrow}
          title={t.videos.heading}
          subtitle={t.videos.subheading}
        />

        {/* Featured Slot 1: 360° Gotha Video */}
        {featuredItem && (
          <RevealSection className="mb-6 lg:mb-8">
            <div className="group grid w-full grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-earth/25 bg-offwhite p-4 sm:p-5 lg:grid-cols-12 lg:gap-8 lg:p-6 shadow-card transition-all duration-300 hover:border-gold/80">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-forest-dark text-offwhite lg:col-span-7">
                {featuredMedia?.src ? (
                  <video
                    src={featuredMedia.src}
                    poster={featuredMedia.poster || undefined}
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    aria-label={featuredItem.title}
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center transition-transform duration-500 group-hover:scale-[1.02]">
                    <div
                      className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-gold/35"
                      aria-hidden="true"
                    />
                    <FeaturedIcon className="mb-2.5 h-8 w-8 text-gold-light" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      MP4 • {featuredItem.tag}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => openVideo(featuredItem, featuredMedia)}
                  aria-label={`${t.videos.playLabel}: ${featuredItem.title}`}
                  className="absolute inset-0 flex items-center justify-center bg-forest-dark/25 transition-colors duration-300 group-hover:bg-forest-dark/40"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold text-forest-dark shadow-gold transition-transform duration-300 group-hover:scale-110">
                    <span
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light/70 opacity-0 transition-all duration-500 group-hover:scale-125 group-hover:opacity-60"
                      aria-hidden="true"
                    />
                    <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
                  </span>
                </button>
              </div>

              <div className="lg:col-span-5 px-1 sm:px-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-cream/60 px-3.5 py-1 text-xs font-semibold text-earth-dark">
                  <Orbit className="h-3.5 w-3.5 text-earth" aria-hidden="true" />
                  {t.videos.featuredBadge}
                </span>

                <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-forest">
                  {featuredItem.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-forest/80">
                  {featuredItem.description}
                </p>

                <div className="mt-6">
                  <motion.button
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    type="button"
                    onClick={() => openVideo(featuredItem, featuredMedia)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm sm:text-base font-semibold text-offwhite shadow-soft transition-colors duration-200 hover:bg-forest-dark"
                  >
                    <Play className="h-4 w-4 text-gold-light fill-current" aria-hidden="true" />
                    <span>{t.videos.playLabel}</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </RevealSection>
        )}

        {/* Remaining 6 Video Slots (3-up on lg, 2-up on sm, 1-up on mobile) */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {remainingItems.map((item) => {
            const mediaEntry = businessConfig.media.videos.find(
              (entry) => entry.id === item.id
            );
            const SlotIcon = videoIcons[item.id] || Film;

            return (
              <StaggerItem key={item.id}>
                <VideoPlaceholder
                  src={mediaEntry?.src || null}
                  poster={mediaEntry?.poster || null}
                  tag={item.tag}
                  title={item.title}
                  description={item.description}
                  playLabel={t.videos.playLabel}
                  icon={SlotIcon}
                  onPlay={() => openVideo(item, mediaEntry)}
                />
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Reusable MP4 Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/85 p-4 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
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
                    {activeVideo.tag}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-forest">
                    {activeVideo.title}
                  </h3>
                </div>
                <motion.button
                  whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label={t.videos.closeLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-earth/25 bg-cream/60 text-forest hover:bg-cream transition-colors"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              {activeVideo.src ? (
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-forest-dark">
                  <video
                    src={activeVideo.src}
                    poster={activeVideo.poster || undefined}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-dashed border-gold/50 bg-forest-dark p-6 text-center text-offwhite">
                  <Film className="mb-3 h-10 w-10 text-gold-light" aria-hidden="true" />
                  <p className="text-base sm:text-lg font-bold">{activeVideo.title}</p>
                  <p className="mt-2 max-w-md text-sm text-cream/85">
                    {t.videos.placeholderNote}
                  </p>
                </div>
              )}

              <p className="mt-4 text-sm text-forest/80">{activeVideo.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
