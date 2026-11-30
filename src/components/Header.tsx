import React, { useState } from 'react';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { UI_COPY, tText } from '../i18n/uiCopy.ts';
import { CrownDentMark } from './ClinicArtwork.tsx';

export const Header: React.FC = () => {
  const { lang, setLang, route, navigate, data } = useClinic();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[lang];
  const { settings } = data;

  const hoursDisplay = settings.hoursConfirmed
    ? tText(settings.confirmedHours, lang)
    : tText(settings.unconfirmedHoursMessage, lang);

  const handleNav = (to: string) => {
    setMobileMenuOpen(false);
    navigate(to);
  };

  const navItems = [
    { label: copy.nav.treatments, to: '/treatments' },
    { label: copy.nav.doctors, to: '/doctors' },
    { label: copy.nav.gallery, to: '/gallery' },
    { label: copy.nav.about, to: '/about' },
    { label: copy.nav.contact, to: '/contact' },
  ];

  const allDrawerLinks = [
    { label: copy.nav.home, to: '/' },
    { label: copy.nav.about, to: '/about' },
    { label: copy.nav.treatments, to: '/treatments' },
    { label: copy.nav.doctors, to: '/doctors' },
    { label: copy.nav.book, to: '/book-appointment' },
    { label: copy.nav.gallery, to: '/gallery' },
    { label: copy.nav.reviews, to: '/reviews' },
    { label: copy.nav.blog, to: '/blog' },
    { label: copy.nav.faq, to: '/faq' },
    { label: copy.nav.contact, to: '/contact' },
    { label: copy.nav.privacy, to: '/privacy-policy' },
    { label: copy.nav.admin, to: '/admin' },
  ];

  return (
    <>
      {/* Emergency / Holiday Notice Banner (configurable from Admin CMS) */}
      {settings.emergencyNoticeActive && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-950 px-4 py-2 text-xs md:text-sm text-center">
          <div className="max-w-6xl mx-auto font-medium">
            {tText(settings.emergencyNotice, lang)}
          </div>
        </div>
      )}

      {/* Section 1: Top Information Bar */}
      <div className="hidden md:block bg-[#103B4A] text-[#E8F6F4] text-xs border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#159C98] shrink-0" />
              <span className="truncate">{copy.topBar.locationShort}</span>
            </span>
            <a
              href={`tel:${settings.primaryAppointmentPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#159C98] shrink-0" />
              <span>01817-545869</span>
            </a>
            <span className="inline-flex items-center gap-1.5 truncate">
              <Clock className="w-3.5 h-3.5 text-[#159C98] shrink-0" />
              <span className="truncate">{hoursDisplay}</span>
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-white text-[#103B4A]'
                  : 'text-[#E8F6F4]/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`px-2 py-0.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                lang === 'bn'
                  ? 'bg-white text-[#103B4A]'
                  : 'text-[#E8F6F4]/80 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>

      {/* Section 2: Sticky Navigation Header (Clean 3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 md:px-6 min-h-16 lg:min-h-24 flex items-center justify-between gap-3 md:gap-6">
          {/* Zone 1: Brand Title */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="inline-flex items-center gap-2 text-[#103B4A] font-display font-bold text-sm md:text-lg tracking-tight whitespace-nowrap min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159C98] rounded"
          >
            {settings.clinicLogoUrl ? (
              <>
                <img src="/assets/clinic/crowndent-mark.png" alt="" className="sm:hidden h-11 w-11 object-contain shrink-0" />
                <span className="hidden min-[360px]:flex sm:hidden flex-col leading-none" aria-label={tText(settings.brandName, lang)}>
                  <span className="text-[17px] font-extrabold tracking-tight">Crown<span className="text-[#159C98]">Dent</span></span>
                  <span className="text-[9px] tracking-[0.22em] mt-1">DENTAL CARE</span>
                </span>
                <img src={settings.clinicLogoUrl} alt={tText(settings.brandName, lang)} className="hidden sm:block w-[210px] lg:w-[260px] h-auto object-contain shrink-0" />
              </>
            ) : (
              <CrownDentMark className="w-7 h-7 shrink-0" />
            )}
            {!settings.clinicLogoUrl && <span>{tText(settings.brandName, lang)}</span>}
          </a>

          {/* Zone 2: 5 Single-Line Nav Links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#172B38]"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const active =
                route === item.to ||
                (item.to !== '/' && route.startsWith(`${item.to}/`));
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.to);
                  }}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#159C98] text-[#103B4A] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-[#103B4A] hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) & Compact Mobile Switcher + Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex md:hidden items-center gap-1 bg-slate-100 p-0.5 rounded-md">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-medium rounded whitespace-nowrap ${
                  lang === 'en' ? 'bg-white text-[#103B4A] shadow-xs' : 'text-slate-600'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2 py-1 text-xs font-medium rounded whitespace-nowrap ${
                  lang === 'bn' ? 'bg-white text-[#103B4A] shadow-xs' : 'text-slate-600'
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('/book-appointment')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#103B4A] text-white text-sm font-medium hover:bg-[#159C98] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159C98]"
            >
              {copy.nav.book}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#103B4A] hover:bg-slate-100 transition-colors"
              aria-label={mobileMenuOpen ? copy.nav.close : copy.nav.menu}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white max-h-[75vh] overflow-y-auto">
            <div className="px-4 py-3 border-b border-slate-100 bg-[#F8FAFC] text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#159C98] shrink-0" />
                <span>{tText(settings.address, lang)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#159C98] shrink-0" />
                <span>{hoursDisplay}</span>
              </div>
            </div>
            <nav className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1" aria-label="Mobile navigation">
              {allDrawerLinks.map((item) => (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.to);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    route === item.to
                      ? 'bg-[#E8F6F4] text-[#103B4A] font-semibold'
                      : 'text-[#172B38] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
