import React, { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { ClinicProvider, useClinic } from './context/ClinicContext.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { MobileStickyBar } from './components/MobileStickyBar.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { TreatmentDetailPage, TreatmentsPage } from './pages/TreatmentsPages.tsx';
import { DoctorDetailPage, DoctorsPage } from './pages/DoctorsPages.tsx';
import {
  AboutPage,
  BlogDetailPage,
  BlogListPage,
  BookAppointmentPage,
  ContactPage,
  FaqPage,
  GalleryPage,
  PrivacyPolicyPage,
  ReviewsPage,
} from './pages/SecondaryPages.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';

const AppRouter: React.FC<{ quotaExceeded: boolean }> = ({ quotaExceeded }) => {
  const { route, navigate } = useClinic();
  const cleanRoute = route === '/' ? '/' : route.replace(/\/+$/, '');

  let page: React.ReactNode;

  if (cleanRoute === '/') {
    page = <HomePage quotaExceeded={quotaExceeded} />;
  } else if (cleanRoute === '/about') {
    page = <AboutPage />;
  } else if (cleanRoute === '/treatments') {
    page = <TreatmentsPage />;
  } else if (cleanRoute.startsWith('/treatments/')) {
    const slug = cleanRoute.replace('/treatments/', '');
    page = <TreatmentDetailPage slug={slug} />;
  } else if (cleanRoute === '/doctors') {
    page = <DoctorsPage />;
  } else if (cleanRoute.startsWith('/doctors/')) {
    const slug = cleanRoute.replace('/doctors/', '');
    page = <DoctorDetailPage slug={slug} />;
  } else if (cleanRoute === '/book-appointment') {
    page = <BookAppointmentPage />;
  } else if (cleanRoute === '/gallery') {
    page = <GalleryPage />;
  } else if (cleanRoute === '/reviews') {
    page = <ReviewsPage />;
  } else if (cleanRoute === '/blog') {
    page = <BlogListPage />;
  } else if (cleanRoute.startsWith('/blog/')) {
    const slug = cleanRoute.replace('/blog/', '');
    page = <BlogDetailPage slug={slug} />;
  } else if (cleanRoute === '/faq') {
    page = <FaqPage />;
  } else if (cleanRoute === '/contact') {
    page = <ContactPage quotaExceeded={quotaExceeded} />;
  } else if (cleanRoute === '/privacy-policy') {
    page = <PrivacyPolicyPage />;
  } else if (cleanRoute === '/admin') {
    page = <AdminDashboardPage />;
  } else {
    page = (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-bold text-3xl text-[#103B4A]">Page Not Found</h1>
        <p className="text-sm text-slate-600">
          The page you requested could not be found on CrownDent Dental Care.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-semibold"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header />
      <main className="flex-1">{page}</main>
      <Footer />
      <MobileStickyBar />
      {route !== '/admin' && (
        <div className="hidden md:flex fixed right-5 bottom-6 z-40 flex-col gap-2" aria-label="Quick clinic contact">
          <a href="tel:+8801817545869" title="Call CrownDent" aria-label="Call CrownDent" className="w-12 h-12 rounded-full bg-[#103B4A] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"><Phone className="w-5 h-5" /></a>
          <a href={`https://wa.me/8801817545869?text=${encodeURIComponent('Hello CrownDent Dental Care, I would like to know more about your dental services and book an appointment.')}`} target="_blank" rel="noopener noreferrer" title="Chat with CrownDent on WhatsApp" aria-label="Chat with CrownDent on WhatsApp" className="w-12 h-12 rounded-full bg-[#159C98] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"><MessageCircle className="w-5 h-5" /></a>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  return (
    <ClinicProvider>
      <AppRouter quotaExceeded={quotaExceeded} />
    </ClinicProvider>
  );
}
