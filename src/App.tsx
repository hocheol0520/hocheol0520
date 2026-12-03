import { ArrowRight, Star } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CommunityView } from './components/CommunityView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { MyPageDrawer } from './components/MyPageDrawer';
import { PolicyModal } from './components/PolicyModal';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { SearchOverlay } from './components/SearchOverlay';
import { INITIAL_NOTICES, INITIAL_QNAS, INITIAL_REVIEWS } from './data/community';
import { PRODUCTS } from './data/products';
import {
  ActiveView,
  CartItem,
  Category,
  CommunityTab,
  OrderRecord,
  PolicyType,
  Product,
  QnaItem,
  ReviewItem,
} from './types/store';

const STORAGE_KEYS = {
  CART: 'variation_store_cart_v1',
  WISHLIST: 'variation_store_wishlist_v1',
  ORDERS: 'variation_store_orders_v1',
  USER_REVIEWS: 'variation_store_user_reviews_v2',
  USER_QNAS: 'variation_store_user_qnas_v2',
} as const;

type SortMode = 'featured' | 'popular' | 'newest' | 'price_asc' | 'price_desc';

const CATEGORY_TABS: Category[] = ['ALL', 'OUTER', 'TOP', 'BOTTOM', 'ACC'];
const ITEMS_PER_PAGE = 16;

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getTodayFormatted(): string {
  const now = new Date();
  return `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function getInitialUrlState(): {
  view: ActiveView;
  category: Category;
  productId: string | null;
  communityTab: CommunityTab;
} {
  try {
    const params = new URLSearchParams(window.location.search);
    const productParam = params.get('product');
    if (productParam && PRODUCTS.some((p) => p.id === productParam)) {
      return { view: 'product', category: 'ALL', productId: productParam, communityTab: 'notice' };
    }
    const viewParam = params.get('view');
    if (viewParam === 'community') {
      const tabParam = params.get('tab') as CommunityTab | null;
      const validTab: CommunityTab =
        tabParam && ['notice', 'review', 'qna'].includes(tabParam) ? tabParam : 'notice';
      return { view: 'community', category: 'ALL', productId: null, communityTab: validTab };
    }
    const categoryParam = params.get('category') as Category | null;
    const validCategory: Category =
      categoryParam && CATEGORY_TABS.includes(categoryParam) ? categoryParam : 'ALL';
    return { view: 'store', category: validCategory, productId: null, communityTab: 'notice' };
  } catch {
    return { view: 'store', category: 'ALL', productId: null, communityTab: 'notice' };
  }
}

export default function App() {
  const initialUrl = useMemo(() => getInitialUrlState(), []);
  const [activeView, setActiveView] = useState<ActiveView>(initialUrl.view);
  const [activeCategory, setActiveCategory] = useState<Category>(initialUrl.category);
  const [communityTab, setCommunityTab] = useState<CommunityTab>(initialUrl.communityTab);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(initialUrl.productId);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [page, setPage] = useState<number>(1);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, [])
  );
  const [userReviews, setUserReviews] = useState<ReviewItem[]>(() =>
    loadFromStorage<ReviewItem[]>(STORAGE_KEYS.USER_REVIEWS, [])
  );
  const [userQnas, setUserQnas] = useState<QnaItem[]>(() =>
    loadFromStorage<QnaItem[]>(STORAGE_KEYS.USER_QNAS, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[] | null>(null);
  const [checkoutSource, setCheckoutSource] = useState<'cart' | 'direct'>('cart');

  const collectionRef = useRef<HTMLElement>(null);

  const allReviews = useMemo(() => [...userReviews, ...INITIAL_REVIEWS], [userReviews]);
  const allQnas = useMemo(() => [...userQnas, ...INITIAL_QNAS], [userQnas]);

  // Browser back/forward sync
  useEffect(() => {
    const handlePopState = () => {
      const next = getInitialUrlState();
      setActiveView(next.view);
      setActiveCategory(next.category);
      setSelectedProductId(next.productId);
      setCommunityTab(next.communityTab);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Push URL query params cleanly
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (activeView === 'product' && selectedProductId) {
        params.set('product', selectedProductId);
      } else if (activeView === 'community') {
        params.set('view', 'community');
        if (communityTab !== 'notice') params.set('tab', communityTab);
      } else if (activeCategory !== 'ALL') {
        params.set('category', activeCategory);
      }
      const query = params.toString();
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}`;
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
    } catch {
      // ignore history errors in sandboxed iframes
    }
  }, [activeView, activeCategory, selectedProductId, communityTab]);

  // Persistence effects
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.USER_REVIEWS, JSON.stringify(userReviews));
    } catch {
      // ignore
    }
  }, [userReviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.USER_QNAS, JSON.stringify(userQnas));
    } catch {
      // ignore
    }
  }, [userQnas]);

  // Reset pagination when category or sort changes
  useEffect(() => {
    setPage(1);
  }, [activeCategory, sortMode]);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? null,
    [selectedProductId]
  );

  // Dynamic document title & canonical URL
  useEffect(() => {
    const baseTitle = 'VARIATION (베리에이션) — 모던 미니멀 남성 의류 공식 온라인 스토어';
    if (activeView === 'product' && selectedProduct) {
      document.title = `${selectedProduct.name} | VARIATION`;
    } else if (activeView === 'community') {
      document.title = 'COMMUNITY | VARIATION (베리에이션)';
    } else if (activeCategory !== 'ALL') {
      document.title = `${activeCategory} | VARIATION (베리에이션)`;
    } else {
      document.title = baseTitle;
    }

    const canonicalUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, [activeView, activeCategory, selectedProduct]);

  const getReviewCountForProduct = (product: Product): number => {
    const addedCount = userReviews.filter((r) => r.productId === product.id).length;
    return product.baseReviewCount + addedCount;
  };

  const weeklyBestProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isBest).slice(0, 8),
    []
  );

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'ALL'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortMode === 'popular') {
      return [...base].sort((a, b) => getReviewCountForProduct(b) - getReviewCountForProduct(a));
    }
    if (sortMode === 'newest') {
      return [...base].sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
    }
    if (sortMode === 'price_asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price_desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortMode, userReviews]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, page]);

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const differentCat = PRODUCTS.filter((p) => p.category !== selectedProduct.category);
    const sameCat = PRODUCTS.filter(
      (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
    );
    return [...differentCat.slice(0, 3), ...sameCat.slice(0, 1)].slice(0, 4);
  }, [selectedProduct]);

  const productReviews = useMemo(
    () => (selectedProduct ? allReviews.filter((r) => r.productId === selectedProduct.id) : []),
    [selectedProduct, allReviews]
  );

  const productQnas = useMemo(
    () => (selectedProduct ? allQnas.filter((q) => q.productId === selectedProduct.id) : []),
    [selectedProduct, allQnas]
  );

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleGoHome = () => {
    setActiveView('store');
    setSelectedProductId(null);
    setActiveCategory('ALL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: Category) => {
    const wasOtherView = activeView !== 'store';
    setActiveView('store');
    setSelectedProductId(null);
    setActiveCategory(category);

    if (wasOtherView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (category !== 'ALL' && collectionRef.current) {
      window.setTimeout(() => {
        collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 30);
    }
  };

  const handleOpenCommunityTab = (tab: CommunityTab) => {
    setActiveView('community');
    setSelectedProductId(null);
    setCommunityTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setActiveView('product');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) handleSelectProduct(found);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    color: string,
    size: string,
    quantity: number
  ) => {
    const key = `${product.id}__${color}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          price: product.price,
          color,
          size,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (
    product: Product,
    color: string,
    size: string,
    quantity: number
  ) => {
    const directItem: CartItem = {
      key: `${product.id}__${color}__${size}`,
      productId: product.id,
      name: product.name,
      category: product.category,
      image: product.image,
      price: product.price,
      color,
      size,
      quantity,
    };
    setCheckoutSource('direct');
    setCheckoutItems([directItem]);
  };

  const handleUpdateCartQuantity = (key: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(20, nextQuantity) } : item
      )
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleProceedCartCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setCheckoutSource('cart');
    setCheckoutItems([...cart]);
  };

  const handleCompleteOrder = (newOrder: OrderRecord) => {
    setOrders((prev) => [newOrder, ...prev]);
    if (checkoutSource === 'cart') {
      setCart([]);
    }
  };

  const handleSubmitReview = (review: Omit<ReviewItem, 'id' | 'date'>) => {
    const newItem: ReviewItem = {
      ...review,
      id: `user-rev-${Date.now()}`,
      date: getTodayFormatted(),
    };
    setUserReviews((prev) => [newItem, ...prev]);
  };

  const handleSubmitQna = (qna: Omit<QnaItem, 'id' | 'date' | 'status'>) => {
    const newItem: QnaItem = {
      ...qna,
      id: `user-qna-${Date.now()}`,
      date: getTodayFormatted(),
      status: '답변대기',
    };
    setUserQnas((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Header
        activeView={activeView}
        activeCategory={activeCategory}
        cartCount={totalCartCount}
        onSelectCategory={handleSelectCategory}
        onOpenCommunity={() => handleOpenCommunityTab('notice')}
        onGoHome={handleGoHome}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMyPage={() => setIsMyPageOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'product' && selectedProduct ? (
          <ProductDetailView
            product={selectedProduct}
            relatedProducts={relatedProducts}
            productReviews={productReviews}
            productQnas={productQnas}
            totalReviewCount={getReviewCountForProduct(selectedProduct)}
            getReviewCountForProduct={getReviewCountForProduct}
            wishlistIds={wishlistIds}
            onBack={() => {
              setSelectedProductId(null);
              setActiveView('store');
            }}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={handleSelectProduct}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSubmitReview={handleSubmitReview}
            onSubmitQna={handleSubmitQna}
          />
        ) : activeView === 'community' ? (
          <CommunityView
            activeTab={communityTab}
            notices={INITIAL_NOTICES}
            reviews={allReviews}
            qnas={allQnas}
            products={PRODUCTS}
            onChangeTab={setCommunityTab}
            onSelectProductById={handleSelectProductById}
            onSubmitQna={handleSubmitQna}
          />
        ) : (
          <>
            <HeroBanner onSelectCategory={handleSelectCategory} />

            {/* Section 1: WEEKLY BEST (Only on ALL homepage view) */}
            {activeCategory === 'ALL' && (
              <section
                aria-label="주간 베스트 상품"
                className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 sm:pt-16"
              >
                <div className="flex items-end justify-between pb-5 border-b border-neutral-200">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-neutral-400">
                      WEEKLY BEST
                    </p>
                    <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-black">
                      베스트 아이템
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSortMode('popular');
                      collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>인기순 전체보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
                  {weeklyBestProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      reviewCount={getReviewCountForProduct(product)}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onSelect={handleSelectProduct}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Section 2: Full / Category Product Grid (20 items with filter, sort, pagination) */}
            <section
              ref={collectionRef}
              aria-label="전체 상품 목록"
              className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 scroll-mt-16"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-neutral-200">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-neutral-400">
                    {activeCategory === 'ALL' ? 'ALL PRODUCTS' : `CATEGORY · ${activeCategory}`}
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-2.5">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-black">
                      {activeCategory === 'ALL' ? '전체 상품' : activeCategory}
                    </h2>
                    <span className="font-mono tabular-nums text-xs text-neutral-500">
                      총 {filteredProducts.length}개
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
                  <div
                    role="tablist"
                    aria-label="카테고리 필터"
                    className="flex items-center gap-1 overflow-x-auto"
                  >
                    {CATEGORY_TABS.map((cat) => {
                      const active = activeCategory === cat;
                      const catCount =
                        cat === 'ALL'
                          ? PRODUCTS.length
                          : PRODUCTS.filter((p) => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCategory(cat)}
                          className={`px-3 py-2 text-xs tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-black text-white font-medium'
                              : 'bg-transparent text-neutral-500 hover:text-black'
                          }`}
                        >
                          {cat} ({catCount})
                        </button>
                      );
                    })}
                  </div>

                  <select
                    aria-label="정렬 기준"
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="h-9 px-3 border border-neutral-300 bg-white text-xs text-black focus:border-black rounded-none cursor-pointer"
                  >
                    <option value="featured">추천순</option>
                    <option value="popular">인기순 (리뷰순)</option>
                    <option value="newest">신상품순</option>
                    <option value="price_asc">낮은 가격순</option>
                    <option value="price_desc">높은 가격순</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    reviewCount={getReviewCountForProduct(product)}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onSelect={handleSelectProduct}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>

              {/* Clean Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="상품 페이지 이동"
                  className="mt-14 flex items-center justify-center gap-2"
                >
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const active = pageNum === page;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setPage(pageNum);
                          collectionRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`w-10 h-10 font-mono tabular-nums text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'border-black bg-black text-white font-semibold'
                            : 'border-neutral-200 bg-white text-neutral-600 hover:border-black hover:text-black'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </nav>
              )}
            </section>

            {/* Section 3: Store Activity Strip (Notices & Recent Buyer Reviews) */}
            <section
              aria-label="공지사항 및 최근 구매후기"
              className="max-w-[1440px] mx-auto px-5 sm:px-8 mt-24 pt-14 border-t border-neutral-200"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Latest Notices */}
                <div className="lg:col-span-5">
                  <div className="flex items-center justify-between pb-4 border-b border-black">
                    <h2 className="text-sm font-semibold tracking-[0.12em] text-black">NOTICE</h2>
                    <button
                      type="button"
                      onClick={() => handleOpenCommunityTab('notice')}
                      className="text-xs text-neutral-500 hover:text-black cursor-pointer"
                    >
                      더보기 +
                    </button>
                  </div>
                  <ul className="divide-y divide-neutral-200">
                    {INITIAL_NOTICES.slice(0, 5).map((notice) => (
                      <li key={notice.id}>
                        <button
                          type="button"
                          onClick={() => handleOpenCommunityTab('notice')}
                          className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:text-neutral-600 transition-colors cursor-pointer"
                        >
                          <span className="text-xs sm:text-[13px] text-neutral-800 truncate">
                            <span className="text-neutral-400 mr-2">[{notice.tag}]</span>
                            {notice.title}
                          </span>
                          <span className="font-mono tabular-nums text-[11px] text-neutral-400 shrink-0">
                            {notice.date}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recent Verified Buyer Reviews */}
                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between pb-4 border-b border-black">
                    <div className="flex items-baseline gap-2.5">
                      <h2 className="text-sm font-semibold tracking-[0.12em] text-black">
                        RECENT REVIEWS
                      </h2>
                      <span className="font-mono tabular-nums text-xs text-neutral-400">
                        누적 리뷰 {PRODUCTS.reduce((acc, p) => acc + getReviewCountForProduct(p), 0)}건
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenCommunityTab('review')}
                      className="text-xs text-neutral-500 hover:text-black cursor-pointer"
                    >
                      전체보기 +
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                    {allReviews.slice(0, 4).map((review) => (
                      <button
                        key={review.id}
                        type="button"
                        onClick={() => handleSelectProductById(review.productId)}
                        className="p-4 border border-neutral-200 hover:border-black transition-colors text-left flex flex-col justify-between gap-3 cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-0.5 text-black">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-3 h-3"
                                  fill={i < review.rating ? '#000000' : 'none'}
                                  strokeWidth={1.5}
                                />
                              ))}
                            </div>
                            <span className="font-mono tabular-nums text-[11px] text-neutral-400">
                              {review.date}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-neutral-700 line-clamp-2">
                            {review.content}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-neutral-100 flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-medium text-black truncate">
                            {review.productName}
                          </span>
                          <span className="text-neutral-400 shrink-0">{review.bodySpec}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenCommunityTab={handleOpenCommunityTab}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
        onOpenMyPage={() => setIsMyPageOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={handleProceedCartCheckout}
        onSelectProductById={handleSelectProductById}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        products={PRODUCTS}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      <MyPageDrawer
        isOpen={isMyPageOpen}
        orders={orders}
        wishlistedProducts={wishlistedProducts}
        onClose={() => setIsMyPageOpen(false)}
        onSelectProduct={handleSelectProduct}
        onRemoveWishlist={handleToggleWishlist}
      />

      <CheckoutModal
        isOpen={checkoutItems !== null}
        items={checkoutItems ?? []}
        onClose={() => setCheckoutItems(null)}
        onCompleteOrder={handleCompleteOrder}
      />

      <PolicyModal policyType={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
