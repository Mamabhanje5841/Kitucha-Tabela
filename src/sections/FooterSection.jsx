import { Mail, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { LogoMark } from '../components/MediaPlaceholder';
import { RevealSection } from '../components/MotionPrimitives';

export function FooterSection() {
  const { language, t } = useLanguage();
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(t.contact.whatsappDefaultGreeting);

  return (
    <footer className="w-full bg-forest-dark text-offwhite border-t border-gold/30">
      <RevealSection className="site-container py-10 sm:py-12 lg:py-14">
        {/* Top Motto Banner */}
        <div className="mb-8 sm:mb-10 rounded-2xl border border-gold/25 bg-forest/70 px-5 py-4 sm:py-5 text-center transition-colors duration-300 hover:border-gold/45">
          <p className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-gold-light">
            {t.footer.motto}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:gap-9 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="group flex items-center gap-3.5">
              <LogoMark
                src={businessConfig.media.logo.src}
                alt={businessConfig.media.logo.alt}
                size="lg"
                darkBg
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="min-w-0">
                <p className="text-base sm:text-lg font-extrabold tracking-wide text-offwhite">
                  {businessConfig.logoTitle[language]}
                </p>
                <p className="text-xs sm:text-sm font-medium text-gold-light">
                  {t.footer.brandSubtitle}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/85 max-w-md">
              {t.footer.summary}
            </p>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-light">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {t.footer.quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-flex min-h-[32px] items-center text-cream/85 transition-all duration-200 hover:translate-x-1 hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Milk Supply */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-light">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              {t.footer.servicesList.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-light">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="group flex items-center gap-2.5">
                <User
                  className="h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="font-semibold text-offwhite">
                  {businessConfig.ownerName[language]}
                </span>
              </li>

              <li className="group flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>
                  <span className="text-cream/75">{t.footer.mobilePrefix}: </span>
                  <a
                    href={businessConfig.contact.telHref}
                    className="transition-colors duration-200 hover:text-gold-light"
                  >
                    {businessConfig.contact.displayPhone}
                  </a>
                </span>
              </li>

              <li className="group flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>
                  <span className="text-cream/75">WhatsApp: </span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-gold-light"
                  >
                    {businessConfig.contact.displayWhatsapp}
                  </a>
                </span>
              </li>

              <li className="group flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="break-all">
                  <span className="text-cream/75">{t.footer.emailPrefix}: </span>
                  <a
                    href={`mailto:${businessConfig.contact.email}`}
                    className="transition-colors duration-200 hover:text-gold-light"
                  >
                    {businessConfig.contact.email}
                  </a>
                </span>
              </li>

              <li className="group flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <a
                  href={businessConfig.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors duration-200 hover:text-gold-light"
                >
                  <span className="text-cream/75">{t.footer.addressPrefix}: </span>
                  {businessConfig.address[language]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Copyright Bar (Dynamic Year, No Duplicate Tagline) */}
        <div className="mt-8 sm:mt-10 border-t border-gold/20 pt-5 text-center text-xs text-cream/75">
          <p>
            © {year} {businessConfig.businessName[language]}. {t.footer.copyright}
          </p>
        </div>
      </RevealSection>
    </footer>
  );
}
