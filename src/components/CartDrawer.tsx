import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatKRW,
} from '../data/products';
import { CartItem } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, nextQuantity: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedCheckout: () => void;
  onSelectProductById: (productId: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout,
  onSelectProductById,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee =
    items.length === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressRatio = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="장바구니"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-neutral-200">
        {/* Header */}
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold tracking-[0.14em] text-black">SHOPPING BAG</h2>
            <span className="font-mono tabular-nums text-xs text-neutral-500">({totalCount})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="장바구니 닫기"
            className="p-2 -mr-2 text-black hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-neutral-50 border-b border-neutral-200 shrink-0">
            <div className="flex items-center justify-between text-xs">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-black">무료배송 혜택이 적용되었습니다.</span>
              ) : (
                <span className="text-neutral-600">
                  <strong className="font-mono tabular-nums text-black font-semibold">
                    {formatKRW(remainingForFreeShipping)}
                  </strong>{' '}
                  추가 구매 시 무료배송
                </span>
              )}
              <span className="font-mono tabular-nums text-[11px] text-neutral-400">
                {progressRatio}%
              </span>
            </div>
            <div className="mt-2 h-[2px] w-full bg-neutral-200 overflow-hidden">
              <div
                style={{ width: `${progressRatio}%` }}
                className="h-full bg-black transition-all duration-300"
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-8 h-8 text-neutral-300 mb-4" strokeWidth={1.4} />
              <p className="text-sm font-medium text-black">장바구니가 비어 있습니다.</p>
              <p className="mt-1.5 text-xs text-neutral-500">
                마음에 드는 아이템의 옵션을 선택해 담아보세요.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-3 border border-black text-xs font-medium text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                컬렉션 둘러보기
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {items.map((item) => (
                <li key={item.key} className="py-5 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProductById(item.productId);
                      onClose();
                    }}
                    className="w-20 aspect-[3/4] bg-[#F4F4F4] shrink-0 overflow-hidden cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      objectPosition="center 22%"
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProductById(item.productId);
                            onClose();
                          }}
                          className="text-left text-[13px] font-medium text-black leading-snug hover:underline underline-offset-4 cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`${item.name} 삭제`}
                          className="p-1 -mr-1 text-neutral-400 hover:text-black transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-neutral-500">
                        {item.color} / {item.size}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex items-center border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                          aria-label="수량 감소"
                          className="w-8 h-8 flex items-center justify-center text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono tabular-nums text-xs font-medium text-black">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                          aria-label="수량 증가"
                          className="w-8 h-8 flex items-center justify-center text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono tabular-nums text-[13px] font-semibold text-black">
                        {formatKRW(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Totals & Checkout Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-neutral-200 bg-white shrink-0 space-y-4">
            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-neutral-600">
                <dt>상품 금액</dt>
                <dd className="font-mono tabular-nums text-black">{formatKRW(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <dt>배송비</dt>
                <dd className="font-mono tabular-nums text-black">
                  {shippingFee === 0 ? '무료 (₩0)' : formatKRW(shippingFee)}
                </dd>
              </div>
              <div className="pt-3 border-t border-neutral-200 flex items-center justify-between text-sm font-semibold text-black">
                <dt>총 결제 예정 금액</dt>
                <dd className="font-mono tabular-nums text-base">{formatKRW(grandTotal)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full h-12 bg-black text-white text-xs font-semibold tracking-[0.1em] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              주문하기 · {formatKRW(grandTotal)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
