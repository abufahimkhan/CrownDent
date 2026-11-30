import React from 'react';
import { MapPin, Sparkles } from 'lucide-react';

export const HeroDentalPhoto: React.FC<{ addressLabel: string; hoursLabel: string; mapsUrl: string }> = ({ addressLabel, hoursLabel, mapsUrl }) => (
  <div className="cd-hero-photo relative h-full min-h-[460px] sm:min-h-[500px] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-[0_30px_75px_-30px_rgba(10,63,79,.45)]">
    <img
      src="/assets/clinic/gallery/tareq-patient.webp"
      alt="Dr. Tareq Alam with a patient inside CrownDent Dental Care"
      fetchPriority="high"
      className="absolute inset-0 h-full w-full object-cover object-[center_36%]"
    />
    <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#092d3d]/95 via-[#092d3d]/55 to-transparent" />
    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3.5 py-2 text-xs font-bold text-[#0e5861] backdrop-blur-md shadow-sm">
      <Sparkles className="h-4 w-4 text-[#0baba2]" /> Real care, real smiles
    </div>
    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-white">
      <p className="inline-flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4 shrink-0 text-[#77e8d7]" /> CrownDent Dental Care</p>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs text-white/85 hover:underline">{addressLabel}</a>
      <p className="mt-2 text-xs text-[#9df1e5] line-clamp-1">{hoursLabel}</p>
    </div>
  </div>
);
