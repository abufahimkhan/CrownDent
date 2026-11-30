import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';
import type { GalleryItem, Language } from '../types/clinic.ts';
import { tText } from '../i18n/uiCopy.ts';
import { GalleryVisualCard } from './ClinicArtwork.tsx';

interface AnimatedClinicGalleryProps {
  items: GalleryItem[];
  lang: Language;
  showFilterAndMarquee?: boolean;
}

export const AnimatedClinicGallery: React.FC<AnimatedClinicGalleryProps> = ({
  items,
  lang,
  showFilterAndMarquee = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of items) {
      map[item.category.en] = tText(item.category, lang);
    }
    return Object.entries(map);
  }, [items, lang]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return items;
    return items.filter((item) => item.category.en === selectedCategory);
  }, [items, selectedCategory]);

  const safeIndex = filtered.length > 0 ? activeIndex % filtered.length : 0;
  const activeItem = filtered[safeIndex] || items[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      if (event.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % filtered.length);
      if (event.key === 'Tab') {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button');
        if (!buttons?.length) return;
        if (event.shiftKey && document.activeElement === buttons[0]) {
          event.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === buttons[buttons.length - 1]) {
          event.preventDefault();
          buttons[0].focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, filtered.length]);

  useEffect(() => {
    if (!isPlaying || lightboxOpen || filtered.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, lightboxOpen, filtered.length]);

  if (!activeItem) {
    return null;
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % filtered.length);
  };

  const marqueeItems = [...items, ...items];

  return (
    <div className="space-y-8">
      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 bg-[#0B2A35]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={tText(activeItem.title, lang)}
          onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = event.changedTouches[0]?.clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) < 50) return;
            setActiveIndex((prev) => (prev + (delta < 0 ? 1 : filtered.length - 1)) % filtered.length);
          }}
        >
          <div className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl cd-slide-fade">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-medium text-[#159C98]">
                  {tText(activeItem.category, lang)}
                </span>
                <h3 className="font-display font-semibold text-base text-[#103B4A]">
                  {tText(activeItem.title, lang)}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-[#103B4A]"
                aria-label="Close expanded view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F8FAFC]">
              <GalleryVisualCard
                imageUrl={activeItem.imageUrl}
                altText={tText(activeItem.altText, lang)}
                category={tText(activeItem.category, lang)}
                index={safeIndex}
              />
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-4 text-sm text-slate-600">
              <p>{tText(activeItem.caption, lang)}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category filter bar */}
      {showFilterAndMarquee && categories.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setActiveIndex(0);
              }}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-white text-[#103B4A] shadow-xs'
                  : 'text-slate-600 hover:text-[#103B4A]'
              }`}
            >
              {lang === 'bn' ? 'সকল ছবি ও কক্ষ' : 'All Clinic Spaces'}
            </button>
            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedCategory(key);
                  setActiveIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === key
                    ? 'bg-white text-[#103B4A] shadow-xs'
                    : 'text-slate-600 hover:text-[#103B4A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#103B4A] hover:border-[#159C98] transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying
                ? lang === 'bn'
                  ? 'বিরতি দিন'
                  : 'Pause Tour'
                : lang === 'bn'
                ? 'চালু করুন'
                : 'Play Tour'}
            </button>
          </div>
        </div>
      )}

      {/* Animated Spotlight Stage */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div key={activeItem.id} className="lg:col-span-7 p-4 md:p-5 bg-[#F8FAFC] cd-slide-fade">
            <div className="relative">
              <GalleryVisualCard
                imageUrl={activeItem.imageUrl}
                altText={tText(activeItem.altText, lang)}
                category={tText(activeItem.category, lang)}
                index={safeIndex}
                animated
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#103B4A] text-xs font-semibold border border-slate-200 shadow-xs hover:bg-[#103B4A] hover:text-white transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'বড় করে দেখুন' : 'Expand'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-white">
            <div key={`${activeItem.id}-text`} className="space-y-3 cd-slide-fade">
              <div className="flex items-center justify-between text-xs text-[#159C98] font-semibold">
                <span>{tText(activeItem.category, lang)}</span>
                <span className="tabular-nums text-slate-500">
                  0{safeIndex + 1} / 0{filtered.length}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-[#103B4A] text-balance">
                {tText(activeItem.title, lang)}
              </h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                {tText(activeItem.caption, lang)}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 space-y-4">
              {/* Animated dot progress selectors */}
              <div className="flex items-center gap-2">
                {filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${tText(item.title, lang)}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === safeIndex
                        ? 'w-8 bg-[#159C98]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-300 text-[#103B4A] hover:bg-[#E8F6F4] hover:border-[#159C98] transition-colors"
                    aria-label="Previous clinic view"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-300 text-[#103B4A] hover:bg-[#E8F6F4] hover:border-[#159C98] transition-colors"
                    aria-label="Next clinic view"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {!showFilterAndMarquee && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B4A] hover:text-[#159C98]"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying
                      ? lang === 'bn'
                        ? 'বিরতি'
                        : 'Pause'
                      : lang === 'bn'
                      ? 'চালু'
                      : 'Autoplay'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Thumbnail Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((item, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left rounded-xl border p-3 bg-white cd-card-interactive transition-all ${
                isActive
                  ? 'border-[#159C98] ring-2 ring-[#159C98]/25'
                  : 'border-slate-200 hover:border-[#159C98]/50'
              }`}
            >
              <GalleryVisualCard
                imageUrl={item.imageUrl}
                altText={tText(item.altText, lang)}
                category={tText(item.category, lang)}
                index={idx}
                animated={isActive}
              />
              <div className="mt-3 px-1">
                <p className="text-xs font-medium text-[#159C98]">{tText(item.category, lang)}</p>
                <h4 className="font-display font-semibold text-sm text-[#103B4A] mt-0.5 line-clamp-1">
                  {tText(item.title, lang)}
                </h4>
              </div>
            </button>
          );
        })}
      </div>

      {/* Continuous Animated Marquee Filmstrip on full Gallery Page */}
      {showFilterAndMarquee && items.length >= 2 && (
        <div className="pt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold text-sm text-[#103B4A]">
              {lang === 'bn'
                ? 'চলমান ক্লিনিক প্রদর্শনী (মাউস রাখলে থামবে)'
                : 'Continuous Clinic Showcase (Hover to Pause)'}
            </h3>
          </div>
          <div className="cd-marquee-container overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-[#E8F6F4] via-white to-[#E0F2FE] py-5">
            <div className="cd-marquee-track gap-5 px-3">
              {marqueeItems.map((item, idx) => (
                <div
                  key={`${item.id}-mq-${idx}`}
                  onClick={() => {
                    const targetIdx = filtered.findIndex((f) => f.id === item.id);
                    if (targetIdx >= 0) setActiveIndex(targetIdx);
                  }}
                  className="w-64 shrink-0 rounded-xl bg-white border border-slate-200 p-3 cursor-pointer cd-card-interactive"
                >
                  <GalleryVisualCard
                    imageUrl={item.imageUrl}
                    altText={tText(item.altText, lang)}
                    category={tText(item.category, lang)}
                    index={idx % items.length}
                    animated={false}
                  />
                  <p className="font-display font-semibold text-xs text-[#103B4A] mt-2.5 truncate">
                    {tText(item.title, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
