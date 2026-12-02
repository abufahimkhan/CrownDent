import React from 'react';
import { Calendar, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { getGoogleMapsDirectionsUrl } from '../utils/googleMaps.ts';

export const MobileStickyBar: React.FC = () => {
  const { lang, route, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const { settings } = data;

  // Hide mobile patient action bar inside staff admin console
  if (route === '/admin') return null;

  const showWhatsapp = settings.whatsappVerified && Boolean(settings.whatsappNumber.trim());
  const waDigits = settings.whatsappNumber.replace(/[^\d]/g, '');
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.googlePlaceId,
    `${tText(settings.brandName, lang)}, ${tText(settings.address, lang)}`,
  );

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm border-t border-slate-200 px-2 py-1.5"
      role="navigation"
      aria-label="Quick clinic contact actions"
    >
      <div className={`grid gap-1.5 ${showWhatsapp ? 'grid-cols-4' : 'grid-cols-3'}`}>
        <a
          href={`tel:${settings.primaryAppointmentPhone}`}
          className="flex flex-col items-center justify-center min-h-[44px] rounded-lg text-[#103B4A] hover:bg-[#E8F6F4] transition-colors text-[11px] font-semibold"
        >
          <Phone className="w-4 h-4 mb-0.5 text-[#159C98]" />
          <span className="truncate max-w-full">{copy.mobileBar.call}</span>
        </a>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[44px] rounded-lg text-[#103B4A] hover:bg-[#E8F6F4] transition-colors text-[11px] font-semibold"
        >
          <Navigation className="w-4 h-4 mb-0.5 text-[#159C98]" />
          <span className="truncate max-w-full">{copy.mobileBar.directions}</span>
        </a>

        {showWhatsapp && (
          <a
          href={`https://wa.me/${waDigits}?text=${encodeURIComponent('Hello CrownDent Dental Care, I would like to know more about your dental services and book an appointment.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center min-h-[44px] rounded-lg text-[#103B4A] hover:bg-[#E8F6F4] transition-colors text-[11px] font-semibold"
          >
            <MessageCircle className="w-4 h-4 mb-0.5 text-[#159C98]" />
            <span className="truncate max-w-full">{copy.mobileBar.whatsapp}</span>
          </a>
        )}

        <button
          type="button"
          onClick={() => navigate('/book-appointment')}
          className="flex flex-col items-center justify-center min-h-[44px] rounded-lg bg-[#103B4A] text-white hover:bg-[#159C98] transition-colors text-[11px] font-semibold"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="truncate max-w-full">{copy.mobileBar.book}</span>
        </button>
      </div>
    </div>
  );
};
