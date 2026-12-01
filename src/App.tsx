import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { MyPageDrawer } from './components/MyPageDrawer';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { SearchOverlay } from './components/SearchOverlay';
import { PRODUCTS } from './data/products';
import { CartItem, Category, OrderRecord, Product } from './types/store';

const STORAGE_KEYS = {
  CART: 'variation_store_cart_v1',
  WISHLIST: 'variation_store_wishlist_v1',
  ORDERS: 'variation_store_orders_v1',
} as const;

type SortMode = 'featured' | 'price_asc' | 'price_desc';

const CATEGORY_TABS: Category[] = ['ALL', 'OUTER', 'TOP', 'BOTTOM', 'ACC'];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getInitialUrlState(): { category: Category; productId: string | null } {
  try {
    const params = new URLSearchParams(window.location.search);
    const productParam = params.get('product');
    const validProduct = PRODUCTS.some((p) => p.id === productParam) ? productParam : null;
    const categoryParam = params.get('category') as Category | null;
    const validCategory: Category =
      categoryParam && CATEGORY_TABS.includes(categoryParam) ? categoryParam : 'ALL';
    return { category: validCategory, productId: validProduct };
  } catch {
    return { category: 'ALL', productId: null };
  }
}

export default function App() {
  const initialUrl = useMemo(() => getInitialUrlState(), []);
  const [activeCategory, setActiveCategory] = useState<Category>(initialUrl.category);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(initialUrl.productId);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[] | null>(null);
  const [checkoutSource, setCheckoutSource] = useState<'cart' | 'direct'>('cart');

  const collectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handlePopState = () => {
      const next = getInitialUrlState();
      setActiveCategory(next.category);
      setSelectedProductId(next.productId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (selectedProductId) {
        params.set('product', selectedProductId);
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
  }, [activeCategory, selectedProductId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore quota errors
    }
  }, [orders]);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? null,
    [selectedProductId]
  );

  useEffect(() => {
    const baseTitle = 'VARIATION (베리에이션) — 모던 미니멀 남성 의류 공식 온라인 스토어';
    if (selectedProduct) {
      document.title = `${selectedProduct.name} | VARIATION`;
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
  }, [activeCategory, selectedProduct]);

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'ALL'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortMode === 'price_asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price_desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortMode]);

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return PRODUCTS.filter((p) => p.id !== selectedProduct.id).slice(0, 4);
  }, [selectedProduct]);

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleGoHome = () => {
    setSelectedProductId(null);
    setActiveCategory('ALL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: Category) => {
    const wasInDetail = selectedProductId !== null;
    setSelectedProductId(null);
    setActiveCategory(category);

    if (wasInDetail) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (category !== 'ALL' && collectionRef.current) {
      collectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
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

  const handleExploreCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Header
        activeCategory={activeCategory}
        isDetailView={selectedProduct !== null}
        cartCount={totalCartCount}
        onSelectCategory={handleSelectCategory}
        onGoHome={handleGoHome}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMyPage={() => setIsMyPageOpen(true)}
      />

      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailView
            product={selectedProduct}
            relatedProducts={relatedProducts}
            wishlistIds={wishlistIds}
            onBack={() => setSelectedProductId(null)}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={handleSelectProduct}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        ) : (
          <>
            <HeroBanner onExplore={handleExploreCollection} />

            {/* Main Product Collection Grid */}
            <section
              ref={collectionRef}
              aria-label="상품 컬렉션"
              className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 scroll-mt-16"
            >
              {/* Collection Header & Filter Controls */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-200">
                <div>
                  <p className="text-xs tracking-[0.18em] text-neutral-400">
                    CURATED COLLECTION
                  </p>
                  <div className="mt-2 flex items-baseline gap-3">
                    <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-black">
                      {activeCategory === 'ALL' ? '전체 컬렉션' : activeCategory}
                    </h2>
                    <span className="font-mono tabular-nums text-xs text-neutral-500">
                      {filteredProducts.length} Items
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
                  {/* Interactive Category Filter Buttons */}
                  <div
                    role="tablist"
                    aria-label="카테고리 필터"
                    className="flex items-center gap-1 overflow-x-auto"
                  >
                    {CATEGORY_TABS.map((cat) => {
                      const active = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCategory(cat)}
                          className={`px-3 py-2 text-xs tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-black text-white font-medium'
                              : 'bg-transparent text-neutral-500 hover:text-black'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>

                  {/* Sort Select */}
                  <select
                    aria-label="정렬 기준"
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="h-9 px-3 border border-neutral-300 bg-white text-xs text-black focus:border-black rounded-none cursor-pointer"
                  >
                    <option value="featured">추천순</option>
                    <option value="price_asc">낮은 가격순</option>
                    <option value="price_desc">높은 가격순</option>
                  </select>
                </div>
              </div>

              {/* Responsive Product Grid: Mobile 2 cols, Tablet 3 cols, Desktop 4 cols */}
              <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12 sm:gap-x-7 sm:gap-y-14">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onSelect={handleSelectProduct}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            </section>

            {/* Minimalist Brand Philosophy / Atelier Section */}
            <section
              aria-label="베리에이션 브랜드 철학"
              className="max-w-[1440px] mx-auto px-5 sm:px-8 mt-24 sm:mt-32"
            >
              <div className="border-t border-black pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="text-xs tracking-[0.18em] text-neutral-400">BRAND PHILOSOPHY</p>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-black leading-snug [text-wrap:balance]">
                    유행을 덜어내고,
                    <br />
                    본질적인 비율을 남기다.
                  </h2>
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-1">
                  <div>
                    <p className="font-mono text-xs text-neutral-400">01.</p>
                    <h3 className="mt-2 text-sm font-semibold text-black">절제된 무채색 팔레트</h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      블랙, 화이트, 차콜의 정제된 톤만으로 어떤 조합에서도 자연스럽게 어우러지는
                      일관된 워드로브를 설계합니다.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-neutral-400">02.</p>
                    <h3 className="mt-2 text-sm font-semibold text-black">구조적인 패턴과 핏</h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      한국인 남성 체형에 맞춘 여유 있는 드롭과 직선적 실루엣으로 하루 종일 편안한
                      착용감과 단정한 라인을 유지합니다.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-neutral-400">03.</p>
                    <h3 className="mt-2 text-sm font-semibold text-black">밀도 높은 소재 선정</h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      이중지 울, 12oz 바이오 트윌, 60수 실켓 코튼, 이탈리안 카프스킨까지 시간이
                      지나도 형태가 무너지지 않는 원단을 엄선합니다.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenMyPage={() => setIsMyPageOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Slide-over Cart Sidebar */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={handleProceedCartCheckout}
        onSelectProductById={handleSelectProductById}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        products={PRODUCTS}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      {/* My Page Drawer */}
      <MyPageDrawer
        isOpen={isMyPageOpen}
        orders={orders}
        wishlistedProducts={wishlistedProducts}
        onClose={() => setIsMyPageOpen(false)}
        onSelectProduct={handleSelectProduct}
        onRemoveWishlist={handleToggleWishlist}
      />

      {/* Checkout & Order Confirmation Modal */}
      <CheckoutModal
        isOpen={checkoutItems !== null}
        items={checkoutItems ?? []}
        onClose={() => setCheckoutItems(null)}
        onCompleteOrder={handleCompleteOrder}
      />
    </div>
  );
}
