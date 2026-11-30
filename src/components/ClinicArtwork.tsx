import React, { useState } from 'react';
import { Camera, ShieldCheck, Stethoscope, ScanLine } from 'lucide-react';

export const CrownDentMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="10" fill="#103B4A" />
    <path
      d="M11.5 13.5L14.75 10.5L18 13.5L21.25 10.5L24.5 13.5"
      stroke="#159C98"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.2 16.5C11.4 18.2 11.7 21.1 12.7 24.4C13.2 26 14.3 26.8 15.1 26.5C15.9 26.2 16.3 23.6 18 23.6C19.7 23.6 20.1 26.2 20.9 26.5C21.7 26.8 22.8 26 23.3 24.4C24.3 21.1 24.6 18.2 23.8 16.5C23 14.8 20.5 14.8 18 15.5C15.5 14.8 13 14.8 12.2 16.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const HeroClinicIllustration: React.FC<{
  addressLabel: string;
  hoursLabel: string;
}> = ({ addressLabel, hoursLabel }) => {
  return (
    <div className="relative w-full h-full min-h-[340px] lg:min-h-[460px] rounded-2xl cd-colorful-band overflow-hidden border border-[#103B4A]/20 flex flex-col justify-between p-6 md:p-8 text-white shadow-lg shadow-[#103B4A]/10">
      <svg
        viewBox="0 0 600 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-label="Architectural illustration of CrownDent Dental Care clinical suite"
      >
        <defs>
          <pattern id="clinic-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(232,246,244,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="480" fill="url(#clinic-grid)" />

        {/* Architectural arch and ambient rings */}
        <path
          d="M80 420V160C80 99.2487 129.249 50 190 50H410C470.751 50 520 99.2487 520 160V420"
          stroke="rgba(232,246,244,0.3)"
          strokeWidth="1.5"
        />
        <circle cx="430" cy="120" r="68" fill="rgba(56,189,248,0.16)" className="cd-float" />
        <circle
          cx="430"
          cy="120"
          r="52"
          stroke="rgba(232,246,244,0.35)"
          strokeWidth="1.5"
          className="cd-pulse-ring"
          style={{ transformOrigin: '430px 120px' }}
        />

        {/* Overhead dental operatory lamp arm */}
        <g className="cd-float-reverse">
          <path
            d="M300 40V108L246 146"
            stroke="#E8F6F4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="210"
            y="138"
            width="54"
            height="20"
            rx="10"
            transform="rotate(-18 210 138)"
            fill="#38BDF8"
          />
          <path d="M214 162L175 236H295L260 160" fill="rgba(232,246,244,0.12)" />
        </g>

        {/* Stylized ergonomic dental chair */}
        <path
          d="M170 295C170 280 182 268 197 268H268L318 218C326 210 339 211 346 220C352 228 351 240 343 247L286 302C281 307 274 310 267 310H185C176.716 310 170 303.284 170 295Z"
          fill="#FFFFFF"
        />
        <path
          d="M210 310H310V336C310 347.046 301.046 356 290 356H230C218.954 356 210 347.046 210 336V310Z"
          fill="#2DD4BF"
        />
        <rect x="242" y="356" width="36" height="44" rx="4" fill="#0B2A35" />
        <rect x="195" y="400" width="130" height="14" rx="7" fill="rgba(232,246,244,0.45)" />

        {/* Floating Diagnostic Monitor */}
        <g className="cd-float">
          <rect
            x="382"
            y="210"
            width="116"
            height="82"
            rx="12"
            fill="#0B2A35"
            stroke="rgba(232,246,244,0.45)"
            strokeWidth="1.5"
          />
          <path
            d="M402 250C412 232 422 232 430 248C438 232 448 232 458 250C464 260 472 246 478 240"
            stroke="#2DD4BF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="402"
            y1="270"
            x2="476"
            y2="270"
            stroke="rgba(232,246,244,0.45)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Bottom verified clinic summary bar inside visual frame */}
      <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#E8F6F4]">
        <div>
          <span className="block text-[#99F6E4] font-medium mb-0.5">Asad Avenue, Mohammadpur</span>
          <span className="text-white/95 line-clamp-1">{addressLabel}</span>
        </div>
        <div>
          <span className="block text-[#99F6E4] font-medium mb-0.5">Visiting Schedule</span>
          <span className="text-white/95 line-clamp-1">{hoursLabel}</span>
        </div>
      </div>
    </div>
  );
};

export const DoctorPortrait: React.FC<{
  name: string;
  photoUrl: string;
  className?: string;
}> = ({ name, photoUrl, className = 'w-20 h-20' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const cleanName = name.replace(/^Dr\.\s*/i, '').replace(/^ডা\.\s*/, '').trim();
  const parts = cleanName.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : cleanName.slice(0, 2).toUpperCase() || 'DR';

  if (photoUrl && !imgFailed) {
    return (
      <img
        src={photoUrl}
        alt={name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} rounded-2xl object-cover object-center border border-[#159C98]/20 bg-[#E8F6F4] shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${className} rounded-xl bg-gradient-to-br from-[#E8F6F4] via-white to-[#CCFBF1] border border-[#159C98]/30 flex flex-col items-center justify-center text-[#103B4A] shrink-0 select-none transition-transform duration-300 group-hover:scale-105`}
      aria-label={`${name} portrait placeholder`}
    >
      <span className="font-display font-bold text-lg tracking-tight">{initials}</span>
    </div>
  );
};

const PALETTES = [
  {
    bg: 'from-[#0F4C5C] via-[#159C98] to-[#2DD4BF]',
    accent: '#99F6E4',
    soft: 'rgba(255,255,255,0.14)',
  },
  {
    bg: 'from-[#103B4A] via-[#0284C7] to-[#38BDF8]',
    accent: '#BAE6FD',
    soft: 'rgba(255,255,255,0.15)',
  },
  {
    bg: 'from-[#115E59] via-[#14B8A6] to-[#5EEAD4]',
    accent: '#CCFBF1',
    soft: 'rgba(255,255,255,0.14)',
  },
  {
    bg: 'from-[#1E3A5F] via-[#159C98] to-[#34D399]',
    accent: '#A7F3D0',
    soft: 'rgba(255,255,255,0.14)',
  },
];

export const GalleryVisualCard: React.FC<{
  imageUrl: string;
  altText: string;
  category: string;
  index: number;
  animated?: boolean;
}> = ({ imageUrl, altText, category, index, animated = true }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E8F6F4] border border-slate-200 relative group">
        <img
          src={imageUrl}
          alt={altText}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            animated ? 'cd-ken-burns group-hover:scale-110' : ''
          }`}
        />
      </div>
    );
  }

  const icons = [Camera, Stethoscope, ShieldCheck, ScanLine];
  const Icon = icons[index % icons.length];
  const palette = PALETTES[index % PALETTES.length];

  return (
    <div
      className={`aspect-[4/3] w-full rounded-xl bg-gradient-to-br ${palette.bg} border border-white/20 relative overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white group`}
    >
      {/* Animated architectural rings & diagonal shimmer */}
      <svg
        viewBox="0 0 320 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`absolute inset-0 w-full h-full pointer-events-none ${
          animated ? 'cd-ken-burns' : ''
        }`}
        aria-hidden="true"
      >
        <circle cx="52" cy="48" r="44" fill={palette.soft} />
        <circle cx="272" cy="196" r="64" fill={palette.soft} />
        <rect
          x="36"
          y="36"
          width="248"
          height="168"
          rx="18"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`w-14 h-14 rounded-2xl bg-white/95 text-[#103B4A] shadow-md flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 ${
            animated ? 'cd-float' : ''
          }`}
        >
          <Icon className="w-6 h-6 text-[#159C98]" />
        </div>
        <span className="text-sm font-display font-semibold tracking-tight text-white">
          {category}
        </span>
        <span className="text-xs text-white/85 mt-1">
          Clinic photography pending upload
        </span>
      </div>
    </div>
  );
};
