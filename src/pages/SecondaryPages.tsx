import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Clock, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { AppointmentForm } from '../components/AppointmentForm.tsx';
import { ClinicMap } from '../components/ClinicMap.tsx';
import { AnimatedClinicGallery } from '../components/AnimatedClinicGallery.tsx';
import { DENTAL_STOCK_PHOTOS } from '../components/TreatmentPhoto.tsx';
import { getGoogleMapsDirectionsUrl } from '../utils/googleMaps.ts';

const CARD_STRIPES = [
  'border-t-4 border-t-[#159C98]',
  'border-t-4 border-t-[#0284C7]',
  'border-t-4 border-t-[#0D9488]',
  'border-t-4 border-t-[#103B4A]',
];

export const AboutPage: React.FC = () => {
  const { lang, navigate, data } = useClinic();
  const { settings } = data;
  const copy = UI_COPY[lang];
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.googlePlaceId,
    `${tText(settings.brandName, lang)}, ${tText(settings.address, lang)}`,
  );

  return (
    <div className={`max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-12 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8 space-y-4">
        <p className="text-xs font-semibold text-[#159C98]">{copy.sections.aboutKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] text-balance">
          {copy.sections.aboutTitle}
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed">
          {tText(settings.aboutSummary, lang)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <img
          src={DENTAL_STOCK_PHOTOS.aboutToothModel}
          alt={lang === 'bn' ? 'দাঁতের ক্লোজ-আপ মডেল' : 'Close-up dental tooth model'}
          loading="lazy"
          decoding="async"
          className="h-64 w-full rounded-2xl object-cover shadow-sm sm:col-span-2 sm:h-80 lg:col-span-1 lg:row-span-2 lg:h-full"
        />
        <img
          src={DENTAL_STOCK_PHOTOS.aboutModel}
          alt={lang === 'bn' ? 'দাঁতের ইমপ্লান্টের স্বচ্ছ মডেল' : 'Transparent dental implant model'}
          loading="lazy"
          decoding="async"
          className="h-64 w-full rounded-2xl object-cover shadow-sm sm:h-80 lg:h-64"
        />
        <img
          src={DENTAL_STOCK_PHOTOS.aboutSmile}
          alt={lang === 'bn' ? 'স্বাভাবিক দাঁতসহ হাসি' : 'Natural smile showing teeth'}
          loading="lazy"
          decoding="async"
          className="h-64 w-full rounded-2xl object-cover shadow-sm sm:h-80 lg:h-64"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#159C98] bg-white p-6 space-y-3 cd-card-interactive">
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? 'রোগী শিক্ষা ও স্পষ্ট পরিকল্পনা' : 'Patient Education & Clear Planning'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'প্রতিটি চিকিৎসার আগে আমরা দাঁত ও মাড়ির অবস্থা সহজ ভাষায় বুঝিয়ে বলি এবং বিকল্প চিকিৎসা পদ্ধতি নিয়ে আলোচনা করি যাতে আপনি আত্মবিশ্বাসের সাথে সিদ্ধান্ত নিতে পারেন।'
              : 'Before any procedure begins, our dentists take time to explain clinical findings, discuss suitable alternatives and outline realistic follow-up steps.'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#0284C7] bg-white p-6 space-y-3 cd-card-interactive">
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? 'পরিবার-বান্ধব ও প্রতিরোধমূলক সেবা' : 'Preventive & Family Oral Healthcare'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'নিয়মিত দাঁত পরীক্ষা, স্কেলিং, ফিলিং, রুট ক্যানেল ও প্রস্থেটিক চিকিৎসা সবই একই ঠিকানায়—৬৩/সি আসাদ এভিনিউ, মোহাম্মদপুরে—পাওয়া যায়।'
              : 'From preventive hygiene checkups to restorative fillings, endodontics and prosthetic options, families in Mohammadpur can coordinate care in one convenient location.'}
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#E8F6F4] border border-[#159C98]/25 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? 'আমাদের চিকিৎসক ও সেবাসমূহ দেখুন' : 'Explore Services & Clinicians'}
          </h2>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block text-sm text-[#172B38]/80 mt-1 hover:underline">
            {tText(settings.address, lang)}
          </a>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/treatments')}
            className="px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm font-semibold text-[#103B4A] hover:border-[#159C98]"
          >
            {copy.nav.treatments}
          </button>
          <button
            type="button"
            onClick={() => navigate('/book-appointment')}
            className="px-4 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98]"
          >
            {copy.nav.book}
          </button>
        </div>
      </div>
    </div>
  );
};

export const BookAppointmentPage: React.FC = () => {
  const { lang, data } = useClinic();
  const { settings } = data;
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.googlePlaceId,
    `${tText(settings.brandName, lang)}, ${tText(settings.address, lang)}`,
  );
  const hoursText = settings.hoursConfirmed
    ? tText(settings.confirmedHours, lang)
    : tText(settings.unconfirmedHoursMessage, lang);

  return (
    <div className={`max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <AppointmentForm />
        </div>
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#159C98] bg-gradient-to-b from-[#F0FDFA]/60 to-white p-6 space-y-4 cd-card-interactive">
            <h2 className="font-display font-semibold text-base text-[#103B4A]">
              {lang === 'bn' ? 'সরাসরি ফোনে বুকিং' : 'Prefer to Book by Phone?'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'bn'
                ? 'সকাল থেকে রাত ভিজিটিং সময়সূচি নিশ্চিত করতে বা জরুরি পরামর্শের জন্য সরাসরি কল করুন।'
                : 'Call our reception desk to confirm visiting hours, female dentist availability or urgent dental pain.'}
            </p>
            <div className="space-y-2 text-sm font-semibold text-[#103B4A] tabular-nums">
              {settings.phones.map((ph) => (
                <a key={ph} href={`tel:${ph}`} className="flex items-center gap-2 hover:text-[#159C98]">
                  <Phone className="w-4 h-4 text-[#159C98]" />
                  {ph}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#159C98]" />
                <span>{hoursText}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#159C98] shrink-0 mt-0.5" />
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{tText(settings.address, lang)}</a>
              </div>
            </div>
          </div>

          {settings.consultationFeePublished && tText(settings.consultationFeeNote, lang) && (
            <div className="rounded-2xl border border-slate-200 bg-[#E8F6F4] p-5 text-sm text-[#103B4A]">
              {tText(settings.consultationFeeNote, lang)}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export const GalleryPage: React.FC = () => {
  const { lang, data } = useClinic();
  const copy = UI_COPY[lang];

  return (
    <div
      className={`max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${
        lang === 'bn' ? 'lang-bn' : ''
      }`}
    >
      <div className="max-w-3xl mb-10 rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{copy.sections.galleryKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5">
          {copy.sections.galleryTitle}
        </h1>
        <p className="text-base text-slate-600 mt-3 leading-relaxed">
          {copy.sections.galleryNote}
        </p>
      </div>

        {data.gallery.length > 0 ? (
          <AnimatedClinicGallery items={data.gallery} lang={lang} showFilterAndMarquee />
        ) : (
          <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
            {lang === 'bn' ? 'ক্লিনিকের অনুমোদিত ছবিগুলো শিগগিরই এখানে যুক্ত হবে।' : 'Approved clinic photographs will appear here soon.'}
          </p>
        )}
    </div>
  );
};

export const ReviewsPage: React.FC = () => {
  const { lang, data } = useClinic();
  const copy = UI_COPY[lang];
  const { testimonials, settings } = data;

  return (
    <div className={`max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-10 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{copy.sections.reviewsKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5">
          {copy.sections.reviewsTitle}
        </h1>
        <p className="text-base text-slate-600 mt-3 leading-relaxed max-w-3xl">
          {lang === 'bn'
            ? 'ক্লিনিকের নীতিমালা অনুযায়ী, কেবল রোগীর সরাসরি সম্মতিপ্রাপ্ত ও যাচাইকৃত অভিজ্ঞতাই এখানে প্রকাশ করা হয়।'
            : 'In line with healthcare communication standards, CrownDent publishes only patient-consented, verified feedback.'}
        </p>
      </div>

      {testimonials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, idx) => (
            <blockquote
              key={t.id}
              className={`rounded-2xl border border-slate-200 bg-white p-6 cd-card-interactive ${
                CARD_STRIPES[idx % CARD_STRIPES.length]
              }`}
            >
              <p className="text-base text-[#172B38] leading-relaxed">"{tText(t.quote, lang)}"</p>
              <footer className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                <strong className="text-[#103B4A]">{t.patientName}</strong>
                <span aria-hidden="true"> · </span>
                <span>{tText(t.treatmentLabel, lang)}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#159C98]/25 bg-gradient-to-br from-[#F0FDFA] to-white p-8 space-y-4 cd-card-interactive">
          <h2 className="font-display font-semibold text-xl text-[#103B4A]">
            {copy.sections.reviewsEmptyTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            {copy.sections.reviewsEmptyDesc}
          </p>
          <a
            href={settings.googleMapsShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cd-shimmer-bar inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] transition-colors"
          >
            {lang === 'bn' ? 'গুগল ম্যাপে ক্লিনিক প্রোফাইল দেখুন' : 'Visit Clinic Google Listing'}
          </a>
        </div>
      )}
    </div>
  );
};

export const BlogListPage: React.FC = () => {
  const { lang, navigate, data } = useClinic();
  const copy = UI_COPY[lang];

  return (
    <div className={`max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="mb-10 rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{copy.sections.blogKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5">
          {copy.sections.blogTitle}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.blogPosts.map((post, idx) => (
          <article
            key={post.id}
            className={`rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between cd-card-interactive ${
              CARD_STRIPES[idx % CARD_STRIPES.length]
            }`}
          >
            <div>
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <span className="font-medium text-[#159C98]">{tText(post.category, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.readMinutes} min</span>
              </div>
              <h2 className="font-display font-semibold text-xl text-[#103B4A] mt-2">
                {tText(post.title, lang)}
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                {tText(post.summary, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/blog/${post.slug}`)}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B4A] hover:text-[#159C98] self-start transition-colors"
            >
              {copy.sections.readArticle}
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export const BlogDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, navigate, data } = useClinic();
  const post = data.blogPosts.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-[#103B4A]">Article Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-medium"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const paragraphs =
    lang === 'bn' && post.content.bn.length ? post.content.bn : post.content.en;

  return (
    <article className={`max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <button
        type="button"
        onClick={() => navigate('/blog')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#159C98] hover:text-[#103B4A] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {UI_COPY[lang].nav.blog}
      </button>

      <div className="text-xs text-slate-500 flex items-center gap-2">
        <span>{tText(post.category, lang)}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{post.publishedDate}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{post.readMinutes} min read</span>
      </div>

      <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-2 text-balance">
        {tText(post.title, lang)}
      </h1>

      <div className="mt-8 space-y-5 text-base text-[#172B38] leading-relaxed">
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-[#E8F6F4] border border-[#159C98]/25 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#103B4A] font-medium">
          {lang === 'bn'
            ? 'দাঁত ও মাড়ির পরীক্ষা বা পরামর্শের জন্য অ্যাপয়েন্টমেন্ট নিন।'
            : 'Need a personalized dental examination? Request a consultation.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/book-appointment')}
          className="px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          {UI_COPY[lang].nav.book}
        </button>
      </div>
    </article>
  );
};

export const FaqPage: React.FC = () => {
  const { lang, navigate, data } = useClinic();
  const [openId, setOpenId] = useState<string | null>(data.faqs[0]?.id || null);

  return (
    <div className={`max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="mb-10 rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{UI_COPY[lang].sections.faqKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5">
          {UI_COPY[lang].sections.faqTitle}
        </h1>
      </div>

      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        {data.faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#E8F6F4]/40 transition-colors"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="block text-xs text-[#159C98] font-medium mb-0.5">
                    {tText(faq.category, lang)}
                  </span>
                  <span className="font-display font-semibold text-base text-[#103B4A]">
                    {tText(faq.question, lang)}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#159C98] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm md:text-base text-slate-600 leading-relaxed cd-slide-fade">
                  {tText(faq.answer, lang)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => navigate('/book-appointment')}
          className="cd-shimmer-bar px-6 py-3 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] transition-colors"
        >
          {UI_COPY[lang].nav.book}
        </button>
      </div>
    </div>
  );
};

export const ContactPage: React.FC<{ quotaExceeded: boolean }> = ({ quotaExceeded }) => {
  const { lang, data } = useClinic();
  const { settings } = data;
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.googlePlaceId,
    `${tText(settings.brandName, lang)}, ${tText(settings.address, lang)}`,
  );
  const hoursText = settings.hoursConfirmed
    ? tText(settings.confirmedHours, lang)
    : tText(settings.unconfirmedHoursMessage, lang);

  return (
    <div className={`max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-12 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 md:p-8">
        <p className="text-xs font-semibold text-[#159C98]">{UI_COPY[lang].sections.contactKicker}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-[#103B4A] mt-1.5">
          {UI_COPY[lang].sections.contactTitle}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#159C98] bg-gradient-to-b from-[#F0FDFA]/50 to-white p-6 space-y-5 cd-card-interactive">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-semibold text-slate-500">
                  {lang === 'bn' ? 'ক্লিনিকের ঠিকানা' : 'Address'}
                </h2>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block text-sm font-medium text-[#103B4A] mt-1 leading-relaxed hover:underline">
                  {tText(settings.address, lang)}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-semibold text-slate-500">
                  {lang === 'bn' ? 'ফোন নম্বরসমূহ' : 'Telephone'}
                </h2>
                <div className="mt-1 space-y-1 text-sm font-semibold text-[#103B4A] tabular-nums">
                  {settings.phones.map((ph) => (
                    <a key={ph} href={`tel:${ph}`} className="block hover:text-[#159C98]">
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-semibold text-slate-500">
                  {lang === 'bn' ? 'ইমেইল' : 'Email'}
                </h2>
                <a
                  href={`mailto:${settings.appointmentEmail}`}
                  className="text-sm font-medium text-[#103B4A] hover:text-[#159C98] mt-1 block break-all"
                >
                  {settings.appointmentEmail}
                </a>
                {settings.secondaryEmailVerified && settings.secondaryEmail && (
                  <a
                    href={`mailto:${settings.secondaryEmail}`}
                    className="text-sm font-medium text-[#103B4A] hover:text-[#159C98] mt-1 block break-all"
                  >
                    {settings.secondaryEmail}
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#159C98] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-semibold text-slate-500">
                  {lang === 'bn' ? 'খোলা থাকার দিন ও সময়' : 'Working Days & Hours'}
                </h2>
                <p className="text-sm font-medium text-[#103B4A] mt-1">{hoursText}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {tText(settings.workingDays, lang)} · {tText(settings.closedDay, lang)}
                </p>
              </div>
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

      <div className="max-w-3xl">
        <AppointmentForm compact />
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  const { lang, data } = useClinic();
  const { settings } = data;

  return (
    <div className={`max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-6 cd-animate-hero ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <div className="rounded-2xl bg-gradient-to-r from-[#E8F6F4] via-[#F0FDFA] to-[#E0F2FE]/80 border border-[#159C98]/25 p-6 space-y-2">
        <div className="flex items-center gap-2.5 text-[#159C98] text-xs font-semibold">
          <Shield className="w-4 h-4" />
          <span>{lang === 'bn' ? 'তথ্য সুরক্ষা ও সম্মতি' : 'Patient Data & Privacy Notice'}</span>
        </div>
        <h1 className="font-display font-bold text-3xl text-[#103B4A]">
          {UI_COPY[lang].nav.privacy}
        </h1>
      </div>

      <div className="rounded-xl bg-[#E8F6F4] border border-[#159C98]/25 p-4 text-sm text-[#103B4A]">
        {lang === 'bn'
          ? 'বিজ্ঞপ্তি: চূড়ান্ত প্রকাশের আগে ক্লিনিক কর্তৃপক্ষের তথ্য সংরক্ষণ ও যোগাযোগ নীতি অনুযায়ী এই গোপনীয়তা নীতিমালা অনুমোদিত হতে হবে।'
          : 'Notice: This privacy notice reflects current appointment form data handling and awaits final clinic management sign-off prior to launch.'}
      </div>

      <div className="space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? '১. আমরা যে তথ্য সংগ্রহ করি' : '1. Information Collected via Appointment Requests'}
          </h2>
          <p>
            {lang === 'bn'
              ? 'অনলাইন অ্যাপয়েন্টমেন্ট অনুরোধ ফর্মে কেবল আপনার নাম, মোবাইল নম্বর, পছন্দের চিকিৎসা, ঐচ্ছিক চিকিৎসক, তারিখ ও সময় সংগ্রহ করা হয়। এই পাবলিক ফর্মে কোনো সংবেদনশীল রোগের ইতিহাস চাওয়া হয় না।'
              : 'Our public appointment request form collects only your full name, mobile number, preferred dental treatment, optional dentist preference, preferred date and time, and explicit contact consent. We do not collect sensitive medical history online.'}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? '২. তথ্য ব্যবহারের উদ্দেশ্য' : '2. How Your Request Is Used'}
          </h2>
          <p>
            {lang === 'bn'
              ? 'জমাকৃত তথ্য শুধুমাত্র অনুমোদিত ক্লিনিক কর্মীদের মাধ্যমে আপনার সাথে ফোনে যোগাযোগ করে অ্যাপয়েন্টমেন্ট নিশ্চিত বা পুনঃনির্ধারণ করার কাজে ব্যবহৃত হয়।'
              : 'Submitted details are accessed only by authorized CrownDent clinic staff to phone you, confirm visiting hours and coordinate your appointment.'}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? '৩. গুগল ম্যাপস ইন্টিগ্রেশন' : '3. Google Maps Integration'}
          </h2>
          <p>
            {lang === 'bn'
              ? 'ক্লিনিকের অবস্থান দেখাতে এই ওয়েবসাইটে গুগল ম্যাপস ব্যবহার করা হয়েছে, যা গুগলের গোপনীয়তা নীতি ও ব্যবহারের শর্তাবলীর অধীন।'
              : 'Interactive clinic directions use Google Maps Platform and are subject to Google Maps End User Additional Terms of Service and Google Privacy Policy.'}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-display font-semibold text-lg text-[#103B4A]">
            {lang === 'bn' ? '৪. যোগাযোগ ও তথ্য সংশোধন' : '4. Contact for Data Requests'}
          </h2>
          <p>
            {lang === 'bn'
              ? `আপনার অ্যাপয়েন্টমেন্ট সংক্রান্ত তথ্য সংশোধন বা মুছে ফেলার জন্য ${settings.primaryAppointmentPhone} নম্বরে কল করুন অথবা ${settings.appointmentEmail} ঠিকানায় ইমেইল করুন।`
              : `To update or remove an appointment request, call ${settings.primaryAppointmentPhone} or email ${settings.appointmentEmail}.`}
          </p>
        </section>
      </div>
    </div>
  );
};
