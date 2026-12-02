import React, { useEffect, useState } from 'react';
import { MapPin, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  { src: '/assets/clinic/gallery/hero-case-01.jpeg', alt: 'Patient smile and orthodontic braces treatment' },
  { src: '/assets/clinic/gallery/hero-case-02.jpeg', alt: 'CrownDent dental team performing a procedure' },
  { src: '/assets/clinic/gallery/hero-case-03.jpeg', alt: 'Smile transformation before and after treatment' },
  { src: '/assets/clinic/gallery/hero-case-04.jpeg', alt: 'Dental treatment progress from before to after' },
  { src: '/assets/clinic/gallery/hero-case-05.jpeg', alt: 'Patient smile and orthodontic treatment results' },
];

export const HeroDentalPhoto: React.FC<{ addressLabel: string; hoursLabel: string; mapsUrl: string }> = ({ addressLabel, hoursLabel, mapsUrl }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="cd-hero-photo relative h-full min-h-[460px] sm:min-h-[500px] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-[0_30px_75px_-30px_rgba(10,63,79,.45)]">
      <div
        className="cd-hero-carousel-track absolute inset-y-0 left-0 w-[500%]"
        style={{ transform: `translateX(-${activeSlide * 20}%)` }}
        role="region"
        aria-label="CrownDent patient care and smile gallery"
        aria-roledescription="carousel"
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            className="cd-hero-carousel-slide"
            key={slide.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
            aria-hidden={activeSlide !== index}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              fetchPriority={index === 0 ? 'high' : undefined}
              draggable={false}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#092d3d]/95 via-[#092d3d]/55 to-transparent" />
      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3.5 py-2 text-xs font-bold text-[#0e5861] backdrop-blur-md shadow-sm">
        <Sparkles className="h-4 w-4 text-[#0baba2]" /> Real care, real smiles
      </div>
      <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-white">
        <p className="inline-flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4 shrink-0 text-[#77e8d7]" /> CrownDent Dental Care</p>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs text-white/85 hover:underline">{addressLabel}</a>
        <p className="mt-2 text-xs text-[#9df1e5] line-clamp-1">{hoursLabel}</p>
      </div>
    </div>
  );
};
