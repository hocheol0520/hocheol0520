import { Heart } from 'lucide-react';
import { formatKRW } from '../data/products';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  reviewCount: number;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  reviewCount,
  isWishlisted,
  onSelect,
  onToggleWishlist,
}: ProductCardProps) {
  const statusLabel = product.isSameDay
    ? '당일발송'
    : product.isRestock
      ? '재입고'
      : product.isNew
        ? 'NEW'
        : null;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full bg-[#F4F4F4] overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`${product.name} 상세 보기`}
          className="block w-full h-full cursor-pointer text-left"
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            objectPosition="center 20%"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `${product.name} 관심상품 해제` : `${product.name} 관심상품 저장`}
          aria-pressed={isWishlisted}
          className="absolute top-2.5 right-2.5 w-9 h-9 flex items-center justify-center bg-white/85 backdrop-blur-xs text-black hover:bg-white transition-colors cursor-pointer"
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.6}
            fill={isWishlisted ? '#000000' : 'none'}
          />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(product)}
        className="mt-3 flex flex-col items-start text-left cursor-pointer group/info"
      >
        {/* Color Swatches */}
        <div className="flex items-center gap-1.5" aria-label="제공 컬러">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.labelKo}
              style={{ backgroundColor: c.hex }}
              className="w-2.5 h-2.5 border border-neutral-300"
            />
          ))}
        </div>

        {/* Product Name */}
        <h3 className="mt-2 text-[13px] sm:text-[14px] font-medium text-black leading-snug group-hover/info:underline underline-offset-4 line-clamp-2">
          {product.name}
        </h3>

        {/* Pricing: Sale + Original + Discount % */}
        <div className="mt-1.5 flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
          {product.discountPercent && (
            <span className="font-mono tabular-nums text-[13px] font-semibold text-neutral-900">
              {product.discountPercent}%
            </span>
          )}
          <span className="font-mono tabular-nums text-[14px] font-semibold text-black">
            {formatKRW(product.price)}
          </span>
          {product.originalPrice && (
            <span className="font-mono tabular-nums text-xs text-neutral-400 line-through">
              {formatKRW(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Quiet Inline Metadata (Zero Pill Spam) */}
        <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-neutral-500">
          {statusLabel && (
            <>
              <span className="text-neutral-700 font-medium">{statusLabel}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="font-mono tabular-nums">리뷰 {reviewCount}</span>
        </div>
      </button>
    </article>
  );
}
