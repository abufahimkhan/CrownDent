export type Language = 'en' | 'bn';

export type PublishStatus = 'published' | 'draft';

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Rescheduled'
  | 'Completed'
  | 'Cancelled';

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface TreatmentFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TreatmentItem {
  slug: string;
  category: LocalizedText;
  name: LocalizedText;
  cardDescription: LocalizedText;
  fullDescription: LocalizedText;
  whenToSeekCare: LocalizedText;
  consultationProcess: LocalizedText;
  benefits: {
    en: string[];
    bn: string[];
  };
  faqs: TreatmentFaq[];
  seoTitle: string;
  metaDescription: string;
  pricingNote: LocalizedText;
  pricingPublished: boolean;
  requiresEquipmentNote?: LocalizedText;
  status: PublishStatus;
  order: number;
}

export interface DoctorProfile {
  slug: string;
  name: LocalizedText;
  qualifications: string;
  designation: LocalizedText;
  bmdcNumber: string;
  biography: LocalizedText;
  clinicalInterests: {
    en: string[];
    bn: string[];
  };
  scheduleSummary: LocalizedText;
  availableDays: string[];
  photoUrl: string;
  isFemale?: boolean;
  status: PublishStatus;
  order: number;
}

export interface AppointmentRequest {
  id: string;
  fullName: string;
  mobileRaw: string;
  mobileNormalized: string;
  preferredTreatmentSlug: string;
  preferredTreatmentName: string;
  preferredDoctorSlug: string;
  preferredDoctorName: string;
  preferredDate: string;
  preferredTime: string;
  consentAccepted: boolean;
  status: AppointmentStatus;
  staffNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  treatmentLabel: LocalizedText;
  quote: LocalizedText;
  sourceNote: string;
  consentVerified: boolean;
  status: PublishStatus;
}

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  category: LocalizedText;
  imageUrl: string;
  altText: LocalizedText;
  consentVerified: boolean;
  status: PublishStatus;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: {
    en: string[];
    bn: string[];
  };
  category: LocalizedText;
  publishedDate: string;
  readMinutes: number;
  seoTitle: string;
  metaDescription: string;
  status: PublishStatus;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  category: LocalizedText;
  status: PublishStatus;
  order: number;
}

export interface PageSeoMeta {
  route: string;
  label: string;
  seoTitle: string;
  metaDescription: string;
}

export interface BlockedDate {
  id: string;
  date: string;
  reason: LocalizedText;
}

export interface ApprovalChecklistItem {
  id: string;
  area: string;
  label: string;
  status: 'pending' | 'approved';
  note: string;
}

export interface ClinicSettings {
  brandName: LocalizedText;
  tagline: LocalizedText;
  address: LocalizedText;
  landmarkNote: LocalizedText;
  phones: string[];
  primaryAppointmentPhone: string;
  appointmentEmail: string;
  secondaryEmail: string;
  secondaryEmailVerified: boolean;
  workingDays: LocalizedText;
  closedDay: LocalizedText;
  hoursConfirmed: boolean;
  confirmedHours: LocalizedText;
  unconfirmedHoursMessage: LocalizedText;
  emergencyNoticeActive: boolean;
  emergencyNotice: LocalizedText;
  heroHeadline: LocalizedText;
  heroDescription: LocalizedText;
  aboutSummary: LocalizedText;
  whyChoosePoints: {
    en: string[];
    bn: string[];
  };
  appointmentBannerText: LocalizedText;
  consultationFeeNote: LocalizedText;
  consultationFeePublished: boolean;
  whatsappNumber: string;
  whatsappVerified: boolean;
  googlePlaceId: string;
  googleMapsShareUrl: string;
  facebookUrl: string;
  legacyUrl: string;
  clinicLogoUrl: string;
}

export interface ClinicDatabase {
  settings: ClinicSettings;
  treatments: TreatmentItem[];
  doctors: DoctorProfile[];
  appointments: AppointmentRequest[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  blogPosts: BlogPost[];
  faqs: FaqItem[];
  seoPages: PageSeoMeta[];
  blockedDates: BlockedDate[];
  approvalChecklist: ApprovalChecklistItem[];
  adminPasscodeHash: string | null;
}

export interface PublicClinicPayload {
  settings: ClinicSettings;
  treatments: TreatmentItem[];
  doctors: DoctorProfile[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  blogPosts: BlogPost[];
  faqs: FaqItem[];
  seoPages: PageSeoMeta[];
  blockedDates: BlockedDate[];
}
