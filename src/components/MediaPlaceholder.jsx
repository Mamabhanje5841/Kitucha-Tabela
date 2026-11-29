import { Camera, Film, Play, User } from 'lucide-react';

/**
 * Reusable Photograph Placeholder & Real Image Renderer.
 * Displays real `src` image when configured; otherwise renders a clean,
 * dignified architectural placeholder frame ready for genuine photography.
 */
export function PhotoPlaceholder({
  src,
  alt,
  badge,
  title,
  subtitle,
  aspectClass = 'aspect-[4/3]',
  variant = 'photo', // 'photo' | 'portrait' | 'dark'
  fit = 'cover', // 'cover' | 'contain'
  icon: CustomIcon,
  className = '',
  imageClassName = '',
  children
}) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-cream/60 border border-earth/20 ${aspectClass} ${className}`}
      >
        <img
          src={src}
          alt={alt || title || 'Dairy farm photograph'}
          loading="lazy"
          className={`h-full w-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } transition-transform duration-500 group-hover:scale-[1.03] ${imageClassName}`}
        />
        {children}
      </div>
    );
  }

  const Icon = CustomIcon || (variant === 'portrait' ? User : Camera);
  const isDark = variant === 'dark';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${
        isDark
          ? 'bg-forest-dark/70 border-gold/30 text-offwhite'
          : 'bg-cream/55 border-earth/25 text-forest'
      } ${aspectClass} ${className}`}
      role="img"
      aria-label={alt || title}
    >
      {/* Subtle hover zoom container */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <div
          className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110 ${
            isDark
              ? 'bg-forest border-gold/40 text-gold-light'
              : 'bg-offwhite border-earth/25 text-earth shadow-sm'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        {badge && (
          <span
            className={`mb-2 inline-block rounded-full px-3 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
              isDark
                ? 'bg-gold/15 text-gold-light border border-gold/30'
                : 'bg-offwhite/90 text-earth border border-earth/20'
            }`}
          >
            {badge}
          </span>
        )}

        {title && (
          <p
            className={`text-sm sm:text-base font-bold leading-snug max-w-xs ${
              isDark ? 'text-offwhite' : 'text-forest'
            }`}
          >
            {title}
          </p>
        )}

        {subtitle && (
          <p
            className={`mt-1.5 text-xs sm:text-sm leading-relaxed max-w-xs ${
              isDark ? 'text-cream/80' : 'text-forest/70'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Subtle traditional inner border frame */}
      <div
        className={`pointer-events-none absolute inset-3 rounded-xl border border-dashed ${
          isDark ? 'border-gold/30' : 'border-earth/30'
        }`}
        aria-hidden="true"
      />

      {/* Corner ornaments */}
      <span
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-gold rounded-tl"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t-2 border-r-2 border-gold rounded-tr"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-gold rounded-bl"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-gold rounded-br"
        aria-hidden="true"
      />

      {children}
    </div>
  );
}

/**
 * Reusable Video Card / MP4 Media Container.
 */
export function VideoPlaceholder({
  src,
  poster,
  tag,
  title,
  description,
  playLabel,
  icon: CustomIcon,
  onPlay
}) {
  const VideoIcon = CustomIcon || Film;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-earth/20 bg-offwhite shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:border-gold/70">
      <div className="relative aspect-video w-full overflow-hidden bg-forest-dark text-offwhite">
        {poster ? (
          <>
            <img
              src={poster}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-35 blur-md scale-110"
            />
            <img
              src={poster}
              alt={title}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </>
        ) : src ? (
          <video
            src={src}
            preload="metadata"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            aria-label={title}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center transition-transform duration-500 group-hover:scale-[1.03]">
            <div
              className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-gold/30"
              aria-hidden="true"
            />
            <VideoIcon className="mb-2 h-6 w-6 text-gold/85" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
              MP4 • {tag}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onPlay}
          aria-label={`${playLabel}: ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-forest-dark/25 transition-colors duration-300 group-hover:bg-forest-dark/40"
        >
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold text-forest-dark shadow-gold transition-transform duration-300 group-hover:scale-110">
            <span
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light/70 opacity-0 transition-all duration-500 group-hover:scale-125 group-hover:opacity-60"
              aria-hidden="true"
            />
            <Play className="ml-0.5 h-6 w-6 fill-current transition-transform duration-200 group-hover:scale-105" aria-hidden="true" />
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {tag && (
          <span className="text-xs font-semibold uppercase tracking-wider text-earth">
            {tag}
          </span>
        )}
        <h3 className="mt-1 font-heading text-lg font-bold text-forest">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-forest/75">{description}</p>
        <div className="mt-4 pt-3 border-t border-cream-dark/70">
          <button
            type="button"
            onClick={onPlay}
            className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-earth transition-colors"
          >
            <Play
              className="h-4 w-4 text-earth transition-transform duration-200 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
            <span>{playLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Centralized Official Brand Logo Component.
 * Uses `object-contain` on a clean light surface so the uploaded logo blends
 * naturally without cropping, stretching, or altering its original proportions.
 */
export function LogoMark({
  src,
  alt = 'Mama Bhanje Dairy Official Logo',
  size = 'md', // 'sm' | 'md' | 'lg'
  className = ''
}) {
  const sizeClasses = {
    sm: 'h-10 w-[60px] rounded-xl p-0.5',
    md: 'h-10 sm:h-11 lg:h-12 w-[60px] sm:w-[66px] lg:w-[72px] rounded-xl p-1',
    lg: 'h-16 sm:h-[72px] w-[96px] sm:w-[108px] rounded-2xl p-1.5'
  };

  if (src) {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white border border-earth/25 shadow-sm ${
          sizeClasses[size] || sizeClasses.md
        } ${className}`}
      >
        <img
          src={src}
          alt={alt}
          decoding="async"
          loading="eager"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-forest text-gold-light shadow-sm"
      aria-hidden="true"
    >
      <span className="text-xs font-bold">MB</span>
    </div>
  );
}
