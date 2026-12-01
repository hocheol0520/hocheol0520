export type Category = 'ALL' | 'OUTER' | 'TOP' | 'BOTTOM' | 'ACC';

export type ProductCategory = Exclude<Category, 'ALL'>;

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
  englishName: string;
  category: ProductCategory;
  price: number;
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
