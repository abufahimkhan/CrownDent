import React from 'react';
import { Navigation } from 'lucide-react';
import type { Language } from '../types/clinic.ts';

interface ClinicMapProps {
  placeId: string;
  clinicName: string;
  address: string;
  landmarkNote: string;
  shareUrl: string;
  lang: Language;
  quotaExceeded: boolean;
}

export const ClinicMap: React.FC<ClinicMapProps> = ({
  placeId, clinicName, address, landmarkNote, shareUrl, lang,
}) => {
  const query = `${clinicName}, ${address}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  const directionsUrl = placeId
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicName)}&query_place_id=${encodeURIComponent(placeId)}`
    : shareUrl;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="relative h-[340px] w-full bg-[#E8F6F4] md:h-[420px]">
        <iframe
          title={`${clinicName} Google Maps location`}
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-slate-600">{address}. {landmarkNote}</p>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#103B4A] hover:text-[#159C98]">
          <Navigation className="h-3.5 w-3.5" />
          {lang === 'bn' ? 'গুগল ম্যাপে দেখুন' : 'Open in Google Maps'}
        </a>
      </div>
    </div>
  );
};
