import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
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
  const [viewerOpen, setViewerOpen] = useState(false);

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
    if (!isPlaying || viewerOpen || filtered.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, viewerOpen, filtered.length]);

  useEffect(() => {
    if (!viewerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setViewerOpen(false);
      if (event.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      if (event.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % filtered.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [viewerOpen, filtered.length]);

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
            <button type="button" onClick={() => setViewerOpen(true)} aria-label={`View full image: ${tText(activeItem.title, lang)}`} className="relative block w-full text-left group">
              <GalleryVisualCard
                imageUrl={activeItem.imageUrl}
                altText={tText(activeItem.altText, lang)}
                category={tText(activeItem.category, lang)}
                index={safeIndex}
                animated
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#103B4A]/90 px-3 py-2 text-xs font-semibold text-white"><Expand className="h-4 w-4" /> {lang === 'bn' ? 'বড় করে দেখুন' : 'View full image'}</span>
            </button>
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
              onClick={() => { setActiveIndex(idx); setViewerOpen(true); }}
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
                <h4 className="font-display font-semibold text-sm text-[#103B4A] mt-0.5 line-clamp-1">
                  {tText(item.title, lang)}
                </h4>
              </div>
            </button>
          );
        })}
      </div>

      {viewerOpen && (
        <div role="dialog" aria-modal="true" aria-label={tText(activeItem.title, lang)} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#061a24]/95 p-4 sm:p-8" onClick={() => setViewerOpen(false)}>
          <button type="button" aria-label="Close image viewer" onClick={() => setViewerOpen(false)} className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"><X className="h-5 w-5" /></button>
          <div className="flex w-full max-w-6xl items-center justify-center gap-2 sm:gap-5" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Previous image" onClick={goPrev} className="shrink-0 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 sm:p-3"><ChevronLeft className="h-5 w-5" /></button>
            <img src={activeItem.imageUrl} alt={tText(activeItem.altText, lang)} className="max-h-[76dvh] min-w-0 max-w-full rounded-xl object-contain" />
            <button type="button" aria-label="Next image" onClick={goNext} className="shrink-0 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 sm:p-3"><ChevronRight className="h-5 w-5" /></button>
          </div>
          <div className="mt-4 text-center text-white" onClick={(event) => event.stopPropagation()}>
            <p className="font-semibold">{tText(activeItem.title, lang)} <span className="ml-2 text-sm text-white/65">{safeIndex + 1} / {filtered.length}</span></p>
            <p className="mt-1 max-w-xl text-sm text-white/75">{tText(activeItem.caption, lang)}</p>
          </div>
        </div>
      )}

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
