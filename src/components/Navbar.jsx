import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const headerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Track sticky elevation and active section while scrolling
  useEffect(() => {
    let frameId = null;

    const updateNavState = () => {
      frameId = null;
      const isScrolled = window.scrollY > 18;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const links = t.nav.links;
      if (!links?.length) return;

      // If near the very bottom of the page, highlight the final section
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        const lastId = links[links.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const headerHeight = headerRef.current?.offsetHeight || 76;
      const triggerOffset = headerHeight + 56;
      let current = links[0].id;

      for (const link of links) {
        const sectionEl = document.getElementById(link.id);
        if (!sectionEl) continue;
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = link.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [t.nav.links]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mobile drawer on Escape key or when crossing desktop breakpoint
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const mql = window.matchMedia('(min-width: 1280px)');
    const onBreakpoint = (e) => {
      if (e.matches) setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    mql.addEventListener('change', onBreakpoint);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mql.removeEventListener('change', onBreakpoint);
    };
  }, [mobileOpen]);

  const handleLinkClick = useCallback(
    (event, sectionId) => {
      event.preventDefault();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      setMobileOpen(false);
      setActiveId(sectionId);

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
        window.history.replaceState(null, '', `#${sectionId}`);
      }
    },
    [prefersReducedMotion]
  );

  const whatsappHref = buildWhatsAppUrl(t.contact.whatsappDefaultGreeting);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-offwhite/98 backdrop-blur-md border-b border-earth/20 shadow-[0_6px_24px_-12px_rgba(37,75,50,0.16)]'
            : 'bg-offwhite/95 backdrop-blur-sm border-b border-earth/12'
        }`}
      >
        <div className="site-container flex h-[64px] sm:h-[72px] xl:h-[76px] items-center justify-between gap-2 sm:gap-3 xl:gap-4">
          {/* Left: Official Logo + Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5"
          >
            <img
              src={businessConfig.media.logo.src}
              alt={businessConfig.media.logo.alt}
              width={893}
              height={659}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              className="block h-11 sm:h-12 xl:h-[52px] w-auto shrink-0 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <div className="min-w-0">
              <span className="block whitespace-nowrap font-heading text-sm sm:text-base xl:text-[17px] font-extrabold tracking-wide text-forest transition-colors duration-200 group-hover:text-earth">
                {businessConfig.logoTitle[language]}
              </span>
              <span className="hidden min-[420px]:block whitespace-nowrap text-[10px] sm:text-[11px] font-medium text-earth/90 leading-tight">
                {businessConfig.businessTagline[language]}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Links with Tasteful Active Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex flex-1 min-w-0 items-center justify-center gap-0.5 2xl:gap-1.5 px-1"
          >
            {t.nav.links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative whitespace-nowrap rounded-lg px-2 xl:px-2.5 2xl:px-3 py-2 text-[13px] 2xl:text-sm transition-colors duration-200 ${
                    isActive
                      ? 'bg-cream/80 font-semibold text-forest'
                      : 'font-medium text-forest/80 hover:bg-cream/50 hover:text-forest'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive ? (
                    prefersReducedMotion ? (
                      <span
                        className="pointer-events-none absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-gold"
                        aria-hidden="true"
                      />
                    ) : (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="pointer-events-none absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-gold"
                        aria-hidden="true"
                      />
                    )
                  ) : (
                    <span
                      className="pointer-events-none absolute inset-x-2.5 bottom-1 h-[2px] origin-center scale-x-0 rounded-full bg-gold/75 transition-transform duration-200 ease-out group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Language Toggle + WhatsApp Button + Mobile Menu Button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Marathi | English Toggle */}
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-full border border-earth/25 bg-cream/60 p-0.5 text-[11px] sm:text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLanguage('mr')}
                aria-pressed={language === 'mr'}
                className={`relative rounded-full px-2 sm:px-2.5 py-1 transition-colors duration-200 ${
                  language === 'mr' ? 'text-offwhite' : 'text-forest/80 hover:text-forest'
                }`}
              >
                {language === 'mr' && (
                  <motion.span
                    layoutId="nav-lang-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-forest shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">मराठी</span>
              </button>

              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`relative rounded-full px-2 sm:px-2.5 py-1 transition-colors duration-200 ${
                  language === 'en' ? 'text-offwhite' : 'text-forest/80 hover:text-forest'
                }`}
              >
                {language === 'en' && (
                  <motion.span
                    layoutId="nav-lang-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-forest shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">English</span>
              </button>
            </div>

            {/* Subtle WhatsApp Enquiry Button (Tablet/Desktop) */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden md:inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 xl:px-4 py-2 text-xs sm:text-[13px] font-semibold text-offwhite transition-all duration-200 hover:-translate-y-px hover:bg-forest-dark hover:shadow-sm active:scale-[0.98]"
            >
              <MessageCircle
                className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{t.nav.whatsappBtn}</span>
            </a>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-earth/25 bg-cream/55 text-forest transition-colors hover:bg-cream active:scale-95"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Backdrop & Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="xl:hidden fixed inset-0 z-30 bg-forest-dark/30 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              id="mobile-nav-drawer"
              key="nav-drawer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="xl:hidden fixed inset-x-0 top-[64px] sm:top-[72px] z-40 border-t border-earth/15 bg-offwhite shadow-card"
            >
              <nav
                aria-label="Mobile Navigation"
                className="site-container max-h-[calc(100dvh-4.5rem)] overflow-y-auto py-4"
              >
                {/* Brand Tagline Strip inside Drawer */}
                <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-earth/15 bg-cream/45 px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={businessConfig.media.logo.src}
                      alt={businessConfig.media.logo.alt}
                      width={893}
                      height={659}
                      className="h-10 w-auto shrink-0 object-contain mix-blend-multiply"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm font-extrabold text-forest">
                        {businessConfig.logoTitle[language]}
                      </p>
                      <p className="truncate text-xs font-medium text-earth">
                        {businessConfig.businessTagline[language]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* All 8 Navigation Links (1-col on mobile, 2-col on tablet) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {t.nav.links.map((link) => {
                    const isActive = activeId === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => handleLinkClick(e, link.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                          isActive
                            ? 'bg-cream/90 ring-1 ring-gold/45 font-semibold text-forest'
                            : 'font-medium text-forest/85 hover:bg-cream/55 hover:text-forest'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`h-4 w-1 rounded-full transition-colors ${
                              isActive ? 'bg-gold' : 'bg-transparent'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{link.label}</span>
                        </span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-gold shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    );
                  })}
                </div>

                {/* Accessible WhatsApp Enquiry CTA */}
                <div className="mt-4 pt-3.5 border-t border-earth/15">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-offwhite transition-colors hover:bg-forest-dark"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    <span>{t.nav.whatsappBtn}</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
