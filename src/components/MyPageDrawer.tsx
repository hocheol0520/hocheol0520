import { Heart, Package, X } from 'lucide-react';
import { useState } from 'react';
import { formatKRW } from '../data/products';
import { OrderRecord, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface MyPageDrawerProps {
  isOpen: boolean;
  orders: OrderRecord[];
  wishlistedProducts: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onRemoveWishlist: (productId: string) => void;
}

export function MyPageDrawer({
  isOpen,
  orders,
  wishlistedProducts,
  onClose,
  onSelectProduct,
  onRemoveWishlist,
}: MyPageDrawerProps) {
  const [tab, setTab] = useState<'orders' | 'wishlist'>('orders');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="마이페이지"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-neutral-200">
        {/* Header */}
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <h2 className="text-sm font-semibold tracking-[0.14em] text-black">MY PAGE</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="마이페이지 닫기"
            className="p-2 -mr-2 text-black hover:text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Member Summary */}
        <div className="px-6 py-5 bg-neutral-50 border-b border-neutral-200 shrink-0">
          <p className="text-xs tracking-[0.14em] text-neutral-500">VARIATION MEMBER</p>
          <p className="mt-1 text-base font-semibold text-black">베리에이션 고객님</p>
          <div className="mt-3 flex items-center gap-4 text-xs text-neutral-600">
            <span>
              주문 내역 <strong className="font-mono tabular-nums text-black">{orders.length}</strong>
            </span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <span>
              관심 상품{' '}
              <strong className="font-mono tabular-nums text-black">
                {wishlistedProducts.length}
              </strong>
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-neutral-200 shrink-0">
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`py-3.5 text-xs tracking-[0.06em] transition-colors cursor-pointer border-b-2 ${
              tab === 'orders'
                ? 'border-black font-semibold text-black'
                : 'border-transparent text-neutral-500 hover:text-black'
            }`}
          >
            주문 내역 ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('wishlist')}
            className={`py-3.5 text-xs tracking-[0.06em] transition-colors cursor-pointer border-b-2 ${
              tab === 'wishlist'
                ? 'border-black font-semibold text-black'
                : 'border-transparent text-neutral-500 hover:text-black'
            }`}
          >
            관심 상품 ({wishlistedProducts.length})
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {tab === 'orders' ? (
            orders.length === 0 ? (
              <div className="py-16 text-center">
                <Package className="w-8 h-8 text-neutral-300 mx-auto mb-3" strokeWidth={1.4} />
                <p className="text-sm font-medium text-black">최근 주문 내역이 없습니다.</p>
                <p className="mt-1 text-xs text-neutral-500">
                  상품을 주문하시면 이곳에서 배송 상태를 확인할 수 있습니다.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="border border-neutral-200 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs pb-2.5 border-b border-neutral-100">
                      <span className="font-mono font-medium text-black">{order.orderId}</span>
                      <span className="text-neutral-500 font-mono tabular-nums">
                        {order.createdAt}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div key={item.key} className="flex items-center justify-between text-xs gap-2">
                          <div className="min-w-0">
                            <p className="text-black font-medium truncate">{item.name}</p>
                            <p className="text-[11px] text-neutral-500">
                              {item.color} / {item.size} · {item.quantity}개
                            </p>
                          </div>
                          <span className="font-mono tabular-nums text-black shrink-0">
                            {formatKRW(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2.5 border-t border-neutral-100 flex items-center justify-between text-xs">
                      <span className="text-neutral-600">{order.status}</span>
                      <span className="font-mono tabular-nums font-semibold text-black">
                        총 {formatKRW(order.total)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : wishlistedProducts.length === 0 ? (
            <div className="py-16 text-center">
              <Heart className="w-8 h-8 text-neutral-300 mx-auto mb-3" strokeWidth={1.4} />
              <p className="text-sm font-medium text-black">저장된 관심 상품이 없습니다.</p>
              <p className="mt-1 text-xs text-neutral-500">
                하트 아이콘을 눌러 관심 있는 아이템을 모아보세요.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {wishlistedProducts.map((product) => (
                <li key={product.id} className="py-4 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="w-16 aspect-[3/4] bg-[#F4F4F4] shrink-0 overflow-hidden cursor-pointer"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] tracking-[0.1em] text-neutral-400">
                      {product.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="mt-0.5 text-left text-xs font-medium text-black hover:underline underline-offset-4 line-clamp-2 cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <p className="mt-1 font-mono tabular-nums text-xs font-semibold text-black">
                      {formatKRW(product.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveWishlist(product.id)}
                    aria-label={`${product.name} 관심상품 삭제`}
                    className="text-xs text-neutral-400 hover:text-black px-2 py-1 cursor-pointer shrink-0"
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer CS Info */}
        <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 text-xs text-neutral-600 shrink-0">
          <p className="font-medium text-black">(주)베리에이션 고객센터</p>
          <p className="mt-1 font-mono tabular-nums">010-8161-8138 · noranpeach@naver.com</p>
        </div>
      </aside>
    </div>
  );
}
