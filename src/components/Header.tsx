import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import { ActiveView, Category } from '../types/store';

const CATEGORIES: Category[] = ['ALL', 'OUTER', 'TOP', 'BOTTOM', 'ACC'];

interface HeaderProps {
  activeView: ActiveView;
  activeCategory: Category;
  cartCount: number;
  onSelectCategory: (category: Category) => void;
  onOpenCommunity: () => void;
  onGoHome: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenMyPage: () => void;
}

export function Header({
  activeView,
  activeCategory,
  cartCount,
  onSelectCategory,
  onOpenCommunity,
  onGoHome,
  onOpenSearch,
  onOpenCart,
  onOpenMyPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category: Category) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
  };

  const handleCommunityClick = () => {
    onOpenCommunity();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '카테고리 메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden -ml-2 p-2.5 text-black hover:text-neutral-600 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              onGoHome();
              setMobileMenuOpen(false);
            }}
            className="text-lg sm:text-xl font-bold tracking-[0.22em] text-black hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            VARIATION
          </button>
        </div>

        {/* Zone 2: Clean Single-Line Category & Community Links */}
        <nav aria-label="메인 메뉴" className="hidden md:flex items-center gap-7 lg:gap-8">
          {CATEGORIES.map((category) => {
            const isActive = activeView === 'store' && activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className={`relative py-2 text-[13px] tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'font-semibold text-black'
                    : 'font-normal text-neutral-500 hover:text-black'
                }`}
              >
                {category}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-black"
                  />
                )}
              </button>
            );
          })}

          <span aria-hidden="true" className="h-3 w-[1px] bg-neutral-200" />

          <button
            type="button"
            onClick={handleCommunityClick}
            className={`relative py-2 text-[13px] tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'community'
                ? 'font-semibold text-black'
                : 'font-normal text-neutral-500 hover:text-black'
            }`}
          >
            COMMUNITY
            {activeView === 'community' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-black"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Utility Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="상품 검색"
            className="p-2.5 text-black hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`장바구니 (${cartCount}개)`}
            className="relative p-2.5 text-black hover:text-neutral-500 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            <span
              className={`font-mono tabular-nums text-[12px] leading-none ${
                cartCount > 0 ? 'font-semibold text-black' : 'text-neutral-400'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMyPage}
            aria-label="마이페이지"
            className="p-2.5 text-black hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden border-t border-neutral-200 bg-white px-4 py-3"
        >
          <div className="flex flex-col">
            {CATEGORIES.map((category) => {
              const isActive = activeView === 'store' && activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`flex items-center justify-between py-3 px-2 text-left text-sm tracking-[0.12em] border-b border-neutral-100 ${
                    isActive ? 'font-semibold text-black' : 'text-neutral-600'
                  }`}
                >
                  <span>{category}</span>
                  {isActive && <span className="text-xs text-neutral-400">선택됨</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleCommunityClick}
              className={`flex items-center justify-between py-3 px-2 text-left text-sm tracking-[0.12em] ${
                activeView === 'community' ? 'font-semibold text-black' : 'text-neutral-600'
              }`}
            >
              <span>COMMUNITY (공지 · 리뷰 · Q&A)</span>
              {activeView === 'community' && (
                <span className="text-xs text-neutral-400">선택됨</span>
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
