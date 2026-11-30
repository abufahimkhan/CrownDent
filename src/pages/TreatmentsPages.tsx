import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Info, Search } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { TreatmentPhoto } from '../components/TreatmentPhoto.tsx';

const TREATMENT_CARD_THEMES = [
  'bg-[#E8F6F4] border-[#159C98]/25 hover:bg-[#DFF3F0] hover:border-[#159C98]/55',
  'bg-[#EAF4FB] border-[#0284C7]/20 hover:bg-[#E0EFFA] hover:border-[#0284C7]/45',
  'bg-[#ECFDF5] border-[#0D9488]/20 hover:bg-[#E2FAEE] hover:border-[#0D9488]/50',
  'bg-[#EEF3F7] border-[#103B4A]/20 hover:bg-[#E5ECF2] hover:border-[#103B4A]/45',
];

export const TreatmentsPage: React.FC = () => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const { treatments } = data;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const map: Record<string, string> = {};
    for (const t of treatments) {
      map[t.category.en] = tText(t.category, lang);
    }
    return Object.entries(map);
  }, [treatments, lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return treatments.filter((t) => {
      const catMatch = selectedCategory === 'all' || t.category.en === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        t.name.en.toLowerCase().includes(q) ||
        t.name.bn.toLowerCase().includes(q) ||
        t.cardDescription.en.toLowerCase().includes(q) ||
        t.cardDescription.bn.toLowerCase().includes(q)
      );
    });
  }, [treatments, selectedCategory, query]);

  return (
    <div className={`max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="mb-10 rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{copy.sections.treatmentsKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5 text-balance max-w-3xl">
          {copy.sections.treatmentsTitle}
        </h1>
        <p className="text-base text-slate-600 mt-3 leading-relaxed max-w-3xl">
          {copy.sections.treatmentsSubtitle}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-white text-[#103B4A] shadow-xs'
                : 'text-slate-600 hover:text-[#103B4A]'
            }`}
          >
            {lang === 'bn' ? 'সকল সেবা' : 'All Services'}
          </button>
          {categories.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedCategory(key)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === key
                  ? 'bg-white text-[#103B4A] shadow-xs'
                  : 'text-slate-600 hover:text-[#103B4A]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'bn' ? 'চিকিৎসা খুঁজুন...' : 'Search treatments...'}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-[#172B38] focus:outline-none focus:ring-2 focus:ring-[#159C98]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {lang === 'bn'
            ? 'কোনো চিকিৎসা খুঁজে পাওয়া যায়নি।'
            : 'No treatments match your search criteria.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t, idx) => (
            <article
              key={t.slug}
              className={`rounded-xl border overflow-hidden flex flex-col justify-between cd-card-interactive ${
                TREATMENT_CARD_THEMES[idx % TREATMENT_CARD_THEMES.length]
              }`}
            >
              <TreatmentPhoto slug={t.slug} name={tText(t.name, lang)} className="h-48" />
              <div className="p-6">
                <h2 className="font-display font-semibold text-lg text-[#103B4A] mt-1.5">
                  {tText(t.name, lang)}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {tText(t.cardDescription, lang)}
                </p>
              </div>
              <div className="mx-6 mb-6 mt-auto pt-3 border-t border-[#103B4A]/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => navigate(`/treatments/${t.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B4A] hover:text-[#159C98] transition-colors"
                >
                  {copy.sections.learnMore}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment', { treatmentSlug: t.slug })}
                  className="text-xs font-semibold text-[#159C98] hover:underline"
                >
                  {copy.nav.book}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export const TreatmentDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const treatment = data.treatments.find((t) => t.slug === slug);

  if (!treatment) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-[#103B4A]">
          {lang === 'bn' ? 'চিকিৎসা পাতাটি পাওয়া যায়নি' : 'Treatment Not Found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('/treatments')}
          className="px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-medium"
        >
          {copy.sections.viewAllTreatments}
        </button>
      </div>
    );
  }

  const benefits =
    lang === 'bn' && treatment.benefits.bn.length
      ? treatment.benefits.bn
      : treatment.benefits.en;

  return (
    <div className={`max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <button
        type="button"
        onClick={() => navigate('/treatments')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#159C98] hover:text-[#103B4A] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {copy.sections.viewAllTreatments}
      </button>

      <div className="rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{tText(treatment.category, lang)}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5 text-balance">
          {tText(treatment.name, lang)}
        </h1>
        <p className="text-base md:text-lg text-slate-600 mt-4 leading-relaxed">
          {tText(treatment.fullDescription, lang)}
        </p>
      </div>
      <TreatmentPhoto slug={treatment.slug} name={tText(treatment.name, lang)} className="mt-6 h-56 rounded-2xl md:h-80" />

      {treatment.requiresEquipmentNote && (
        <div className="mt-6 rounded-xl bg-[#E8F6F4] border border-[#159C98]/30 p-4 flex items-start gap-3 text-sm text-[#103B4A]">
          <Info className="w-4 h-4 text-[#159C98] shrink-0 mt-0.5" />
          <span>{tText(treatment.requiresEquipmentNote, lang)}</span>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#159C98] bg-white p-6 cd-card-interactive">
          <h2 className="font-display font-semibold text-base text-[#103B4A]">
            {lang === 'bn' ? 'কখন চিকিৎসকের পরামর্শ নেবেন' : 'When to Seek Care'}
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {tText(treatment.whenToSeekCare, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#0284C7] bg-white p-6 cd-card-interactive">
          <h2 className="font-display font-semibold text-base text-[#103B4A]">
            {lang === 'bn' ? 'পরামর্শ ও চিকিৎসা প্রক্রিয়া' : 'Consultation Process'}
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {tText(treatment.consultationProcess, lang)}
          </p>
        </div>
      </div>

      {benefits.length > 0 && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display font-semibold text-base text-[#103B4A] mb-3">
            {lang === 'bn' ? 'মূল উপকারিতা ও বিবেচ্য বিষয়' : 'Key Clinical Considerations'}
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            {benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      )}

      {treatment.faqs.length > 0 && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display font-semibold text-base text-[#103B4A]">
            {lang === 'bn' ? 'সচরাচর জিজ্ঞাসা' : 'Treatment Questions'}
          </h2>
          {treatment.faqs.map((faq) => (
            <div key={faq.question.en} className="pt-3 first:pt-0 border-t first:border-t-0 border-slate-100">
              <h3 className="font-semibold text-sm text-[#103B4A]">{tText(faq.question, lang)}</h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">{tText(faq.answer, lang)}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-base text-[#103B4A]">
            {lang === 'bn' ? 'পরামর্শ ও আনুমানিক খরচ' : 'Consultation & Treatment Estimate'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {treatment.pricingPublished
              ? tText(treatment.pricingNote, lang)
              : lang === 'bn'
              ? 'চিকিৎসার খরচ পরীক্ষার ওপর নির্ভর করে। অনুগ্রহ করে ক্লিনিকে কল করুন।'
              : 'Fees depend on clinical examination. Contact the clinic for current consultation fees and an estimate.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/book-appointment', { treatmentSlug: treatment.slug })}
          className="px-5 py-3 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] transition-colors whitespace-nowrap shrink-0"
        >
          {lang === 'bn' ? 'পরামর্শের অনুরোধ করুন' : 'Book a Consultation'}
        </button>
      </div>

      <p className="mt-6 text-xs text-slate-500">
        {lang === 'bn'
          ? 'বিঃদ্রঃ সকল চিকিৎসা বর্ণনা রোগীর সরাসরি পরীক্ষার পর দন্ত চিকিৎসকের মূল্যায়নের ওপর নির্ভরশীল।'
          : 'Medical content is provided for patient education and is subject to in-person clinical evaluation by a qualified dentist.'}
      </p>
    </div>
  );
};
