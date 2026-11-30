import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { CrownDentMark } from './ClinicArtwork.tsx';
import { apiFetch } from '../utils/apiFetch.ts';
import {
  getTodayDhakaIsoDate,
  isFridayIsoDate,
  validateAndNormalizeBdPhone,
} from '../utils/bdPhone.ts';

const TIME_SLOTS = [
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
  '08:00 PM - 10:00 PM',
];

export const AppointmentForm: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { lang, data, bookingPrefill, setBookingPrefill, navigate } = useClinic();
  const copy = UI_COPY[lang];
  const { treatments, doctors, blockedDates, settings } = data;

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [preferredTreatmentSlug, setPreferredTreatmentSlug] = useState(
    bookingPrefill.treatmentSlug || treatments[0]?.slug || ''
  );
  const [preferredDoctorSlug, setPreferredDoctorSlug] = useState(
    bookingPrefill.doctorSlug || 'any'
  );
  const [preferredDate, setPreferredDate] = useState(() => {
    const today = getTodayDhakaIsoDate();
    if (!isFridayIsoDate(today)) return today;
    const dt = new Date(`${today}T00:00:00Z`);
    dt.setUTCDate(dt.getUTCDate() + 1);
    return dt.toISOString().slice(0, 10);
  });
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[3]);
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const submissionLock = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    message: string;
    referenceId: string;
    summary: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (bookingPrefill.treatmentSlug) {
      setPreferredTreatmentSlug(bookingPrefill.treatmentSlug);
    }
    if (bookingPrefill.doctorSlug) {
      setPreferredDoctorSlug(bookingPrefill.doctorSlug);
    }
  }, [bookingPrefill]);

  useEffect(() => {
    if (!submittedResult) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSubmittedResult(null);
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href]');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', escape);
    };
  }, [submittedResult]);

  const isFriday = isFridayIsoDate(preferredDate);
  const blockedEntry = blockedDates.find((b) => b.date === preferredDate);
  const phoneCheck = mobileNumber.trim() ? validateAndNormalizeBdPhone(mobileNumber) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submissionLock.current) return;
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।'
          : 'Please enter your full name.'
      );
      return;
    }

    const validPhone = validateAndNormalizeBdPhone(mobileNumber);
    if (!validPhone.valid) {
      setErrorMsg(
        lang === 'bn'
          ? 'সঠিক বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 01817-545869 বা +8801817545869)।'
          : validPhone.error || 'Invalid Bangladesh mobile number.'
      );
      return;
    }

    if (isFriday) {
      setErrorMsg(copy.booking.fridayWarning);
      return;
    }

    if (blockedEntry) {
      setErrorMsg(`${copy.booking.blockedWarning} ${tText(blockedEntry.reason, lang)}`);
      return;
    }

    if (!consentAccepted) {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুগ্রহ করে যোগাযোগের সম্মতি বক্সে টিক দিন।'
          : 'Please accept the contact and privacy consent checkbox.'
      );
      return;
    }

    if (!preferredDate || preferredDate < getTodayDhakaIsoDate()) {
      setErrorMsg('Please select today or a future date.');
      return;
    }
    if (!preferredTreatmentSlug || !preferredTime) {
      setErrorMsg('Please select a treatment and preferred time window.');
      return;
    }
    submissionLock.current = true;
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          preferredTreatmentSlug,
          preferredDoctorSlug,
          preferredDate,
          preferredTime,
          consentAccepted,
        }),
      });
      const payload = (await res.json()) as {
        message?: string;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(payload.error || 'Could not submit appointment request.');
        return;
      }

      const selectedTreatment =
        treatments.find((t) => t.slug === preferredTreatmentSlug)?.name.en ||
        preferredTreatmentSlug;
      const selectedDoctor =
        preferredDoctorSlug === 'any'
          ? 'Any Available Dentist'
          : doctors.find((d) => d.slug === preferredDoctorSlug)?.name.en || 'Any Available Dentist';

      const summary = [
        'Hello CrownDent Dental Care,',
        '',
        'I would like to request a dental appointment.',
        '',
        `Patient Name: ${fullName.trim()}`,
        `Mobile Number: ${validPhone.normalized}`,
        `Preferred Treatment: ${selectedTreatment}`,
        `Preferred Dentist: ${selectedDoctor}`,
        `Preferred Date: ${preferredDate}`,
        `Preferred Time: ${preferredTime}`,
        `Appointment Reference: ${payload.referenceId}`,
        '',
        'Please confirm my appointment availability.',
        'Thank you.',
      ].join('\n');
      const whatsappUrl = `https://wa.me/8801817545869?text=${encodeURIComponent(summary)}`;
      setSubmittedResult({
        message: 'Your appointment request has been received. Our clinic team will contact you to confirm your appointment.',
        referenceId: payload.referenceId || 'PENDING',
        summary,
        whatsappUrl,
      });
      setFullName('');
      setMobileNumber('');
      setConsentAccepted(false);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setBookingPrefill({});
    } catch {
      setErrorMsg(
        lang === 'bn'
          ? 'নেটওয়ার্ক সমস্যা হয়েছে। অনুগ্রহ করে ০১৮১৭-৫৪৫৮৬৯ নম্বরে কল করুন।'
          : 'Network error while submitting request. Please call 01817-545869.'
      );
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  };

  if (submittedResult) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#092733]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="appointment-success-heading" className="relative w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 text-center shadow-2xl cd-slide-fade">
          <button ref={closeRef} type="button" onClick={() => setSubmittedResult(null)} aria-label="Close appointment confirmation" className="absolute right-4 top-4 rounded-full p-2 hover:bg-slate-100"><X className="w-5 h-5" /></button>
          <div className="flex justify-center mb-3">{settings.clinicLogoUrl ? <img src={settings.clinicLogoUrl} alt="CrownDent Dental Care" className="h-10 w-auto max-w-[200px] object-contain" /> : <CrownDentMark className="w-9 h-9" />}</div>
          <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#E8F6F4] flex items-center justify-center"><CheckCircle2 className="w-9 h-9 text-[#159C98]" /></div>
          <h2 id="appointment-success-heading" className="font-display text-2xl font-bold text-[#103B4A]">Appointment Request Submitted Successfully!</h2>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">Thank you for choosing CrownDent Dental Care. Your request has been received. Our clinic team will contact you shortly to confirm your appointment. Please press Send in WhatsApp to share the details with us.</p>
          <div className="text-left bg-[#F6FAFA] rounded-xl border border-[#159C98]/20 p-4 mt-5 text-sm text-[#172B38]">
            <p className="font-bold text-[#103B4A] mb-2">Reference: {submittedResult.referenceId}</p>
            <pre className="whitespace-pre-wrap break-words font-sans leading-relaxed">{submittedResult.summary}</pre>
          </div>
          <div className="grid gap-3 mt-5">
            <a href={submittedResult.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#159C98] text-white font-semibold hover:bg-[#103B4A] transition-colors"><MessageCircle className="w-5 h-5" /> Continue to WhatsApp</a>
            <button type="button" onClick={() => { setSubmittedResult(null); navigate('/'); }} className="px-4 py-3 rounded-xl border border-slate-300 text-[#103B4A] font-semibold hover:bg-slate-50">Back to Home</button>
          </div>
          <p className="text-xs text-slate-500 mt-4">Your appointment is subject to confirmation by the clinic.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl bg-white border border-slate-200 ${
        compact ? 'p-5 md:p-6' : 'p-6 md:p-8'
      } space-y-5`}
      noValidate
    >
      <div>
        <h2 className="font-display font-semibold text-xl md:text-2xl text-[#103B4A]">
          {copy.booking.title}
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{copy.booking.subtitle}</p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 p-3.5 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-name" className="block text-sm font-medium text-[#172B38] mb-1.5">
            {copy.booking.fullName} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-name"
            type="text"
            required
            maxLength={100}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={copy.booking.fullNamePlaceholder}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#172B38] focus:outline-none focus:ring-2 focus:ring-[#159C98] focus:border-[#159C98]"
          />
        </div>

        <div>
          <label htmlFor="appt-mobile" className="block text-sm font-medium text-[#172B38] mb-1.5">
            {copy.booking.mobile} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-mobile"
            type="tel"
            required
            maxLength={24}
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder={copy.booking.mobilePlaceholder}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#172B38] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#159C98] focus:border-[#159C98]"
          />
          {phoneCheck && !phoneCheck.valid && mobileNumber.trim().length >= 6 && (
            <p className="text-xs text-amber-700 mt-1">{phoneCheck.error}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="appt-treatment"
            className="block text-sm font-medium text-[#172B38] mb-1.5"
          >
            {copy.booking.treatment} <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-treatment"
            value={preferredTreatmentSlug}
            onChange={(e) => setPreferredTreatmentSlug(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#172B38] bg-white focus:outline-none focus:ring-2 focus:ring-[#159C98] focus:border-[#159C98]"
          >
            {treatments.map((t) => (
              <option key={t.slug} value={t.slug}>
                {tText(t.name, lang)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appt-doctor" className="block text-sm font-medium text-[#172B38] mb-1.5">
            {copy.booking.doctor}
          </label>
          <select
            id="appt-doctor"
            value={preferredDoctorSlug}
            onChange={(e) => setPreferredDoctorSlug(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#172B38] bg-white focus:outline-none focus:ring-2 focus:ring-[#159C98] focus:border-[#159C98]"
          >
            <option value="any">{copy.booking.anyDoctor}</option>
            {doctors.map((doc) => (
              <option key={doc.slug} value={doc.slug}>
                {tText(doc.name, lang)} ({doc.qualifications})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appt-date" className="block text-sm font-medium text-[#172B38] mb-1.5">
            {copy.booking.date} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-date"
            type="date"
            required
            min={getTodayDhakaIsoDate()}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#172B38] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#159C98] focus:border-[#159C98]"
          />
          {isFriday && (
            <p className="text-xs text-red-700 mt-1">{copy.booking.fridayWarning}</p>
          )}
          {blockedEntry && (
            <p className="text-xs text-red-700 mt-1">
              {copy.booking.blockedWarning} {tText(blockedEntry.reason, lang)}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-time" className="block text-sm font-medium text-[#172B38] mb-1.5">
            {copy.booking.time} <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#172B38] bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#159C98] focus:border-[#159C98]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">{copy.booking.privacyNote}</p>

      <div className="flex items-start gap-2.5">
        <input
          id="appt-consent"
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-1 w-4 h-4 rounded border-slate-300 text-[#103B4A] focus:ring-[#159C98]"
        />
        <label htmlFor="appt-consent" className="text-xs sm:text-sm text-[#172B38] leading-relaxed">
          {copy.booking.consent}{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              navigate('/privacy-policy');
            }}
            className="text-[#159C98] underline font-medium"
          >
            {copy.nav.privacy}
          </a>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] disabled:opacity-60 transition-colors"
      >
        {submitting ? copy.booking.submitting : copy.booking.submit}
      </button>
    </form>
  );
};
