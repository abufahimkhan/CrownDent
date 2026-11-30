import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { CrownDentMark } from './ClinicArtwork.tsx';
import { apiFetch } from '../utils/apiFetch.ts';
import { TIME_SLOTS } from '../utils/bookingSlots.ts';
import {
  getTodayDhakaIsoDate,
  isFridayIsoDate,
  validateAndNormalizeBdPhone,
} from '../utils/bdPhone.ts';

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
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[2]);
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const submissionLock = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId?: string;
    saved: boolean;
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
    const whatsappDigits = settings.whatsappNumber.replace(/\D/g, '');
    if (!settings.whatsappVerified || !whatsappDigits) {
      setErrorMsg(
        lang === 'bn'
          ? 'ক্লিনিকের WhatsApp নম্বর উপলব্ধ নেই। অনুগ্রহ করে ফোনে যোগাযোগ করুন।'
          : 'The clinic WhatsApp number is unavailable. Please call the clinic instead.'
      );
      return;
    }

    const whatsappWindow = window.open('about:blank', '_blank');
    if (!whatsappWindow) {
      setErrorMsg(
        lang === 'bn'
          ? 'WhatsApp খুলতে পপ-আপ অনুমতি দিন, তারপর আবার চেষ্টা করুন।'
          : 'Please allow pop-ups to open WhatsApp, then try again.'
      );
      return;
    }
    whatsappWindow.opener = null;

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
        emailDelivered?: boolean;
        error?: string;
      };
      if (!res.ok) {
        whatsappWindow.close();
        setErrorMsg(payload.error || 'Could not submit appointment request.');
        return;
      }

      const treatmentName = tText(
        treatments.find((treatment) => treatment.slug === preferredTreatmentSlug)?.name,
        lang
      );
      const doctorName =
        preferredDoctorSlug === 'any'
          ? copy.booking.anyDoctor
          : tText(doctors.find((doctor) => doctor.slug === preferredDoctorSlug)?.name, lang);
      const message =
        lang === 'bn'
          ? [
              'আমি একটি অ্যাপয়েন্টমেন্টের অনুরোধ করতে চাই।',
              `রোগীর নাম: ${fullName.trim()}`,
              `মোবাইল নম্বর: ${validPhone.formattedLocal}`,
              `চিকিৎসা: ${treatmentName}`,
              `পছন্দের চিকিৎসক: ${doctorName}`,
              `পছন্দের তারিখ: ${preferredDate}`,
              `পছন্দের সময়: ${preferredTime}`,
              `রেফারেন্স: ${payload.referenceId || 'PENDING'}`,
            ].join('\n')
          : [
              'I would like to request an appointment.',
              `Patient name: ${fullName.trim()}`,
              `Mobile number: ${validPhone.formattedLocal}`,
              `Preferred treatment: ${treatmentName}`,
              `Preferred dentist: ${doctorName}`,
              `Preferred date: ${preferredDate}`,
              `Preferred time: ${preferredTime}`,
              `Reference: ${payload.referenceId || 'PENDING'}`,
            ].join('\n');
      whatsappWindow.location.href = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;

      setSubmittedResult({
        referenceId: payload.referenceId || 'PENDING',
        saved: true,
      });
      setFullName('');
      setMobileNumber('');
      setConsentAccepted(false);
      setBookingPrefill({});
    } catch {
      const treatmentName = tText(treatments.find((t) => t.slug === preferredTreatmentSlug)?.name, lang);
      const doctorName = preferredDoctorSlug === 'any'
        ? copy.booking.anyDoctor
        : tText(doctors.find((d) => d.slug === preferredDoctorSlug)?.name, lang);
      const message = [
        'CrownDent Dental Care — appointment request',
        `Patient name: ${fullName.trim()}`,
        `Mobile number: ${validPhone.formattedLocal}`,
        `Preferred treatment: ${treatmentName}`,
        `Preferred dentist: ${doctorName}`,
        `Preferred date: ${preferredDate}`,
        `Preferred time: ${preferredTime}`,
      ].join('\n');
      whatsappWindow.location.href = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
      setSubmittedResult({ saved: false });
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  };

  if (submittedResult) {
    return createPortal(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#092733]/75 p-3 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSubmittedResult(null); }}>
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="appointment-success-heading" className="relative my-auto w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white px-5 py-6 text-center shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl sm:p-8">
          <button ref={closeRef} type="button" onClick={() => setSubmittedResult(null)} aria-label="Close appointment confirmation" className="absolute right-3 top-3 rounded-full p-2 text-slate-600 hover:bg-slate-100"><X className="h-5 w-5" /></button>
          <div className="mb-3 flex justify-center pr-6">{settings.clinicLogoUrl ? <img src={settings.clinicLogoUrl} alt="CrownDent Dental Care" className="h-9 w-auto max-w-[160px] object-contain" /> : <CrownDentMark className="h-9 w-9" />}</div>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F6F4]"><CheckCircle2 className="h-8 w-8 text-[#159C98]" /></div>
          <h2 id="appointment-success-heading" className="font-display text-xl font-bold leading-tight text-[#103B4A] sm:text-2xl">{submittedResult.saved ? 'Appointment request saved' : 'Complete your request in WhatsApp'}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{submittedResult.saved ? 'Your request was saved. WhatsApp has opened with the details; press Send there to notify the clinic.' : 'WhatsApp has opened with your appointment details. Press Send there to deliver the request to the clinic. It is not submitted until you send the message.'}</p>
          {submittedResult.saved && <p className="mt-5 rounded-xl border border-[#159C98]/20 bg-[#F6FAFA] p-3 text-sm text-[#103B4A]">Reference: <strong className="break-all">{submittedResult.referenceId}</strong></p>}
          <button type="button" onClick={() => { setSubmittedResult(null); navigate('/'); }} className="mt-5 w-full rounded-xl bg-[#159C98] px-4 py-3 font-semibold text-white hover:bg-[#103B4A]">Back to Home</button>
          <p className="mt-3 text-xs text-slate-500">Your appointment is subject to confirmation by the clinic.</p>
        </div>
      </div>,
      document.body,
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
