import React from 'react';
import { Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { CrownDentMark } from './ClinicArtwork.tsx';
import { getGoogleMapsDirectionsUrl } from '../utils/googleMaps.ts';

export const Footer: React.FC = () => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const { settings, treatments } = data;
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.googlePlaceId,
    `${tText(settings.brandName, lang)}, ${tText(settings.address, lang)}`,
  );

  const pageLinks = [
    { label: copy.nav.home, to: '/' },
    { label: copy.nav.about, to: '/about' },
    { label: copy.nav.treatments, to: '/treatments' },
    { label: copy.nav.doctors, to: '/doctors' },
    { label: copy.nav.book, to: '/book-appointment' },
    { label: copy.nav.gallery, to: '/gallery' },
    { label: copy.nav.reviews, to: '/reviews' },
    { label: copy.nav.blog, to: '/blog' },
    { label: copy.nav.faq, to: '/faq' },
    { label: copy.nav.contact, to: '/contact' },
    { label: copy.nav.privacy, to: '/privacy-policy' },
  ];

  const featuredTreatments = treatments.slice(0, 6);

  return (
    <footer className="bg-[#103B4A] text-[#E8F6F4] pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand summary */}
          <div className="space-y-4">
            <a href="/" onClick={(event) => { event.preventDefault(); navigate('/'); }} className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg" aria-label="CrownDent Dental Care home">
              {settings.clinicLogoUrl ? <span className="bg-white rounded-xl p-2 inline-flex"><img src={settings.clinicLogoUrl} alt="CrownDent Dental Care" className="w-[250px] h-auto max-w-full object-contain" /></span> : <><CrownDentMark className="w-7 h-7" /><span>{tText(settings.brandName, lang)}</span></>}
            </a>
            <p className="text-sm text-[#E8F6F4]/80 leading-relaxed">
              {tText(settings.tagline, lang)}. {copy.topBar.locationShort}.
            </p>
            <p className="text-xs text-[#9ADAD5]">
              {tText(settings.workingDays, lang)} · {tText(settings.closedDay, lang)}
            </p>
            <div className="pt-2">
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/admin');
                }}
                className="text-xs font-medium text-[#9ADAD5] hover:text-white underline underline-offset-4"
              >
                {copy.nav.admin}
              </a>
            </div>
          </div>

          {/* Clinic pages */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{copy.footer.pagesTitle}</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#E8F6F4]/80">
              {pageLinks.map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.to);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core treatments */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{copy.footer.treatmentsTitle}</h3>
            <ul className="space-y-2 text-sm text-[#E8F6F4]/80">
              {featuredTreatments.map((t) => (
                <li key={t.slug}>
                  <a
                    href={`/treatments/${t.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/treatments/${t.slug}`);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {tText(t.name, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-3 text-sm text-[#E8F6F4]/85">
            <h3 className="text-sm font-semibold text-white mb-4">{copy.footer.contactTitle}</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#159C98] shrink-0 mt-0.5" />
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="leading-relaxed hover:text-white hover:underline">{tText(settings.address, lang)}</a>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#159C98] shrink-0 mt-0.5" />
              <div className="space-y-1 tabular-nums">
                {settings.phones.map((ph) => (
                  <a key={ph} href={`tel:${ph}`} className="block hover:text-white transition-colors">
                    {ph}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#159C98] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <a
                  href={`mailto:${settings.appointmentEmail}`}
                  className="block hover:text-white transition-colors break-all"
                >
                  {settings.appointmentEmail}
                </a>
                {settings.secondaryEmailVerified && settings.secondaryEmail && (
                  <a
                    href={`mailto:${settings.secondaryEmail}`}
                    className="block hover:text-white transition-colors break-all"
                  >
                    {settings.secondaryEmail}
                  </a>
                )}
              </div>
            </div>
            {settings.facebookUrl && (
              <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 px-3 py-2 text-white hover:bg-white/10 transition-colors">
                <Facebook className="h-4 w-4 text-[#70e5d8]" />
                {lang === 'bn' ? 'ফেসবুকে ক্রাউনডেন্ট' : 'Follow CrownDent on Facebook'}
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E8F6F4]/70">
          <p>© {new Date().getFullYear()} {copy.footer.rights}</p>
          <p className="tabular-nums">
            {settings.hoursConfirmed
              ? tText(settings.confirmedHours, lang)
              : tText(settings.unconfirmedHoursMessage, lang)}
          </p>
        </div>
      </div>
    </footer>
  );
};
