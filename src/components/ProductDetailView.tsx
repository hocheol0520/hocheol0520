import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatKRW,
} from '../data/products';
import { Product, QnaItem, ReviewItem } from '../types/store';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  productReviews: ReviewItem[];
  productQnas: QnaItem[];
  totalReviewCount: number;
  getReviewCountForProduct: (product: Product) => number;
  wishlistIds: string[];
  onBack: () => void;
  onSelectCategory: (category: Product['category']) => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string, quantity: number) => void;
  onBuyNow: (product: Product, color: string, size: string, quantity: number) => void;
  onSubmitReview: (review: Omit<ReviewItem, 'id' | 'date'>) => void;
  onSubmitQna: (qna: Omit<QnaItem, 'id' | 'date' | 'status'>) => void;
}

type DetailTab = 'detail' | 'size' | 'review' | 'qna' | 'shipping';

function getFirstAvailableSize(product: Product): string {
  const soldOut = new Set(product.soldOutSizes ?? []);
  return product.sizes.find((s) => !soldOut.has(s)) ?? product.sizes[0] ?? '';
}

export function ProductDetailView({
  product,
  relatedProducts,
  productReviews,
  productQnas,
  totalReviewCount,
  getReviewCountForProduct,
  wishlistIds,
  onBack,
  onSelectCategory,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSubmitReview,
  onSubmitQna,
}: ProductDetailViewProps) {
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.labelKo ?? '');
  const [selectedSize, setSelectedSize] = useState<string>(() => getFirstAvailableSize(product));
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>('');
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('detail');

  // Review Form State
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revAuthor, setRevAuthor] = useState('');
  const [revSpec, setRevSpec] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revContent, setRevContent] = useState('');
  const [revError, setRevError] = useState('');

  // Q&A Form State
  const [showQnaForm, setShowQnaForm] = useState(false);
  const [qnaType, setQnaType] = useState<QnaItem['type']>('사이즈');
  const [qnaAuthor, setQnaAuthor] = useState('');
  const [qnaTitle, setQnaTitle] = useState('');
  const [qnaQuestion, setQnaQuestion] = useState('');
  const [qnaError, setQnaError] = useState('');

  const colorSelectRef = useRef<HTMLSelectElement>(null);
  const sizeSelectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    setActiveFrameIdx(0);
    setSelectedColor(product.colors[0]?.labelKo ?? '');
    setSelectedSize(getFirstAvailableSize(product));
    setQuantity(1);
    setValidationError('');
    setJustAdded(false);
    setActiveTab('detail');
    setShowReviewForm(false);
    setShowQnaForm(false);
  }, [product]);

  const activeFrame = product.gallery[activeFrameIdx] ?? product.gallery[0];
  const isWishlisted = wishlistIds.includes(product.id);
  const lineTotal = product.price * quantity;
  const selectedColorObj = product.colors.find((c) => c.labelKo === selectedColor);
  const soldOutSizes = new Set(product.soldOutSizes ?? []);

  const validateSelection = (): boolean => {
    if (!selectedColor) {
      setValidationError('컬러 옵션을 선택해 주세요.');
      colorSelectRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      colorSelectRef.current?.focus();
      return false;
    }
    if (!selectedSize) {
      setValidationError('사이즈 옵션을 선택해 주세요.');
      sizeSelectRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      sizeSelectRef.current?.focus();
      return false;
    }
    if (soldOutSizes.has(selectedSize)) {
      setValidationError('선택하신 사이즈는 현재 일시 품절입니다. 다른 사이즈를 선택해 주세요.');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleAddClick = () => {
    if (!validateSelection()) return;
    onAddToCart(product, selectedColor, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNowClick = () => {
    if (!validateSelection()) return;
    onBuyNow(product, selectedColor, selectedSize, quantity);
  };

  const scrollToSection = (tab: DetailTab, elementId: string) => {
    setActiveTab(tab);
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revContent.trim()) {
      setRevError('작성자명과 후기 내용을 입력해 주세요.');
      return;
    }
    onSubmitReview({
      productId: product.id,
      productName: product.name,
      author: revAuthor.trim(),
      rating: revRating,
      optionText: `${selectedColor || product.colors[0]?.labelKo} / ${selectedSize || product.sizes[0]}`,
      bodySpec: revSpec.trim() || '비공개',
      content: revContent.trim(),
    });
    setRevAuthor('');
    setRevSpec('');
    setRevRating(5);
    setRevContent('');
    setRevError('');
    setShowReviewForm(false);
  };

  const handleQnaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!qnaAuthor.trim() || !qnaTitle.trim() || !qnaQuestion.trim()) {
      setQnaError('작성자, 제목, 문의 내용을 모두 입력해 주세요.');
      return;
    }
    onSubmitQna({
      productId: product.id,
      productName: product.name,
      type: qnaType,
      author: qnaAuthor.trim(),
      title: qnaTitle.trim(),
      question: qnaQuestion.trim(),
    });
    setQnaAuthor('');
    setQnaTitle('');
    setQnaQuestion('');
    setQnaError('');
    setShowQnaForm(false);
  };

  return (
    <div className="bg-white pb-24 md:pb-8">
      {/* Breadcrumb & Back Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4 border-b border-neutral-100">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          <span>목록으로</span>
        </button>

        <nav
          aria-label="현재 위치"
          className="flex items-center gap-2 text-xs text-neutral-400 truncate"
        >
          <button
            type="button"
            onClick={onBack}
            className="hover:text-black transition-colors cursor-pointer"
          >
            HOME
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onSelectCategory(product.category)}
            className="hover:text-black transition-colors cursor-pointer"
          >
            {product.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-black truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main Split: Sticky Left Gallery + Sticky Right Contiguous Purchase Module */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="aspect-[3/4] w-full bg-[#F4F4F4] overflow-hidden">
              <ResilientImage
                src={activeFrame.image}
                alt={`${product.name} — ${activeFrame.label}`}
                objectPosition={activeFrame.objectPosition}
                scale={activeFrame.scale}
                priority
                className="w-full h-full object-cover transition-transform duration-300"
              />
            </div>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-neutral-500">{activeFrame.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                {product.gallery.map((frame, index) => {
                  const active = index === activeFrameIdx;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setActiveFrameIdx(index)}
                      className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        active
                          ? 'border-black bg-black text-white font-medium'
                          : 'border-neutral-200 bg-white text-neutral-600 hover:border-black hover:text-black'
                      }`}
                    >
                      {frame.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
              {product.isSameDay && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-black font-medium">오후 2시 이전 당일발송</span>
                </>
              )}
            </div>

            <h1 className="mt-3 text-xl sm:text-[26px] font-semibold text-black tracking-tight leading-snug [text-wrap:balance]">
              {product.name}
            </h1>

            {/* Rating & Review jump link */}
            <button
              type="button"
              onClick={() => scrollToSection('review', 'pdp-reviews')}
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-black cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 text-black" fill="#000000" strokeWidth={1.5} />
              <span className="font-mono tabular-nums font-semibold text-black">
                {product.baseRating.toFixed(1)}
              </span>
              <span className="underline underline-offset-4 font-mono tabular-nums">
                구매후기 {totalReviewCount}건
              </span>
            </button>

            {/* Price & Shipping */}
            <div className="mt-5 pb-6 border-b border-neutral-200">
              <div className="flex items-baseline gap-2.5">
                {product.discountPercent && (
                  <span className="font-mono tabular-nums text-xl font-semibold text-black">
                    {product.discountPercent}%
                  </span>
                )}
                <span className="font-mono tabular-nums text-2xl font-semibold text-black">
                  {formatKRW(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono tabular-nums text-sm text-neutral-400 line-through">
                    {formatKRW(product.originalPrice)}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-neutral-500">
                배송비 {formatKRW(STANDARD_SHIPPING_FEE)} · {formatKRW(FREE_SHIPPING_THRESHOLD)} 이상 무료배송 (CJ대한통운)
              </p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-700">{product.summary}</p>

            {/* Dropdown Option Selectors */}
            <div className="mt-6 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="pdp-color-select"
                    className="text-xs font-medium tracking-[0.06em] text-black"
                  >
                    컬러 (COLOR)
                  </label>
                  {selectedColorObj && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
                      <span
                        style={{ backgroundColor: selectedColorObj.hex }}
                        className="w-2.5 h-2.5 border border-neutral-300"
                      />
                      {selectedColorObj.labelKo}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <select
                    ref={colorSelectRef}
                    id="pdp-color-select"
                    value={selectedColor}
                    onChange={(e) => {
                      setSelectedColor(e.target.value);
                      setValidationError('');
                    }}
                    className="w-full h-12 pl-4 pr-10 bg-white border border-neutral-300 hover:border-black focus:border-black text-sm text-black appearance-none rounded-none cursor-pointer transition-colors"
                  >
                    <option value="">컬러를 선택해 주세요</option>
                    {product.colors.map((color) => (
                      <option key={color.name} value={color.labelKo}>
                        {color.labelKo}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="pdp-size-select"
                    className="text-xs font-medium tracking-[0.06em] text-black"
                  >
                    사이즈 (SIZE)
                  </label>
                  <button
                    type="button"
                    onClick={() => scrollToSection('size', 'pdp-size-guide')}
                    className="text-xs text-neutral-500 hover:text-black underline underline-offset-4 cursor-pointer"
                  >
                    실측 사이즈 표
                  </button>
                </div>
                <div className="relative">
                  <select
                    ref={sizeSelectRef}
                    id="pdp-size-select"
                    value={selectedSize}
                    onChange={(e) => {
                      setSelectedSize(e.target.value);
                      setValidationError('');
                    }}
                    className="w-full h-12 pl-4 pr-10 bg-white border border-neutral-300 hover:border-black focus:border-black text-sm text-black appearance-none rounded-none cursor-pointer transition-colors"
                  >
                    <option value="">[필수] 사이즈를 선택해 주세요</option>
                    {product.sizes.map((size) => {
                      const isSoldOut = soldOutSizes.has(size);
                      return (
                        <option key={size} value={size} disabled={isSoldOut}>
                          {isSoldOut ? `${size} [일시품절]` : size}
                        </option>
                      );
                    })}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {validationError && (
              <p
                role="alert"
                className="mt-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5"
              >
                {validationError}
              </p>
            )}

            {/* Selected Option & Quantity Summary */}
            <div className="mt-6 bg-neutral-50 border border-neutral-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-black truncate">{product.name}</p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {selectedColor || '컬러 미선택'} / {selectedSize || '사이즈 미선택'}
                  </p>
                </div>
                <div className="flex items-center border border-neutral-300 bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="수량 감소"
                    className="w-9 h-9 flex items-center justify-center text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono tabular-nums text-xs font-medium text-black">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="수량 증가"
                    className="w-9 h-9 flex items-center justify-center text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-200 flex items-center justify-between">
                <span className="text-xs text-neutral-600">총 상품금액 ({quantity}개)</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-black">
                  {formatKRW(lineTotal)}
                </span>
              </div>
            </div>

            {/* Purchase CTAs */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddClick}
                className="h-13 px-4 border border-black bg-white text-black hover:bg-neutral-100 text-xs sm:text-[13px] font-semibold tracking-[0.04em] flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.8} />
                    <span>장바구니 담김</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                    <span>장바구니 담기</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNowClick}
                className="h-13 px-4 bg-black text-white hover:bg-neutral-800 text-xs sm:text-[13px] font-semibold tracking-[0.04em] flex items-center justify-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                바로 구매하기
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={isWishlisted}
              className="mt-3 w-full h-11 border border-neutral-200 hover:border-black text-xs text-neutral-700 hover:text-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5" fill={isWishlisted ? '#000000' : 'none'} />
              <span>{isWishlisted ? '관심상품에 저장됨' : '관심상품 저장'}</span>
            </button>

            {/* Quick Spec Table */}
            <dl className="mt-7 pt-6 border-t border-neutral-200 space-y-2.5 text-xs">
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-3 text-neutral-400">소재</dt>
                <dd className="col-span-9 text-neutral-800 leading-relaxed">{product.fabric}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-3 text-neutral-400">핏</dt>
                <dd className="col-span-9 text-neutral-800">{product.fit}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-3 text-neutral-400">제조국</dt>
                <dd className="col-span-9 text-neutral-800">{product.origin}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-3 text-neutral-400">모델 스펙</dt>
                <dd className="col-span-9 text-neutral-800">{product.modelInfo}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-3 text-neutral-400">세탁 안내</dt>
                <dd className="col-span-9 text-neutral-800">{product.care}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Lower Detail Tabs */}
      <div className="mt-20 border-y border-neutral-200 bg-white sticky top-16 z-20">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 flex items-center gap-6 sm:gap-8 overflow-x-auto">
          {(
            [
              { key: 'detail', label: '상품 상세', id: 'pdp-detail-content' },
              { key: 'size', label: '사이즈 표', id: 'pdp-size-guide' },
              { key: 'review', label: `구매후기 (${totalReviewCount})`, id: 'pdp-reviews' },
              { key: 'qna', label: `상품 Q&A (${productQnas.length})`, id: 'pdp-qna' },
              { key: 'shipping', label: '배송/교환 안내', id: 'pdp-shipping-info' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => scrollToSection(item.key, item.id)}
              className={`relative py-4 text-xs sm:text-[13px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === item.key
                  ? 'font-semibold text-black'
                  : 'text-neutral-500 hover:text-black'
              }`}
            >
              {item.label}
              {activeTab === item.key && (
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-black" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Detail Body */}
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
        {/* 1. Detail Content & Images */}
        <section id="pdp-detail-content" className="pt-14 scroll-mt-32">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs tracking-[0.18em] text-neutral-400">PRODUCT DETAIL</p>
            <h2 className="mt-2.5 text-xl sm:text-2xl font-semibold text-black tracking-tight [text-wrap:balance]">
              {product.name}
            </h2>
            <p className="mt-4 text-sm leading-[1.85] text-neutral-700">{product.description}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-neutral-200">
            {product.detailPoints.map((point) => (
              <div key={point.index} className="space-y-2">
                <p className="font-mono text-xs text-neutral-400">{point.index}.</p>
                <h3 className="text-sm font-semibold text-black">{point.title}</h3>
                <p className="text-xs leading-relaxed text-neutral-600">{point.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 space-y-6">
            <figure className="bg-[#F4F4F4] overflow-hidden">
              <div className="aspect-[3/4] max-h-[780px] w-full overflow-hidden">
                <ResilientImage
                  src={product.gallery[0].image}
                  alt={`${product.name} 전체 착용 컷`}
                  objectPosition={product.gallery[0].objectPosition}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-x border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="font-medium text-black">{product.gallery[0].caption}</span>
                <span className="text-neutral-500">{product.modelInfo}</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.gallery.slice(1).map((frame) => (
                <figure key={frame.id} className="bg-[#F4F4F4] overflow-hidden">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <ResilientImage
                      src={frame.image}
                      alt={`${product.name} — ${frame.label}`}
                      objectPosition={frame.objectPosition}
                      scale={frame.scale}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 bg-white border-x border-b border-neutral-200">
                    <p className="text-xs font-semibold text-black">{frame.label}</p>
                    <p className="mt-1 text-xs text-neutral-600 leading-relaxed">{frame.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Size Chart */}
        <section
          id="pdp-size-guide"
          className="mt-20 pt-14 border-t border-neutral-200 scroll-mt-32"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-xs tracking-[0.18em] text-neutral-400">SIZE GUIDE</p>
              <h2 className="mt-1.5 text-xl font-semibold text-black">실측 사이즈 표 (cm)</h2>
            </div>
            <p className="text-xs text-neutral-500">{product.modelInfo}</p>
          </div>

          <div className="overflow-x-auto border-t border-black">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  {product.sizeChart.columns.map((col, idx) => (
                    <th
                      key={col}
                      scope="col"
                      className={`py-3.5 px-4 text-xs font-semibold text-black whitespace-nowrap ${
                        idx > 0 ? 'text-center' : 'text-left'
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.sizeChart.rows.map((row) => (
                  <tr
                    key={row[product.sizeChart.columns[0]]}
                    className="border-b border-neutral-200 hover:bg-neutral-50/60"
                  >
                    {product.sizeChart.columns.map((col, idx) => (
                      <td
                        key={col}
                        className={`py-3.5 px-4 text-xs sm:text-[13px] whitespace-nowrap ${
                          idx === 0
                            ? 'font-medium text-black'
                            : 'text-center font-mono tabular-nums text-neutral-700'
                        }`}
                      >
                        {row[col]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-neutral-500">{product.sizeChart.note}</p>
        </section>

        {/* 3. Product Reviews */}
        <section
          id="pdp-reviews"
          className="mt-20 pt-14 border-t border-neutral-200 scroll-mt-32"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs tracking-[0.18em] text-neutral-400">REVIEW</p>
              <div className="mt-1.5 flex items-baseline gap-3">
                <h2 className="text-xl font-semibold text-black">구매후기</h2>
                <span className="font-mono tabular-nums text-xs text-neutral-500">
                  ★ {product.baseRating.toFixed(1)} · 누적 {totalReviewCount}건
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="px-4 py-2 border border-black text-xs font-medium text-black hover:bg-black hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showReviewForm ? '작성 취소' : '후기 작성하기'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="mb-8 p-5 bg-neutral-50 border border-neutral-200 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="pdp-rev-author" className="block text-xs text-neutral-600 mb-1.5">
                    작성자 *
                  </label>
                  <input
                    id="pdp-rev-author"
                    type="text"
                    value={revAuthor}
                    onChange={(e) => {
                      setRevAuthor(e.target.value);
                      setRevError('');
                    }}
                    placeholder="예: kim***"
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  />
                </div>
                <div>
                  <label htmlFor="pdp-rev-spec" className="block text-xs text-neutral-600 mb-1.5">
                    키 / 몸무게 (선택)
                  </label>
                  <input
                    id="pdp-rev-spec"
                    type="text"
                    value={revSpec}
                    onChange={(e) => setRevSpec(e.target.value)}
                    placeholder="예: 178cm · 69kg"
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  />
                </div>
                <div>
                  <label htmlFor="pdp-rev-rating" className="block text-xs text-neutral-600 mb-1.5">
                    평점
                  </label>
                  <select
                    id="pdp-rev-rating"
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  >
                    <option value={5}>★★★★★ (5점 · 매우 만족)</option>
                    <option value={4}>★★★★☆ (4점 · 만족)</option>
                    <option value={3}>★★★☆☆ (3점 · 보통)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="pdp-rev-content" className="block text-xs text-neutral-600 mb-1.5">
                  착용 후기 *
                </label>
                <textarea
                  id="pdp-rev-content"
                  rows={3}
                  value={revContent}
                  onChange={(e) => {
                    setRevContent(e.target.value);
                    setRevError('');
                  }}
                  placeholder="핏, 원단, 사이즈감 등 솔직한 후기를 남겨주세요."
                  className="w-full p-3 bg-white border border-neutral-300 text-xs text-black"
                />
              </div>

              {revError && (
                <p role="alert" className="text-xs text-red-700">
                  {revError}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-black text-white text-xs font-medium hover:bg-neutral-800 cursor-pointer"
                >
                  후기 등록
                </button>
              </div>
            </form>
          )}

          {productReviews.length === 0 ? (
            <div className="py-10 text-center border-y border-neutral-200 text-xs text-neutral-500">
              최근 등록된 텍스트 후기가 없습니다. 첫 번째 후기를 남겨보세요.
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              {productReviews.map((review) => (
                <li key={review.id} className="py-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-black">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5"
                          fill={i < review.rating ? '#000000' : 'none'}
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <span className="font-mono tabular-nums text-xs text-neutral-400">
                      {review.author} · {review.date}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    옵션: {review.optionText} · 체형: {review.bodySpec}
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-800">
                    {review.content}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 4. Product Q&A */}
        <section id="pdp-qna" className="mt-20 pt-14 border-t border-neutral-200 scroll-mt-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs tracking-[0.18em] text-neutral-400">Q&A</p>
              <h2 className="mt-1.5 text-xl font-semibold text-black">상품 문의</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowQnaForm((prev) => !prev)}
              className="px-4 py-2 border border-black text-xs font-medium text-black hover:bg-black hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showQnaForm ? '작성 취소' : '상품 문의하기'}
            </button>
          </div>

          {showQnaForm && (
            <form
              onSubmit={handleQnaSubmit}
              className="mb-8 p-5 bg-neutral-50 border border-neutral-200 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pdp-qna-type" className="block text-xs text-neutral-600 mb-1.5">
                    문의 유형
                  </label>
                  <select
                    id="pdp-qna-type"
                    value={qnaType}
                    onChange={(e) => setQnaType(e.target.value as QnaItem['type'])}
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  >
                    <option value="사이즈">사이즈</option>
                    <option value="배송">배송</option>
                    <option value="재입고">재입고</option>
                    <option value="상품문의">상품문의</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="pdp-qna-author" className="block text-xs text-neutral-600 mb-1.5">
                    작성자 *
                  </label>
                  <input
                    id="pdp-qna-author"
                    type="text"
                    value={qnaAuthor}
                    onChange={(e) => {
                      setQnaAuthor(e.target.value);
                      setQnaError('');
                    }}
                    placeholder="홍길동"
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pdp-qna-title" className="block text-xs text-neutral-600 mb-1.5">
                  제목 *
                </label>
                <input
                  id="pdp-qna-title"
                  type="text"
                  value={qnaTitle}
                  onChange={(e) => {
                    setQnaTitle(e.target.value);
                    setQnaError('');
                  }}
                  placeholder="문의 제목을 입력해 주세요."
                  className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                />
              </div>

              <div>
                <label htmlFor="pdp-qna-body" className="block text-xs text-neutral-600 mb-1.5">
                  문의 내용 *
                </label>
                <textarea
                  id="pdp-qna-body"
                  rows={3}
                  value={qnaQuestion}
                  onChange={(e) => {
                    setQnaQuestion(e.target.value);
                    setQnaError('');
                  }}
                  placeholder="사이즈·배송 등 궁금하신 점을 남겨주세요."
                  className="w-full p-3 bg-white border border-neutral-300 text-xs text-black"
                />
              </div>

              {qnaError && (
                <p role="alert" className="text-xs text-red-700">
                  {qnaError}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-black text-white text-xs font-medium hover:bg-neutral-800 cursor-pointer"
                >
                  문의 등록
                </button>
              </div>
            </form>
          )}

          {productQnas.length === 0 ? (
            <div className="py-10 text-center border-y border-neutral-200 text-xs text-neutral-500">
              아직 등록된 문의가 없습니다. 사이즈나 배송이 궁금하시면 문의를 남겨주세요.
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              {productQnas.map((qna) => (
                <li key={qna.id} className="py-5 space-y-3 text-xs sm:text-[13px]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[11px] font-semibold ${
                          qna.status === '답변완료' ? 'text-black' : 'text-neutral-400'
                        }`}
                      >
                        {qna.status}
                      </span>
                      <span className="text-neutral-400">[{qna.type}]</span>
                      <span className="font-medium text-black">{qna.title}</span>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-neutral-400 shrink-0">
                      {qna.author} · {qna.date}
                    </span>
                  </div>
                  <p className="text-neutral-700 leading-relaxed">{qna.question}</p>
                  {qna.answer && (
                    <div className="bg-neutral-50 border border-neutral-200 p-4 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-black">A. (주)베리에이션 CS</span>
                        <span className="font-mono tabular-nums text-neutral-400">
                          {qna.answerDate}
                        </span>
                      </div>
                      <p className="text-neutral-700 leading-relaxed">{qna.answer}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 5. Shipping & Return */}
        <section
          id="pdp-shipping-info"
          className="mt-20 pt-14 border-t border-neutral-200 scroll-mt-32"
        >
          <p className="text-xs tracking-[0.18em] text-neutral-400">DELIVERY & RETURN</p>
          <h2 className="mt-1.5 text-xl font-semibold text-black mb-7">배송 및 교환 / 반품 안내</h2>

          <div className="border-t border-black divide-y divide-neutral-200 text-xs sm:text-[13px]">
            <div className="grid grid-cols-1 sm:grid-cols-12 py-4 gap-2">
              <div className="sm:col-span-3 font-medium text-black">배송 안내</div>
              <div className="sm:col-span-9 text-neutral-600 leading-relaxed">
                평일 오후 2시 이전 결제 완료 건에 한해 CJ대한통운으로 당일 출고됩니다. 기본 배송비는{' '}
                <span className="font-mono tabular-nums text-black">
                  {formatKRW(STANDARD_SHIPPING_FEE)}
                </span>
                이며,{' '}
                <span className="font-mono tabular-nums text-black">
                  {formatKRW(FREE_SHIPPING_THRESHOLD)}
                </span>{' '}
                이상 구매 시 무료배송이 적용됩니다.
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 py-4 gap-2">
              <div className="sm:col-span-3 font-medium text-black">교환 / 반품 안내</div>
              <div className="sm:col-span-9 text-neutral-600 leading-relaxed">
                상품 수령 후 7일 이내 미착용 및 택(Tag) 미훼손 상태에 한해 교환 및 반품이 가능합니다.
                단순 변심 시 왕복 배송비 6,000원이 발생하며, 불량 및 오배송의 경우 (주)베리에이션에서
                전액 부담합니다.
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 py-4 gap-2">
              <div className="sm:col-span-3 font-medium text-black">고객센터 문의</div>
              <div className="sm:col-span-9 text-neutral-600 leading-relaxed">
                전화: <span className="font-mono tabular-nums text-black">010-8161-8138</span> · 이메일:{' '}
                <span className="text-black">noranpeach@naver.com</span> (평일 10:00 – 18:00)
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Related Styling Items */}
      {relatedProducts.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 mt-24 pt-14 border-t border-neutral-200">
          <div className="mb-8">
            <p className="text-xs tracking-[0.18em] text-neutral-400">WITH ITEM</p>
            <h2 className="mt-1.5 text-lg sm:text-xl font-semibold text-black">
              함께 코디하기 좋은 상품
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                reviewCount={getReviewCountForProduct(item)}
                isWishlisted={wishlistIds.includes(item.id)}
                onSelect={onSelectProduct}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Purchase Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-neutral-200 px-4 py-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleAddClick}
          className="flex-1 h-11 border border-black bg-white text-black text-xs font-semibold whitespace-nowrap"
        >
          장바구니 담기
        </button>
        <button
          type="button"
          onClick={handleBuyNowClick}
          className="flex-1 h-11 bg-black text-white text-xs font-semibold whitespace-nowrap"
        >
          바로 구매 · {formatKRW(lineTotal)}
        </button>
      </div>
    </div>
  );
}
