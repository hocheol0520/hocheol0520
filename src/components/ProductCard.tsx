import { Heart } from 'lucide-react';
import { formatKRW } from '../data/products';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onSelect,
  onToggleWishlist,
}: ProductCardProps) {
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
            objectPosition="center 22%"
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
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-white/85 backdrop-blur-xs text-black hover:bg-white transition-colors cursor-pointer"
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
        className="mt-4 flex flex-col items-start text-left cursor-pointer group/info"
      >
        <div className="flex items-center gap-2 text-[11px] tracking-[0.12em] text-neutral-500">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>
            {product.colors.length} {product.colors.length > 1 ? 'Colors' : 'Color'}
          </span>
        </div>

        <h3 className="mt-1.5 text-[14px] sm:text-[15px] font-medium text-black leading-snug group-hover/info:underline underline-offset-4">
          {product.name}
        </h3>

        <p className="mt-1.5 font-mono tabular-nums text-[14px] sm:text-[15px] font-medium text-black">
          {formatKRW(product.price)}
        </p>

        {/* Minimal color dots without pill enclosures */}
        <div className="mt-2.5 flex items-center gap-1.5" aria-label="제공 컬러">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.labelKo}
              style={{ backgroundColor: c.hex }}
              className="w-2.5 h-2.5 rounded-full border border-neutral-300"
            />
          ))}
        </div>
      </button>
    </article>
  );
}
