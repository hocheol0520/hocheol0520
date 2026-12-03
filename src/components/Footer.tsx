import { Category, CommunityTab, PolicyType } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: Category) => void;
  onOpenCommunityTab: (tab: CommunityTab) => void;
  onOpenPolicy: (policy: PolicyType) => void;
  onOpenMyPage: () => void;
  onOpenCart: () => void;
}

const FOOTER_CATEGORIES: Category[] = ['ALL', 'OUTER', 'TOP', 'BOTTOM', 'ACC'];

export function Footer({
  onSelectCategory,
  onOpenCommunityTab,
  onOpenPolicy,
  onOpenMyPage,
  onOpenCart,
}: FooterProps) {
  return (
    <footer className="bg-white border-t border-neutral-200 text-black mt-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand & Business Information */}
          <div className="md:col-span-5 space-y-4">
            <div className="text-base font-bold tracking-[0.22em] text-black">VARIATION</div>
            <p className="text-xs leading-relaxed text-neutral-600 max-w-md">
              (주)베리에이션은 매일 편하게 입을 수 있는 무채색 미니멀 남성 의류를 직접 검수·출고하는
              온라인 스토어입니다.
            </p>

            <dl className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-xs text-neutral-600">
              <div className="flex items-center gap-2">
                <dt className="text-neutral-400 shrink-0">사업자명</dt>
                <dd className="text-black font-medium">(주)베리에이션</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-neutral-400 shrink-0">대표</dt>
                <dd className="text-black font-medium">황도훈</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-neutral-400 shrink-0">이메일</dt>
                <dd>
                  <a
                    href="mailto:noranpeach@naver.com"
                    className="text-black hover:underline underline-offset-4"
                  >
                    noranpeach@naver.com
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-neutral-400 shrink-0">고객센터 / 연락처</dt>
                <dd className="font-mono tabular-nums text-black font-medium">
                  <a href="tel:010-8161-8138" className="hover:underline underline-offset-4">
                    010-8161-8138
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Shop Categories */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-black">SHOP</h2>
            <ul className="space-y-2 text-xs text-neutral-600">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="hover:text-black transition-colors cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Policies */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-black">COMMUNITY</h2>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCommunityTab('notice')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  공지사항 (NOTICE)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCommunityTab('review')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  구매후기 (REVIEW)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCommunityTab('qna')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  상품 Q&A
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('guide')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  배송 / 교환 / 반품 안내
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-black">CS CENTER</h2>
            <p className="font-mono tabular-nums text-lg font-semibold text-black">010-8161-8138</p>
            <p className="text-xs leading-relaxed text-neutral-500">
              평일 10:00 – 18:00 (점심 12:30 – 13:30)
              <br />
              주말 및 공휴일 휴무 · CJ대한통운 당일출고
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-neutral-600">
              <button
                type="button"
                onClick={onOpenMyPage}
                className="hover:text-black underline-offset-4 hover:underline cursor-pointer"
              >
                주문 조회
              </button>
              <span aria-hidden="true" className="text-neutral-300">
                /
              </span>
              <button
                type="button"
                onClick={onOpenCart}
                className="hover:text-black underline-offset-4 hover:underline cursor-pointer"
              >
                장바구니
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Copyright Bottom Row */}
        <div className="mt-12 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-black transition-colors cursor-pointer"
            >
              이용약관
            </button>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="font-medium text-neutral-800 hover:text-black transition-colors cursor-pointer"
            >
              개인정보처리방침
            </button>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenPolicy('guide')}
              className="hover:text-black transition-colors cursor-pointer"
            >
              이용안내
            </button>
          </div>
          <p>Copyright © VARIATION. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
