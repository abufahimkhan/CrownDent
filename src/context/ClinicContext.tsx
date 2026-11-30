import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_CLINIC_DATA } from '../data/initialClinicData.ts';
import type { GalleryItem, Language, PublicClinicPayload } from '../types/clinic.ts';
import { apiFetch } from '../utils/apiFetch.ts';

interface BookingPrefill {
  treatmentSlug?: string;
  doctorSlug?: string;
}

interface ClinicContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  route: string;
  navigate: (to: string, prefill?: BookingPrefill) => void;
  data: PublicClinicPayload;
  loading: boolean;
  refreshData: () => Promise<void>;
  bookingPrefill: BookingPrefill;
  setBookingPrefill: (prefill: BookingPrefill) => void;
}

const DEFAULT_PUBLIC: PublicClinicPayload = {
  settings: {
    ...INITIAL_CLINIC_DATA.settings,
    consultationFeeNote: { en: '', bn: '' },
    secondaryEmail: '',
  },
  treatments: INITIAL_CLINIC_DATA.treatments.filter((t) => t.status === 'published'),
  doctors: INITIAL_CLINIC_DATA.doctors.filter((d) => d.status === 'published'),
  testimonials: [],
  gallery: INITIAL_CLINIC_DATA.gallery.filter((g) => g.status === 'published'),
  blogPosts: INITIAL_CLINIC_DATA.blogPosts.filter((b) => b.status === 'published'),
  faqs: INITIAL_CLINIC_DATA.faqs.filter((f) => f.status === 'published'),
  seoPages: INITIAL_CLINIC_DATA.seoPages,
  blockedDates: INITIAL_CLINIC_DATA.blockedDates,
};

const suppliedGallery = DEFAULT_PUBLIC.gallery;
const suppliedGalleryIds = new Set(suppliedGallery.map((item) => item.id));

// Older saved clinic data can still contain former doctor portraits and draft artwork.
// Lead with the supplied photographs while retaining any later staff uploads.
const currentGallery = (items: GalleryItem[]): GalleryItem[] => [
  ...suppliedGallery,
  ...items.filter((item) =>
    item.status === 'published' &&
    !suppliedGalleryIds.has(item.id) &&
    (item.imageUrl.startsWith('/uploads/') || item.imageUrl.startsWith('/assets/clinic/gallery/')),
  ),
];

const ClinicContext = createContext<ClinicContextValue | null>(null);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('en');
  const [route, setRoute] = useState<string>(() => window.location.pathname || '/');
  const [data, setData] = useState<PublicClinicPayload>(DEFAULT_PUBLIC);
  const [loading, setLoading] = useState<boolean>(true);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  const refreshData = useCallback(async () => {
    try {
      const res = await apiFetch('/api/clinic-data');
      if (res.ok) {
        const json = (await res.json()) as PublicClinicPayload;
        setData({ ...json, gallery: currentGallery(json.gallery || []) });
      }
    } catch {
      // Fall back gracefully to initial static payload
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    document.documentElement.lang = next === 'bn' ? 'bn' : 'en';
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'bn' : 'en');
  }, [lang, setLang]);

  const navigate = useCallback((to: string, prefill?: BookingPrefill) => {
    const cleanTarget = to.startsWith('/') ? to : `/${to}`;
    if (prefill) {
      setBookingPrefill(prefill);
    }
    if (cleanTarget !== window.location.pathname) {
      window.history.pushState({}, '', cleanTarget);
      setRoute(cleanTarget);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Dynamic SEO title, meta description & canonical URL synchronization
  useEffect(() => {
    let title = 'CrownDent Dental Care | Dental Clinic in Mohammadpur, Dhaka';
    let description =
      'Discover personalized dental care for you and your family at CrownDent Dental Care in Mohammadpur, Dhaka.';

    if (route.startsWith('/treatments/')) {
      const slug = route.replace('/treatments/', '').split('/')[0];
      const match = data.treatments.find((t) => t.slug === slug);
      if (match) {
        title = match.seoTitle;
        description = match.metaDescription;
      }
    } else if (route.startsWith('/doctors/')) {
      const slug = route.replace('/doctors/', '').split('/')[0];
      const doc = data.doctors.find((d) => d.slug === slug);
      if (doc) {
        title = `${doc.name.en} (${doc.qualifications}) | CrownDent Dental Care`;
        description = `${doc.name.en} (${doc.qualifications}) is featured in CrownDent's dental team. Contact the clinic to confirm current appointment availability.`;
      }
    } else if (route.startsWith('/blog/')) {
      const slug = route.replace('/blog/', '').split('/')[0];
      const post = data.blogPosts.find((b) => b.slug === slug);
      if (post) {
        title = post.seoTitle;
        description = post.metaDescription;
      }
    } else if (route === '/admin') {
      title = 'Staff Administration | CrownDent Dental Care';
      description = 'Authorized clinic administration dashboard for CrownDent Dental Care.';
    } else {
      const pageSeo = data.seoPages.find((p) => p.route === route);
      if (pageSeo) {
        title = pageSeo.seoTitle;
        description = pageSeo.metaDescription;
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${route}`;
  }, [route, data]);

  return (
    <ClinicContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        route,
        navigate,
        data,
        loading,
        refreshData,
        bookingPrefill,
        setBookingPrefill,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
};

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
