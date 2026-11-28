import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { LogoMark } from './MediaPlaceholder';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const whatsappHref = buildWhatsAppUrl(t.contact.whatsappDefaultGreeting);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-offwhite/95 backdrop-blur-md shadow-soft border-b border-earth/15'
          : 'bg-offwhite/90 border-b border-cream-dark/60'
      }`}
    >
      <div className="site-container flex items-center justify-between gap-2 sm:gap-4 py-3">
        {/* Brand Identity (Official Logo + Title) */}
        <a
          href="#home"
          className="flex min-w-0 flex-1 xl:flex-none items-center gap-2 sm:gap-3 group"
          onClick={handleLinkClick}
        >
          <LogoMark
            src={businessConfig.media.logo.src}
            alt={businessConfig.media.logo.alt}
            size="md"
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="min-w-0 max-w-[130px] sm:max-w-[230px] xl:max-w-[240px] 2xl:max-w-xs">
            <span className="block truncate text-xs sm:text-sm md:text-base font-extrabold tracking-wide text-forest group-hover:text-earth transition-colors duration-200">
              {businessConfig.logoTitle[language]}
            </span>
            <span className="hidden sm:block truncate text-[11px] font-medium text-earth">
              {businessConfig.businessTagline[language]}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links with Animated Underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-3.5 2xl:gap-6"
        >
          {t.nav.links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="group relative whitespace-nowrap text-[13px] 2xl:text-sm font-medium text-forest/90 hover:text-earth transition-colors duration-200 py-1.5"
            >
              <span>{link.label}</span>
              <span
                className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Actions: Language Toggle + WhatsApp + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Marathi | English Toggle with Sliding Active Pill */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-full border border-earth/25 bg-cream/60 p-0.5 text-[11px] sm:text-xs md:text-sm font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('mr')}
              aria-pressed={language === 'mr'}
              className={`relative rounded-full px-2 sm:px-3 py-1 transition-colors duration-200 ${
                language === 'mr' ? 'text-offwhite' : 'text-forest/80 hover:text-forest'
              }`}
            >
              {language === 'mr' && (
                <motion.span
                  layoutId="nav-lang-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-forest shadow-sm"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">मराठी</span>
            </button>

            <span className="text-earth/40 px-0.5 select-none" aria-hidden="true">
              |
            </span>

            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`relative rounded-full px-2 sm:px-3 py-1 transition-colors duration-200 ${
                language === 'en' ? 'text-offwhite' : 'text-forest/80 hover:text-forest'
              }`}
            >
              {language === 'en' && (
                <motion.span
                  layoutId="nav-lang-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-forest shadow-sm"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">English</span>
            </button>
          </div>

          {/* WhatsApp Enquiry CTA (Tablet/Desktop) */}
          <motion.a
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden md:inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 xl:px-4 py-2 text-xs sm:text-sm font-semibold text-offwhite shadow-sm transition-colors duration-200 hover:bg-forest-dark hover:shadow-md"
          >
            <MessageCircle
              className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{t.nav.whatsappBtn}</span>
          </motion.a>

          {/* Mobile/Laptop Menu Button */}
          <motion.button
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel}
            className="xl:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-earth/25 bg-cream/50 text-forest hover:bg-cream transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReducedMotion ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={prefersReducedMotion ? false : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-t border-earth/15 bg-offwhite shadow-soft"
          >
            <nav
              aria-label="Mobile Navigation"
              className="site-container flex flex-col gap-1 py-4"
            >
              {/* Mobile Drawer Brand Header */}
              <div className="mb-3 flex items-center gap-3 rounded-2xl border border-earth/15 bg-cream/40 p-3">
                <LogoMark
                  src={businessConfig.media.logo.src}
                  alt={businessConfig.media.logo.alt}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-forest">
                    {businessConfig.logoTitle[language]}
                  </p>
                  <p className="truncate text-xs font-medium text-earth">
                    {businessConfig.businessTagline[language]}
                  </p>
                </div>
              </div>

              {t.nav.links.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: index * 0.03 }}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-forest hover:bg-cream/60 hover:text-earth transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 pt-3 border-t border-cream-dark/70">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-offwhite hover:bg-forest-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  {t.nav.whatsappBtn}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
