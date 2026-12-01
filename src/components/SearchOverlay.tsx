import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatKRW } from '../data/products';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SearchOverlayProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

const SUGGESTED_KEYWORDS = ['코트', '블루종', '셔츠', '슬랙스', '벨트'];

export function SearchOverlay({
  isOpen,
  products,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.englishName.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.summary.toLowerCase().includes(trimmed)
      )
    : products;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="상품 검색"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full bg-white border-b border-neutral-200 max-h-[85vh] overflow-y-auto">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-6 sm:py-8">
          {/* Input Bar */}
          <div className="flex items-center gap-3 border-b border-black pb-3">
            <Search className="w-5 h-5 text-black shrink-0" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="상품명 또는 카테고리를 검색하세요 (예: 코트, 셔츠, 슬랙스)"
              className="flex-1 text-base sm:text-lg text-black placeholder:text-neutral-400 focus:outline-none bg-transparent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs text-neutral-500 hover:text-black px-2 py-1 cursor-pointer"
              >
                지우기
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="검색 닫기"
              className="p-1.5 text-black hover:text-neutral-500 cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Quick Keywords */}
          <div className="mt-4 flex items-center gap-3 flex-wrap text-xs">
            <span className="text-neutral-400">추천 검색어</span>
            {SUGGESTED_KEYWORDS.map((keyword) => (
              <button
                key={keyword}
                type="button"
                onClick={() => setQuery(keyword)}
                className={`transition-colors cursor-pointer ${
                  query === keyword
                    ? 'text-black font-semibold underline underline-offset-4'
                    : 'text-neutral-600 hover:text-black'
                }`}
              >
                {keyword}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mt-8">
            <p className="text-xs text-neutral-500 mb-4">
              {trimmed
                ? `'${query}' 검색 결과 (${filtered.length}건)`
                : `전체 컬렉션 (${filtered.length}개)`}
            </p>

            {filtered.length === 0 ? (
              <div className="py-12 text-center border-t border-neutral-100">
                <p className="text-sm text-black font-medium">일치하는 상품이 없습니다.</p>
                <p className="mt-1 text-xs text-neutral-500">
                  다른 키워드로 검색해 보세요.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {filtered.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[3/4] bg-[#F4F4F4] overflow-hidden">
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        objectPosition="center 22%"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2.5 text-[11px] tracking-[0.1em] text-neutral-400">
                      {product.category}
                    </p>
                    <p className="mt-1 text-xs font-medium text-black line-clamp-2 group-hover:underline underline-offset-4">
                      {product.name}
                    </p>
                    <p className="mt-1 font-mono tabular-nums text-xs text-neutral-800">
                      {formatKRW(product.price)}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
