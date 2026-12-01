import { motion, useReducedMotion } from 'framer-motion';

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false
}) {
  const prefersReducedMotion = useReducedMotion();

  const alignmentClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto max-w-3xl';

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-col ${alignmentClasses} mb-10 sm:mb-12`}>
        {eyebrow && (
          <span
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-3 ${
              dark ? 'text-gold-light' : 'text-earth'
            }`}
          >
            <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-6 bg-gold inline-block" aria-hidden="true" />
          </span>
        )}
        <h2
          className={`font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight ${
            dark ? 'text-offwhite' : 'text-forest'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
              dark ? 'text-cream/90' : 'text-forest/80'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.05 }
        }
      }}
      className={`flex flex-col ${alignmentClasses} mb-8 sm:mb-12`}
    >
      {eyebrow && (
        <motion.span
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] }
            }
          }}
          className={`inline-flex max-w-full items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-3 ${
            dark ? 'text-gold-light' : 'text-earth'
          }`}
        >
          <span className="h-px w-4 sm:w-6 bg-gold inline-block shrink-0" aria-hidden="true" />
          <span className="break-words">{eyebrow}</span>
          <span className="h-px w-4 sm:w-6 bg-gold inline-block shrink-0" aria-hidden="true" />
        </motion.span>
      )}

      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          }
        }}
        className={`font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight ${
          dark ? 'text-offwhite' : 'text-forest'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            }
          }}
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-cream/90' : 'text-forest/80'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
