import { Check, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatKRW,
} from '../data/products';
import { CartItem, OrderRecord } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

const PAYMENT_METHODS = ['신용 / 체크카드', '계좌이체', '무통장 입금'] as const;

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const [recipient, setRecipient] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [memo, setMemo] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmedOrder(null);
      setFormError('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmedOrder(null);
        setFormError('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee =
    items.length === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;

  const handleClose = () => {
    setConfirmedOrder(null);
    setFormError('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!recipient.trim()) {
      setFormError('수령인 성함을 입력해 주세요.');
      nameRef.current?.focus();
      return;
    }
    if (!phone.trim()) {
      setFormError('연락처를 입력해 주세요.');
      phoneRef.current?.focus();
      return;
    }
    if (!address.trim()) {
      setFormError('배송지 주소를 입력해 주세요.');
      addressRef.current?.focus();
      return;
    }

    const orderNumber = `VR-${new Date().getFullYear()}${String(
      Math.floor(100000 + Math.random() * 900000)
    )}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: OrderRecord = {
      orderId: orderNumber,
      createdAt: formattedDate,
      recipient: recipient.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      shippingFee,
      total,
      status: '결제 완료 · 배송 준비중',
    };

    onCompleteOrder(newOrder);
    setConfirmedOrder(newOrder);
    setRecipient('');
    setPhone('');
    setAddress('');
    setMemo('');
    setFormError('');
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="주문 결제"
    >
      <div
        className="fixed inset-0 bg-black/55"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-neutral-200">
        {/* Header */}
        <div className="sticky top-0 bg-white px-6 h-16 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-[0.14em] text-black">
            {confirmedOrder ? 'ORDER CONFIRMED' : 'CHECKOUT'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="주문창 닫기"
            className="p-2 -mr-2 text-black hover:text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4 pb-6 border-b border-neutral-200">
              <div className="w-10 h-10 bg-black text-white flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-xs font-mono text-neutral-500">
                  주문번호 {confirmedOrder.orderId}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-black">
                  주문이 정상적으로 접수되었습니다.
                </h3>
                <p className="mt-1 text-xs text-neutral-600">
                  주문 내역은 상단 마이페이지에서 언제든지 확인하실 수 있습니다.
                </p>
              </div>
            </div>

            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <dt className="text-neutral-500">주문 일시</dt>
                <dd className="font-mono tabular-nums text-black">{confirmedOrder.createdAt}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">수령인</dt>
                <dd className="text-black font-medium">{confirmedOrder.recipient}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">연락처</dt>
                <dd className="font-mono tabular-nums text-black">{confirmedOrder.phone}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500 shrink-0">배송지</dt>
                <dd className="text-black text-right">{confirmedOrder.address}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">결제 수단</dt>
                <dd className="text-black">{confirmedOrder.paymentMethod}</dd>
              </div>
              <div className="pt-3 border-t border-neutral-200 flex justify-between text-sm font-semibold">
                <dt className="text-black">최종 결제 금액</dt>
                <dd className="font-mono tabular-nums text-black">
                  {formatKRW(confirmedOrder.total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleClose}
              className="w-full h-12 bg-black text-white text-xs font-semibold tracking-[0.1em] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              쇼핑 계속하기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-7">
            {/* Order Summary Items */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-black mb-3">
                주문 상품 ({items.reduce((acc, i) => acc + i.quantity, 0)}개)
              </h3>
              <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                {items.map((item) => (
                  <li key={item.key} className="py-3 flex items-center gap-3.5">
                    <div className="w-12 aspect-[3/4] bg-[#F4F4F4] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-black truncate">{item.name}</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        {item.color} / {item.size} · {item.quantity}개
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs font-semibold text-black shrink-0">
                      {formatKRW(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shipping Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-black">배송지 정보</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs text-neutral-600 mb-1.5">
                    수령인 *
                  </label>
                  <input
                    ref={nameRef}
                    id="checkout-name"
                    type="text"
                    value={recipient}
                    onChange={(e) => {
                      setRecipient(e.target.value);
                      setFormError('');
                    }}
                    placeholder="홍길동"
                    className="w-full h-11 px-3.5 border border-neutral-300 focus:border-black text-sm text-black rounded-none"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs text-neutral-600 mb-1.5">
                    연락처 *
                  </label>
                  <input
                    ref={phoneRef}
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setFormError('');
                    }}
                    placeholder="010-0000-0000"
                    className="w-full h-11 px-3.5 border border-neutral-300 focus:border-black text-sm text-black rounded-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs text-neutral-600 mb-1.5">
                  배송지 주소 *
                </label>
                <input
                  ref={addressRef}
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setFormError('');
                  }}
                  placeholder="서울시 강남구 테헤란로 123, 4층"
                  className="w-full h-11 px-3.5 border border-neutral-300 focus:border-black text-sm text-black rounded-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-memo" className="block text-xs text-neutral-600 mb-1.5">
                  배송 요청사항 (선택)
                </label>
                <input
                  id="checkout-memo"
                  type="text"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="문 앞에 놓아주세요."
                  className="w-full h-11 px-3.5 border border-neutral-300 focus:border-black text-sm text-black rounded-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-black mb-3">결제 수단</h3>
              <div className="grid grid-cols-3 gap-2">
                {PAYMENT_METHODS.map((method) => {
                  const active = paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`h-11 px-2 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-black bg-black text-white font-medium'
                          : 'border-neutral-300 bg-white text-neutral-700 hover:border-black'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5"
              >
                {formError}
              </p>
            )}

            {/* Total Summary */}
            <dl className="pt-4 border-t border-neutral-200 space-y-2 text-xs">
              <div className="flex justify-between text-neutral-600">
                <dt>상품 금액</dt>
                <dd className="font-mono tabular-nums text-black">{formatKRW(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-neutral-600">
                <dt>배송비</dt>
                <dd className="font-mono tabular-nums text-black">
                  {shippingFee === 0 ? '무료 (₩0)' : formatKRW(shippingFee)}
                </dd>
              </div>
              <div className="pt-2.5 border-t border-neutral-200 flex justify-between text-sm font-semibold text-black">
                <dt>최종 결제 금액</dt>
                <dd className="font-mono tabular-nums text-base">{formatKRW(total)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="w-full h-12 bg-black text-white text-xs font-semibold tracking-[0.1em] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {formatKRW(total)} 결제하기
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
