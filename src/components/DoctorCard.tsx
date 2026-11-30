import React from 'react';
import { ArrowUpRight, CalendarDays, Sparkles } from 'lucide-react';
import type { DoctorProfile, Language } from '../types/clinic.ts';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { DoctorPortrait } from './ClinicArtwork.tsx';

const accents = [
  'from-[#e6f8f5] via-white to-[#effaf7] border-[#7bd7cb]',
  'from-[#e7f4ff] via-white to-[#f2faff] border-[#9dcdf5]',
  'from-[#f0eefe] via-white to-[#f7f6ff] border-[#c5bafa]',
  'from-[#fff5e9] via-white to-[#fffbf3] border-[#f4d3a5]',
];

export const DoctorCard: React.FC<{
  doctor: DoctorProfile;
  lang: Language;
  index: number;
  onBook: () => void;
  onProfile: () => void;
  className?: string;
}> = ({ doctor, lang, index, onBook, onProfile, className = '' }) => {
  const copy = UI_COPY[lang];

  return (
    <article className={`group overflow-hidden rounded-3xl border bg-gradient-to-br ${accents[index % accents.length]} p-3 sm:p-4 shadow-[0_16px_45px_-32px_rgba(9,54,75,.45)] transition-transform duration-300 hover:-translate-y-1 ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 h-full">
        <DoctorPortrait
          name={tText(doctor.name, lang)}
          photoUrl={doctor.photoUrl}
          className="w-full sm:w-[42%] sm:max-w-[200px] aspect-square sm:aspect-[4/5]"
        />
        <div className="min-w-0 flex-1 flex flex-col justify-center py-1 sm:pr-2">
          <div className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#087c82] shadow-sm">
            <Sparkles className="h-3 w-3" /> {lang === 'bn' ? 'ডেন্টাল টিম' : 'DENTAL TEAM'}
          </div>
          <h3 className="font-display font-bold text-xl lg:text-[22px] leading-tight text-[#103B4A] mt-3">
            {tText(doctor.name, lang)}
          </h3>
          <p className="text-sm font-semibold text-[#087c82] mt-2">{doctor.qualifications}</p>
          <p className="text-sm leading-relaxed text-slate-600 mt-2 line-clamp-3">{tText(doctor.biography, lang)}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <button type="button" onClick={onBook} className="inline-flex items-center gap-1.5 rounded-xl bg-[#103B4A] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#098d90] transition-colors">
              <CalendarDays className="h-3.5 w-3.5" /> {copy.sections.requestWithDoctor}
            </button>
            <button type="button" onClick={onProfile} className="inline-flex items-center gap-1 rounded-xl border border-[#b6d7df] bg-white/85 px-3.5 py-2.5 text-xs font-bold text-[#103B4A] hover:bg-white transition-colors">
              {copy.sections.viewProfile} <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
