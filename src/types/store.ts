export type Category = 'ALL' | 'OUTER' | 'TOP' | 'BOTTOM' | 'ACC';

export type ProductCategory = Exclude<Category, 'ALL'>;

export type ActiveView = 'store' | 'product' | 'community';

export type CommunityTab = 'notice' | 'review' | 'qna';

export type PolicyType = 'terms' | 'privacy' | 'guide';

export interface ProductColor {
  name: string;
  labelKo: string;
  hex: string;
}

export interface ProductGalleryFrame {
  id: string;
  label: string;
  caption: string;
  image: string;
  objectPosition: string;
  scale: number;
}

export interface SizeChartSpec {
  columns: string[];
  rows: Record<string, string>[];
  note: string;
}

export interface ProductDetailPoint {
  index: string;
  title: string;
  description: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isBest?: boolean;
  isNew?: boolean;
  isSameDay?: boolean;
  isRestock?: boolean;
  soldOutSizes?: string[];
  baseReviewCount: number;
  baseRating: number;
  releasedAt: string;
  summary: string;
  description: string;
  image: string;
  gallery: ProductGalleryFrame[];
  colors: ProductColor[];
  sizes: string[];
  fabric: string;
  fit: string;
  origin: string;
  care: string;
  modelInfo: string;
  detailPoints: ProductDetailPoint[];
  sizeChart: SizeChartSpec;
}

export interface LookbookSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory: Category;
  image: string;
  objectPosition: string;
}

export interface NoticeItem {
  id: string;
  number: number;
  tag: '공지' | '배송' | '재입고' | '안내';
  pinned?: boolean;
  title: string;
  date: string;
  views: number;
  content: string[];
}

export interface ReviewItem {
  id: string;
  productId: string;
  productName: string;
  author: string;
  date: string;
  rating: number;
  optionText: string;
  bodySpec: string;
  content: string;
}

export interface QnaItem {
  id: string;
  productId?: string;
  productName?: string;
  type: '사이즈' | '배송' | '재입고' | '상품문의';
  author: string;
  date: string;
  title: string;
  question: string;
  status: '답변완료' | '답변대기';
  answer?: string;
  answerDate?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  image: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  recipient: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: string;
}
