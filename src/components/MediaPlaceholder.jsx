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
  duration,
  title,
  description,
  playLabel,
  icon: CustomIcon,
  onPlay
}) {
  const VideoIcon = CustomIcon || Film;
  const hasMedia = Boolean(poster || src);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-earth/20 bg-offwhite shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:border-gold/70">
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-forest via-forest-dark to-earth-dark/70 text-offwhite">
        {poster ? (
          <img
            src={poster}
            alt={title}
            loading="lazy"
            decoding="async"
            className="relative z-10 h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : src ? (
          <video
            src={src}
            preload="none"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            aria-label={title}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center transition-transform duration-500 group-hover:scale-[1.03]">
            <div
              className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-gold/30"
              aria-hidden="true"
            />
            <VideoIcon className="mb-2 h-6 w-6 text-gold/85" aria-hidden="true" />
          </div>
        )}

        {hasMedia && duration && (
          <span className="absolute bottom-2.5 right-2.5 z-20 rounded-full border border-gold/40 bg-forest-dark/85 px-2.5 py-0.5 text-xs font-semibold text-offwhite">
            {duration}
          </span>
        )}

        <button
          type="button"
          onClick={onPlay}
          aria-label={`${playLabel}: ${title}`}
          className="absolute inset-0 z-20 flex items-center justify-center bg-forest-dark/25 transition-colors duration-300 group-hover:bg-forest-dark/40"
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

      <div className="flex flex-1 flex-col justify-start p-5">
        <h3 className="font-heading text-lg font-bold text-forest transition-colors duration-200 group-hover:text-earth">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-forest/75">{description}</p>
      </div>
    </div>
  );
}

/**
 * Centralized Official Brand Logo Component.
 * Uses `object-contain` with natural proportions and zero unnecessary framing
 * on light backgrounds, keeping artwork sharp and legible across all screens.
 */
export function LogoMark({
  src,
  alt = 'Mama Bhanje Dairy Official Logo',
  size = 'md', // 'sm' | 'md' | 'lg'
  darkBg = false,
  className = ''
}) {
  const sizeClasses = {
    sm: 'h-11 sm:h-12 w-auto',
    md: 'h-11 sm:h-14 lg:h-[60px] w-auto',
    lg: 'h-16 sm:h-20 w-auto'
  };

  if (src) {
    if (darkBg) {
      return (
        <div
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1.5 py-1 ${className}`}
        >
          <img
            src={src}
            alt={alt}
            width={893}
            height={659}
            decoding="async"
            loading="eager"
            fetchPriority="high"
            className={`${sizeClasses[size] || sizeClasses.md} object-contain`}
          />
        </div>
      );
    }

    return (
      <img
        src={src}
        alt={alt}
        width={893}
        height={659}
        decoding="async"
        loading="eager"
        fetchPriority="high"
        className={`block shrink-0 rounded-lg object-contain ${
          sizeClasses[size] || sizeClasses.md
        } ${className}`}
      />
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
