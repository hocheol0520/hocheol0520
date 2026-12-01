import { ArrowDownRight } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroBannerProps {
  onExplore: () => void;
}

export function HeroBanner({ onExplore }: HeroBannerProps) {
  return (
    <section
      aria-label="베리에이션 메인 캠페인"
      className="relative w-full bg-neutral-100 overflow-hidden border-b border-neutral-200"
    >
      <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[76vh] max-h-[820px]">
        <ResilientImage
          src={HERO_BANNER_IMAGE}
          alt="베리에이션 미니멀 블랙 울 코트와 화이트 셔츠 스타일링 캠페인"
          objectPosition="72% 22%"
          priority
          className="w-full h-full object-cover"
        />

        {/* Measured Contrast Scrim for WCAG AA Legibility over Concrete Shadows */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent sm:from-white/88 sm:via-white/40 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent sm:hidden"
        />

        {/* Editorial Typography Content */}
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-5 sm:px-8 flex flex-col justify-end sm:justify-center pb-12 sm:pb-0">
          <div className="max-w-lg">
            <p className="text-xs sm:text-[13px] tracking-[0.2em] text-neutral-700 font-medium mb-4">
              VARIATION · 2026 MONOCHROME ARCHIVE
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-black leading-[1.18] [text-wrap:balance]">
              군더더기 없는 실루엣,
              <br />
              절제된 무채색의 변주.
            </h1>
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-neutral-700 max-w-md">
              화이트와 블랙의 명료한 대비 속에서 완성되는 현대 남성의 데일리 테일러링.
              소재의 밀도와 선의 균형에 집중한 베리에이션의 컬렉션을 만나보세요.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2.5 bg-black text-white px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.12em] hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>컬렉션 살펴보기</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
