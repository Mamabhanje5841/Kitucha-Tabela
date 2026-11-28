import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  User
} from 'lucide-react';
import { businessConfig, buildWhatsAppUrl } from '../config/businessConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from '../components/SectionHeader';
import { RevealSection } from '../components/MotionPrimitives';

export function ContactSection({ selectedEnquiryType }) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    enquiryType: selectedEnquiryType || 'retail',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [generatedUrl, setGeneratedUrl] = useState('');

  useEffect(() => {
    if (selectedEnquiryType === 'retail' || selectedEnquiryType === 'wholesale') {
      setFormData((prev) => ({ ...prev, enquiryType: selectedEnquiryType }));
    }
  }, [selectedEnquiryType]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = t.contact.validation.nameRequired;
    }

    const digits = formData.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      nextErrors.mobile = t.contact.validation.mobileRequired;
    }

    if (!formData.message.trim()) {
      nextErrors.message = t.contact.validation.messageRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const enquiryLabel = t.contact.fields.options[formData.enquiryType];
    const formattedMessage =
      language === 'mr'
        ? [
            `नमस्कार! *${businessConfig.businessName.mr}* साठी नवीन चौकशी:`,
            `• नाव: ${formData.name.trim()}`,
            `• मोबाईल नंबर: ${formData.mobile.trim()}`,
            `• चौकशीचा प्रकार: ${enquiryLabel}`,
            `• संदेश: ${formData.message.trim()}`
          ].join('\n')
        : [
            `Hello! New enquiry for *${businessConfig.businessName.en}*:`,
            `• Name: ${formData.name.trim()}`,
            `• Mobile Number: ${formData.mobile.trim()}`,
            `• Enquiry Type: ${enquiryLabel}`,
            `• Message: ${formData.message.trim()}`
          ].join('\n');

    const url = buildWhatsAppUrl(formattedMessage);
    setGeneratedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppUrl = buildWhatsAppUrl(t.contact.whatsappDefaultGreeting);

  return (
    <section
      id="contact"
      className="w-full bg-cream/45 py-14 sm:py-18 lg:py-22 xl:py-24 border-t border-earth/15"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.heading}
          subtitle={t.contact.supportingText}
        />

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left: Direct Business Contact Details */}
          <RevealSection className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-earth/20 bg-forest p-6 sm:p-8 lg:p-9 text-offwhite shadow-card">
              <div>
                <h3 className="font-heading text-2xl xl:text-3xl font-bold text-offwhite">
                  {t.contact.directInfoTitle}
                </h3>
                <p className="mt-1.5 text-sm text-cream/80">
                  {businessConfig.businessName[language]}
                </p>

                <div className="my-6 h-px bg-gold/25" aria-hidden="true" />

                <dl className="space-y-4 text-sm sm:text-base">
                  <div className="flex items-start gap-3.5">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                        {t.contact.ownerLabel}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-cream/95">
                        {businessConfig.ownerName[language]}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                        {t.contact.phoneLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={businessConfig.contact.telHref}
                          className="text-cream/95 hover:text-gold-light transition-colors"
                        >
                          {businessConfig.contact.displayPhone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-light"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                        {t.contact.whatsappLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cream/95 hover:text-gold-light transition-colors"
                        >
                          {businessConfig.contact.displayWhatsapp}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                        {t.contact.emailLabel}
                      </dt>
                      <dd className="mt-0.5 break-all">
                        <a
                          href={`mailto:${businessConfig.contact.email}`}
                          className="text-cream/95 hover:text-gold-light transition-colors"
                        >
                          {businessConfig.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                        {t.contact.locationLabel}
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-cream/95">
                        {businessConfig.address[language]}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                        {t.contact.timingsLabel}
                      </dt>
                      <dd className="mt-0.5 text-cream/95">
                        {businessConfig.contact.timings[language]}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-6 border-t border-gold/25 space-y-3">
                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm sm:text-base font-bold text-forest-dark shadow-gold transition-colors duration-200 hover:bg-gold-light"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{t.contact.whatsappDirectCta}</span>
                </motion.a>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    href={businessConfig.contact.telHref}
                    className="group flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-forest-dark/60 px-4 py-3 text-sm font-semibold text-offwhite transition-colors duration-200 hover:border-gold hover:bg-forest-dark"
                  >
                    <Phone
                      className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{t.contact.callNowCta}</span>
                  </motion.a>

                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    href={`mailto:${businessConfig.contact.email}`}
                    className="group flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-forest-dark/60 px-4 py-3 text-sm font-semibold text-offwhite transition-colors duration-200 hover:border-gold hover:bg-forest-dark"
                  >
                    <Mail
                      className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{t.contact.sendEmailCta}</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right: Enquiry Form with WhatsApp Redirect */}
          <RevealSection delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-3xl border border-earth/20 bg-offwhite p-6 sm:p-8 lg:p-10 shadow-card">
              <h3 className="font-heading text-2xl xl:text-3xl font-bold text-forest">
                {t.contact.formTitle}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-forest/75">
                {t.contact.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    {t.contact.fields.name} <span className="text-earth">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder={t.contact.fields.namePlaceholder}
                    className="w-full rounded-xl border border-earth/30 bg-offwhite px-4 py-3 text-base text-forest placeholder:text-forest/45 transition-all duration-200 focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-mobile"
                      className="block text-sm font-semibold text-forest mb-1.5"
                    >
                      {t.contact.fields.mobile} <span className="text-earth">*</span>
                    </label>
                    <input
                      id="enquiry-mobile"
                      type="tel"
                      inputMode="tel"
                      value={formData.mobile}
                      onChange={(e) => {
                        setFormData({ ...formData, mobile: e.target.value });
                        if (errors.mobile) setErrors({ ...errors, mobile: '' });
                      }}
                      placeholder={t.contact.fields.mobilePlaceholder}
                      className="w-full rounded-xl border border-earth/30 bg-offwhite px-4 py-3 text-base text-forest placeholder:text-forest/45 transition-all duration-200 focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold/50"
                    />
                    {errors.mobile && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-sm font-semibold text-forest mb-1.5"
                    >
                      {t.contact.fields.enquiryType}
                    </label>
                    <select
                      id="enquiry-type"
                      value={formData.enquiryType}
                      onChange={(e) =>
                        setFormData({ ...formData, enquiryType: e.target.value })
                      }
                      className="w-full rounded-xl border border-earth/30 bg-offwhite px-4 py-3 text-base text-forest transition-all duration-200 focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold/50"
                    >
                      <option value="retail">{t.contact.fields.options.retail}</option>
                      <option value="wholesale">{t.contact.fields.options.wholesale}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    {t.contact.fields.message} <span className="text-earth">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder={t.contact.fields.messagePlaceholder}
                    className="w-full rounded-xl border border-earth/30 bg-offwhite px-4 py-3 text-base text-forest placeholder:text-forest/45 transition-all duration-200 focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <motion.button
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-base font-semibold text-offwhite shadow-soft transition-colors duration-200 hover:bg-forest-dark hover:shadow-card"
                >
                  <Send
                    className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>{t.contact.submitBtn}</span>
                </motion.button>

                {generatedUrl && (
                  <div
                    role="status"
                    className="rounded-2xl border border-forest/20 bg-cream/60 p-4 text-sm text-forest"
                  >
                    <p>{t.contact.successNotice}</p>
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-earth-dark underline hover:text-forest"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.contact.openWhatsAppFallback}
                    </a>
                  </div>
                )}
              </form>
            </div>
          </RevealSection>
        </div>

        {/* Google Maps Location Section */}
        <RevealSection delay={0.14} className="mt-8 sm:mt-10">
          <div className="overflow-hidden rounded-3xl border border-earth/20 bg-offwhite p-5 sm:p-7 lg:p-8 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-earth">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.contact.mapBadge}
                </span>
                <h3 className="mt-1 font-heading text-xl sm:text-2xl font-bold text-forest">
                  {t.contact.mapSectionTitle}
                </h3>
              </div>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href={businessConfig.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-offwhite shadow-sm transition-colors duration-200 hover:bg-forest-dark"
              >
                <Navigation
                  className="h-4 w-4 text-gold-light shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{t.contact.mapOpenBtn}</span>
                <ExternalLink className="h-3.5 w-3.5 text-gold-light/90 shrink-0" aria-hidden="true" />
              </motion.a>
            </div>

            <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[260px] w-full overflow-hidden rounded-2xl border border-earth/20 bg-cream/30">
              <iframe
                src={businessConfig.googleMaps.embedUrl}
                title={`${businessConfig.logoTitle[language]} — ${t.contact.mapSectionTitle}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-earth/15 bg-cream/35 p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest text-gold-light">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-forest">
                    {businessConfig.logoTitle[language]} — {businessConfig.ownerName[language]}
                  </p>
                  <p className="mt-0.5 text-sm text-forest/85 leading-relaxed">
                    {businessConfig.address[language]}
                  </p>
                  <p className="mt-1 text-xs font-medium text-earth">
                    {t.contact.mapCoordinatesLabel}: {businessConfig.googleMaps.latitude.toFixed(6)},{' '}
                    {businessConfig.googleMaps.longitude.toFixed(6)}
                  </p>
                </div>
              </div>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href={businessConfig.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-earth/30 bg-offwhite px-5 py-2.5 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-cream hover:border-earth-dark"
              >
                <Navigation
                  className="h-4 w-4 text-earth shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{t.contact.mapOpenBtn}</span>
              </motion.a>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
