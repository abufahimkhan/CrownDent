import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { useScrollReveal } from '../hooks/useScrollReveal.ts';
import { HeroDentalPhoto } from '../components/HeroDentalPhoto.tsx';
import { DoctorCard } from '../components/DoctorCard.tsx';
import { AnimatedClinicGallery } from '../components/AnimatedClinicGallery.tsx';
import { ClinicMap } from '../components/ClinicMap.tsx';
import { DENTAL_STOCK_PHOTOS, TreatmentPhoto } from '../components/TreatmentPhoto.tsx';
import { getGoogleMapsDirectionsUrl } from '../utils/googleMaps.ts';

const SOFT_CARD_THEMES = [
  'bg-[#E8F6F4] border-[#159C98]/25 hover:bg-[#DFF3F0] hover:border-[#159C98]/55',
  'bg-[#EAF4FB] border-[#0284C7]/20 hover:bg-[#E0EFFA] hover:border-[#0284C7]/45',
  'bg-[#ECFDF5] border-[#0D9488]/20 hover:bg-[#E2FAEE] hover:border-[#0D9488]/50',
  'bg-[#FFF3E8] border-[#E7AA69]/25 hover:bg-[#FFEAD5] hover:border-[#E7AA69]/55',
];

export const HomePage: React.FC<{ quotaExceeded: boolean }> = ({ quotaExceeded }) => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];
  const { settings, treatments, doctors, gallery, testimonials, faqs, blogPosts } = data;
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.googlePlaceId,
    `${tText(settings.brandName, lang)}, ${tText(settings.address, lang)}`,
  );
  const clinicPhotos = gallery.filter((item) => item.category.en === 'Our Clinic');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);

  const highlightsReveal = useScrollReveal();
  const treatmentsReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const doctorsReveal = useScrollReveal();
  const facilitiesReveal = useScrollReveal();
  const reviewsReveal = useScrollReveal();
  const faqReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  const hoursText = settings.hoursConfirmed
    ? tText(settings.confirmedHours, lang)
    : tText(settings.unconfirmedHoursMessage, lang);

  const featuredTreatments = treatments.slice(0, 8);

  return (
    <div className={lang === 'bn' ? 'lang-bn' : ''}>
      {/* 3. Hero Section (Colorful radial wash + CSS entrance animation) */}
      <section className="cd-colorful-hero-bg relative border-b border-[#cbe9e8] overflow-hidden isolate">
        <div className="absolute inset-0 bg-[url('/assets/clinic/gallery/modern-treatment-room.webp')] bg-cover bg-center opacity-[0.12]" aria-hidden="true" />
        <div className="cd-hero-orb cd-hero-orb-one" aria-hidden="true" />
        <div className="cd-hero-orb cd-hero-orb-two" aria-hidden="true" />
        <svg className="cd-hero-tooth cd-hero-tooth-one" viewBox="0 0 64 70" fill="none" aria-hidden="true"><path d="M14 7C5 11 6 26 12 37c4 8 4 21 9 24 5 5 6-11 11-16 5 5 6 19 11 16 5-3 5-16 9-24 6-11 7-26-2-30-9-5-13 2-18 2S23 2 14 7Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>
        <svg className="cd-hero-tooth cd-hero-tooth-two" viewBox="0 0 64 70" fill="none" aria-hidden="true"><path d="M14 7C5 11 6 26 12 37c4 8 4 21 9 24 5 5 6-11 11-16 5 5 6 19 11 16 5-3 5-16 9-24 6-11 7-26-2-30-9-5-13 2-18 2S23 2 14 7Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 cd-animate-hero">
              <p className="text-xs sm:text-sm font-semibold text-[#159C98] tracking-normal">
                {copy.hero.kicker}
              </p>
              <h1 className="font-display font-bold text-[#103B4A] text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.12] tracking-tight text-balance">
                {tText(settings.heroHeadline, lang)}
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {tText(settings.heroDescription, lang)}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment')}
                  className="cd-shimmer-bar inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap"
                >
                  {copy.hero.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/treatments')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-lg border border-slate-300 bg-white text-[#103B4A] text-sm font-semibold hover:bg-[#E8F6F4] hover:border-[#159C98]/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  {copy.hero.secondaryCta}
                </button>
              </div>
              <div className="pt-2 text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>{tText(settings.workingDays, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{tText(settings.closedDay, lang)}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:${settings.primaryAppointmentPhone}`}
                  className="text-[#103B4A] font-semibold hover:text-[#159C98] hover:underline tabular-nums"
                >
                  01817-545869
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 cd-animate-hero-delay">
              <HeroDentalPhoto
                addressLabel={tText(settings.address, lang)}
                hoursLabel={hoursText}
                mapsUrl={directionsUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trust & Facility Highlights */}
      <section
        ref={highlightsReveal.ref}
        className="bg-white border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.highlights.items.map((item, idx) => (
              <div
                key={item.title}
                className={`rounded-xl border overflow-hidden flex flex-col justify-between cd-card-interactive cd-reveal cd-stagger-${
                  idx + 1
                } ${highlightsReveal.visible ? 'is-visible' : ''} ${
                  SOFT_CARD_THEMES[idx % SOFT_CARD_THEMES.length]
                }`}
              >
                <img
                  src={[
                    DENTAL_STOCK_PHOTOS.highlightOralCare,
                    DENTAL_STOCK_PHOTOS.highlightInstruments,
                    DENTAL_STOCK_PHOTOS.highlightXray,
                    DENTAL_STOCK_PHOTOS.highlightOrthodontics,
                  ][idx % 4]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-32 w-full object-cover"
                />
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#159C98] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h2 className="font-display font-semibold text-base text-[#103B4A] mt-1.5">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Comprehensive Dental Treatment Cards */}
      <section
        ref={treatmentsReveal.ref}
        className="bg-[#F8FAFC] py-16 md:py-20 border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 cd-reveal ${
              treatmentsReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#159C98]">{copy.sections.treatmentsKicker}</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1.5 text-balance">
                {copy.sections.treatmentsTitle}
              </h2>
              <p className="text-sm md:text-base text-slate-600 mt-2.5 leading-relaxed">
                {copy.sections.treatmentsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/treatments')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.sections.viewAllTreatments} ({treatments.length})
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTreatments.map((treatment, idx) => (
              <article
                key={treatment.slug}
                className={`rounded-xl border overflow-hidden flex flex-col justify-between cd-card-interactive cd-reveal cd-stagger-${
                  (idx % 4) + 1
                } ${treatmentsReveal.visible ? 'is-visible' : ''} ${
                  SOFT_CARD_THEMES[idx % SOFT_CARD_THEMES.length]
                }`}
              >
                <TreatmentPhoto slug={treatment.slug} name={tText(treatment.name, lang)} className="h-40" />
                <div className="p-5">
                  <h3 className="font-display font-semibold text-base text-[#103B4A] mt-1.5">
                    {tText(treatment.name, lang)}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {tText(treatment.cardDescription, lang)}
                  </p>
                </div>
                <div className="mx-5 mb-5 mt-auto pt-3 border-t border-[#103B4A]/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => navigate(`/treatments/${treatment.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B4A] hover:text-[#159C98] transition-colors"
                  >
                    {copy.sections.learnMore}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/book-appointment', { treatmentSlug: treatment.slug })
                    }
                    className="text-xs font-semibold text-[#159C98] hover:underline"
                  >
                    {copy.nav.book}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. About CrownDent & 7. Why Choose CrownDent */}
      <section
        ref={aboutReveal.ref}
        className="bg-gradient-to-br from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/70 py-16 md:py-20 border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div
              className={`lg:col-span-6 space-y-4 cd-reveal ${
                aboutReveal.visible ? 'is-visible' : ''
              }`}
            >
              <p className="text-xs font-semibold text-[#159C98]">{copy.sections.aboutKicker}</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] text-balance">
                {copy.sections.aboutTitle}
              </h2>
              <p className="text-base text-[#172B38] leading-relaxed">
                {tText(settings.aboutSummary, lang)}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm font-semibold text-[#103B4A] hover:border-[#159C98] hover:bg-[#103B4A] hover:text-white transition-colors"
                >
                  {copy.sections.aboutCta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs cd-reveal cd-stagger-2 ${
                aboutReveal.visible ? 'is-visible' : ''
              }`}
            >
              <p className="text-xs font-semibold text-[#159C98]">{copy.sections.whyKicker}</p>
              <h3 className="font-display font-semibold text-xl text-[#103B4A] mt-1 mb-6">
                {copy.sections.whyTitle}
              </h3>
              <ol className="divide-y divide-slate-200">
                {(lang === 'bn' && settings.whyChoosePoints.bn.length
                  ? settings.whyChoosePoints.bn
                  : settings.whyChoosePoints.en
                ).map((point, index) => (
                  <li
                    key={point}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4 transition-transform duration-200 hover:translate-x-1"
                  >
                    <span className="text-sm font-bold text-[#159C98] tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span className="text-sm md:text-base text-[#172B38] font-medium">
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Meet Our Dental Professionals */}
      <section
        ref={doctorsReveal.ref}
        className="bg-gradient-to-b from-[#f0fbff] via-white to-[#f2fbf8] py-16 md:py-20 border-b border-[#c9e9e4]"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 cd-reveal ${
              doctorsReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#159C98]">{copy.sections.doctorsKicker}</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1.5 text-balance">
                {copy.sections.doctorsTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                {copy.sections.doctorsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/doctors')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.sections.viewAllDoctors}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
            {doctors.map((doc, idx) => (
              <DoctorCard
                key={doc.slug}
                doctor={doc}
                lang={lang}
                index={idx}
                onBook={() => navigate('/book-appointment', { doctorSlug: doc.slug })}
                onProfile={() => navigate(`/doctors/${doc.slug}`)}
                className={`cd-reveal cd-stagger-${(idx % 4) + 1} ${doctorsReveal.visible ? 'is-visible' : ''}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Clinic Facilities & 10. Animated Clinic Gallery */}
      <section
        ref={facilitiesReveal.ref}
        className="bg-gradient-to-b from-[#f0fbf8] via-[#eaf7ff] to-[#fff8ef] py-16 md:py-20 border-b border-[#d1e8ef]"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-14">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start cd-reveal ${
              facilitiesReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#159C98]">
                {copy.sections.facilitiesKicker}
              </p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1.5 text-balance">
                {copy.sections.facilitiesTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {copy.sections.facilitiesNote}
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 cd-card-interactive">
                <div className="w-10 h-10 rounded-lg bg-[#E8F6F4] text-[#159C98] flex items-center justify-center mb-3">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-base text-[#103B4A]">
                  {lang === 'bn' ? 'আধুনিক যন্ত্রপাতি ও রোগ নির্ণয়' : 'Clinical Instruments & X-Ray'}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {lang === 'bn'
                    ? 'পূর্ববর্তী তথ্যে আধুনিক ডেন্টাল যন্ত্রপাতি ও অন-সাইট এক্স-রে সুবিধার উল্লেখ রয়েছে। প্রাপ্যতা জানতে কল করুন।'
                    : 'Legacy clinic information highlights dental instruments and on-site dental X-ray imaging, subject to current availability confirmation.'}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5 cd-card-interactive">
                <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-base text-[#103B4A]">
                  {lang === 'bn' ? 'নারী দন্ত চিকিৎসকের পরামর্শ' : 'Female Dentist Consultation'}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {lang === 'bn'
                    ? 'নারী রোগীদের স্বাচ্ছন্দ্যের জন্য নারী দন্ত চিকিৎসকের প্রাপ্যতা ফোনে নিশ্চিত করে সময় নির্ধারণ করা যায়।'
                    : 'Patients preferring a female dentist can call 01817-545869 to confirm current consultation schedules.'}
                </p>
              </div>
            </div>
          </div>

          {/* 10. Animated Clinic Gallery Spotlight + Grid */}
          {clinicPhotos.length > 0 && <div
            className={`cd-reveal cd-stagger-2 ${facilitiesReveal.visible ? 'is-visible' : ''}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#159C98]">{copy.sections.galleryKicker}</p>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1">
                  {copy.sections.galleryTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5">{copy.sections.galleryNote}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/gallery')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] whitespace-nowrap shrink-0"
              >
                {copy.sections.viewGallery}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

              <AnimatedClinicGallery items={clinicPhotos} lang={lang} showFilterAndMarquee={false} />
          </div>}
        </div>
      </section>

      {/* 11. Approved Patient Testimonials + Dental Health Articles Preview */}
      <section
        ref={reviewsReveal.ref}
        className="bg-white py-16 md:py-20 border-b border-slate-200"
      >
        <div
          className={`max-w-6xl mx-auto px-4 md:px-6 space-y-14 cd-reveal ${
            reviewsReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#159C98]">{copy.sections.reviewsKicker}</p>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1">
                  {copy.sections.reviewsTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/reviews')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] whitespace-nowrap shrink-0"
              >
                {copy.sections.viewReviews}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {testimonials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((rev) => (
                  <blockquote
                    key={rev.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between cd-card-interactive"
                  >
                    <p className="text-sm text-[#172B38] leading-relaxed">
                      "{tText(rev.quote, lang)}"
                    </p>
                    <footer className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600">
                      <span className="font-semibold text-[#103B4A]">{rev.patientName}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{tText(rev.treatmentLabel, lang)}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#159C98]/25 bg-gradient-to-r from-[#E8F6F4]/70 to-[#F8FAFC] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <h3 className="font-display font-semibold text-base text-[#103B4A]">
                    {copy.sections.reviewsEmptyTitle}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {copy.sections.reviewsEmptyDesc}
                  </p>
                </div>
                <a
                  href={settings.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#103B4A] hover:border-[#159C98] whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'গুগল বিজনেস প্রোফাইল দেখুন' : 'View Google Business Listing'}
                </a>
              </div>
            )}
          </div>

          {blogPosts.length > 0 && (
            <div>
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-semibold text-[#159C98]">{copy.sections.blogKicker}</p>
                  <h2 className="font-display font-bold text-2xl text-[#103B4A] mt-1">
                    {copy.sections.blogTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/blog')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] whitespace-nowrap"
                >
                  {copy.nav.blog}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogPosts.slice(0, 3).map((post, idx) => (
                  <article
                    key={post.id}
                    className={`rounded-xl border border-slate-200 p-5 flex flex-col justify-between bg-white cd-card-interactive cd-reveal cd-stagger-${
                      idx + 1
                    } ${reviewsReveal.visible ? 'is-visible' : ''}`}
                  >
                    <div>
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="text-[#159C98] font-medium">
                          {tText(post.category, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{post.readMinutes} min</span>
                      </div>
                      <h3 className="font-display font-semibold text-base text-[#103B4A] mt-2 leading-snug">
                        {tText(post.title, lang)}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {tText(post.summary, lang)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/blog/${post.slug}`)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B4A] hover:text-[#159C98] self-start"
                    >
                      {copy.sections.readArticle}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section
        ref={faqReveal.ref}
        className="bg-gradient-to-b from-[#F8FAFC] to-[#E8F6F4]/50 py-16 md:py-20 border-b border-slate-200"
      >
        <div
          className={`max-w-4xl mx-auto px-4 md:px-6 cd-reveal ${
            faqReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#159C98]">{copy.sections.faqKicker}</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1">
                {copy.sections.faqTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/faq')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] whitespace-nowrap"
            >
              {copy.sections.viewAllFaqs}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            {faqs.slice(0, 7).map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#E8F6F4]/40 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-semibold text-sm md:text-base text-[#103B4A]">
                      {tText(item.question, lang)}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#159C98] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed cd-slide-fade">
                      {tText(item.answer, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Appointment Booking Banner (Animated gradient wave) */}
      <section className="cd-colorful-band text-white py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-balance">
              {tText(settings.appointmentBannerText, lang)}
            </h2>
            <p className="text-sm text-[#E8F6F4]/90">
              {tText(settings.workingDays, lang)} · {hoursText}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="cd-shimmer-bar px-6 py-3 rounded-lg bg-white text-[#103B4A] text-sm font-semibold hover:bg-[#E8F6F4] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              {lang === 'bn' ? 'অ্যাপয়েন্টমেন্টের অনুরোধ করুন' : 'Request an Appointment'}
            </button>
            <a
              href={`tel:${settings.primaryAppointmentPhone}`}
              className="px-5 py-3 rounded-lg border border-white/35 text-white text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap tabular-nums"
            >
              01817-545869
            </a>
          </div>
        </div>
      </section>

      {/* 14. Contact Information & Google Maps Integration */}
      <section ref={contactReveal.ref} className="bg-white py-16 md:py-20">
        <div
          className={`max-w-6xl mx-auto px-4 md:px-6 cd-reveal ${
            contactReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#159C98]">{copy.sections.contactKicker}</p>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-[#103B4A] mt-1">
              {copy.sections.contactTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F8FAFC] to-[#E8F6F4]/45 p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? 'ঠিকানা' : 'Clinic Address'}
                  </h3>
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block text-sm font-medium text-[#103B4A] mt-1 leading-relaxed hover:underline">
                    {tText(settings.address, lang)}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? 'ফোন নম্বর' : 'Phone Numbers'}
                  </h3>
                  <div className="mt-1 space-y-1 text-sm font-medium text-[#103B4A] tabular-nums">
                    {settings.phones.map((ph) => (
                      <a key={ph} href={`tel:${ph}`} className="block hover:text-[#159C98]">
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? 'ভিজিটিং আওয়ার' : 'Visiting Hours'}
                  </h3>
                  <p className="text-sm font-medium text-[#103B4A] mt-1">{hoursText}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {tText(settings.workingDays, lang)} · {tText(settings.closedDay, lang)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? 'ইমেইল' : 'Appointment Email'}
                  </h3>
                  <a
                    href={`mailto:${settings.appointmentEmail}`}
                    className="text-sm font-medium text-[#103B4A] hover:text-[#159C98] mt-1 block break-all"
                  >
                    {settings.appointmentEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ClinicMap
                placeId={settings.googlePlaceId}
                clinicName={tText(settings.brandName, lang)}
                address={tText(settings.address, lang)}
                landmarkNote={tText(settings.landmarkNote, lang)}
                lang={lang}
                quotaExceeded={quotaExceeded}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
