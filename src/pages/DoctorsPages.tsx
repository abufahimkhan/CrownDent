import React from 'react';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { DoctorPortrait } from '../components/ClinicArtwork.tsx';

const DOCTOR_STRIPES = [
  'border-t-4 border-t-[#159C98]',
  'border-t-4 border-t-[#0284C7]',
  'border-t-4 border-t-[#0D9488]',
  'border-t-4 border-t-[#103B4A]',
];

export const DoctorsPage: React.FC = () => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const { doctors } = data;

  return (
    <div className={`max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="mb-10 rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{copy.sections.doctorsKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5 text-balance max-w-3xl">
          {copy.sections.doctorsTitle}
        </h1>
        <p className="text-base text-slate-600 mt-3 leading-relaxed max-w-3xl">
          {copy.sections.doctorsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {doctors.map((doc, idx) => (
          <article
            key={doc.slug}
            className={`rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-[#F8FAFC] p-6 flex flex-col justify-between gap-5 cd-card-interactive ${
              DOCTOR_STRIPES[idx % DOCTOR_STRIPES.length]
            }`}
          >
            <div className="space-y-4">
              <DoctorPortrait
                name={tText(doc.name, lang)}
                photoUrl={doc.photoUrl}
                className="w-full aspect-[4/5]"
              />
              <div className="min-w-0">
                <h2 className="font-display font-semibold text-xl text-[#103B4A]">
                  {tText(doc.name, lang)}
                </h2>
                <p className="text-sm font-semibold text-[#159C98] mt-1">{doc.qualifications}</p>
                <p className="text-xs text-slate-500 mt-1">{tText(doc.designation, lang)}</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{tText(doc.biography, lang)}</p>

            <div className="text-xs text-slate-600 space-y-1.5 pt-3 border-t border-slate-100">
              <div>
                <span className="font-semibold text-[#103B4A]">
                  {lang === 'bn' ? 'বিএমডিসি নিবন্ধন:' : 'BMDC Registration:'}{' '}
                </span>
                <span>{doc.bmdcNumber}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#159C98] shrink-0" />
                <span>{tText(doc.scheduleSummary, lang)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/book-appointment', { doctorSlug: doc.slug })}
                className="cd-shimmer-bar inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#103B4A] text-white text-xs font-semibold hover:bg-[#159C98] transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                {copy.sections.requestWithDoctor}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/doctors/${doc.slug}`)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-[#103B4A] hover:bg-slate-50 transition-colors"
              >
                {copy.sections.viewProfile}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const DoctorDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const doc = data.doctors.find((d) => d.slug === slug);

  if (!doc) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-[#103B4A]">
          {lang === 'bn' ? 'চিকিৎসকের প্রোফাইল পাওয়া যায়নি' : 'Doctor Profile Not Found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('/doctors')}
          className="px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-medium"
        >
          {copy.sections.viewAllDoctors}
        </button>
      </div>
    );
  }

  const interests =
    lang === 'bn' && doc.clinicalInterests.bn.length
      ? doc.clinicalInterests.bn
      : doc.clinicalInterests.en;

  return (
    <div className={`max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <button
        type="button"
        onClick={() => navigate('/doctors')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#159C98] hover:text-[#103B4A] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {copy.sections.viewAllDoctors}
      </button>

      <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#159C98] bg-gradient-to-br from-[#F0FDFA]/50 via-white to-white p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <DoctorPortrait
            name={tText(doc.name, lang)}
            photoUrl={doc.photoUrl}
            className="w-40 sm:w-48 aspect-[4/5]"
          />
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A]">
              {tText(doc.name, lang)}
            </h1>
            <p className="text-base font-semibold text-[#159C98] mt-1">{doc.qualifications}</p>
            <p className="text-sm text-slate-500 mt-1">{tText(doc.designation, lang)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
          <div>
            <span className="block text-xs font-semibold text-slate-500">
              {lang === 'bn' ? 'বিএমডিসি নিবন্ধন নম্বর' : 'BMDC Registration Number'}
            </span>
            <span className="font-medium text-[#103B4A] mt-1 block">{doc.bmdcNumber}</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-500">
              {lang === 'bn' ? 'কনসালটেশন সময়সূচি' : 'Consultation Schedule'}
            </span>
            <span className="font-medium text-[#103B4A] mt-1 block">
              {tText(doc.scheduleSummary, lang)}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h2 className="font-display font-semibold text-base text-[#103B4A]">
            {lang === 'bn' ? 'সংক্ষিপ্ত পরিচিতি' : 'Biography'}
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2 leading-relaxed">
            {tText(doc.biography, lang)}
          </p>
        </div>

        {interests.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h2 className="font-display font-semibold text-base text-[#103B4A] mb-2">
              {lang === 'bn' ? 'ক্লিনিক্যাল আগ্রহের ক্ষেত্র' : 'Verified Clinical Interests'}
            </h2>
            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/book-appointment', { doctorSlug: doc.slug })}
            className="px-6 py-3 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] transition-colors"
          >
            {copy.sections.requestWithDoctor}
          </button>
          <a
            href={`tel:${data.settings.primaryAppointmentPhone}`}
            className="px-5 py-3 rounded-lg border border-slate-300 text-sm font-semibold text-[#103B4A] hover:bg-slate-50 transition-colors tabular-nums"
          >
            01817-545869
          </a>
        </div>
      </div>
    </div>
  );
};
