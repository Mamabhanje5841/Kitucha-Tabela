import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Film, X } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { VideoPlaceholder } from '../components/MediaPlaceholder';
import { StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function VideoSection() {
  const { t } = useLanguage();
  const [activeVideo, setActiveVideo] = useState(null);
  const prefersReducedMotion = useReducedMotion();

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

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 xl:grid-cols-4 lg:gap-7">
          {t.videos.items.map((item) => {
            const mediaEntry = businessConfig.media.videos.find(
              (entry) => entry.id === item.id
            );

            return (
              <StaggerItem key={item.id}>
                <VideoPlaceholder
                  src={mediaEntry?.src || null}
                  poster={mediaEntry?.poster || null}
                  tag={item.tag}
                  title={item.title}
                  description={item.description}
                  playLabel={t.videos.playLabel}
                  onPlay={() =>
                    setActiveVideo({
                      ...item,
                      src: mediaEntry?.src || null,
                      poster: mediaEntry?.poster || null
                    })
                  }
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
                    autoPlay
                    playsInline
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
