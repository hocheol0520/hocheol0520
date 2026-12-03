import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LOOKBOOK_SLIDES } from '../data/products';
import { Category } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface HeroBannerProps {
  onSelectCategory: (category: Category) => void;
}

export function HeroBanner({ onSelectCategory }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slideCount = LOOKBOOK_SLIDES.length;
  const activeSlide = LOOKBOOK_SLIDES[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, slideCount]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  return (
    <section
      aria-label="시즌 룩북 배너"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full bg-[#F5F5F5] border-b border-neutral-200"
    >
      <div className="max-w-[1440px] mx-auto px-0 sm:px-8 sm:py-6">
        <div className="relative w-full h-[400px] sm:h-[470px] lg:h-[540px] overflow-hidden bg-[#EFEFEF]">
          {/* Active Slide Image */}
          <ResilientImage
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.title}
            objectPosition={activeSlide.objectPosition}
            priority
            className="w-full h-full object-cover transition-opacity duration-300"
          />

          {/* Subtle Bottom Scrim for Clean Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
          />

          {/* Bottom-Left Compact Editorial Caption (Real Korean Menswear Store Style) */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="text-white max-w-xl">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.18em] text-white/85">
                {activeSlide.kicker}
              </p>
              <h1 className="mt-2 text-xl sm:text-3xl font-semibold tracking-tight leading-snug [text-wrap:balance]">
                {activeSlide.title}
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85">
                {activeSlide.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onSelectCategory(activeSlide.targetCategory)}
                className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 text-xs font-semibold tracking-[0.06em] hover:bg-neutral-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Left / Right Slide Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="이전 배너"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center bg-white/80 hover:bg-white text-black transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="다음 배너"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center bg-white/80 hover:bg-white text-black transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
          </button>

          {/* Top-Right Minimal Slide Counter & Progress Dots */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-3 bg-black/55 backdrop-blur-xs px-3 py-1.5 text-white">
            <span className="font-mono tabular-nums text-[11px] tracking-wider">
              {String(activeIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              {LOOKBOOK_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${idx + 1}번 배너 보기`}
                  className={`h-1 transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-5 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
