import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CommunityTab, NoticeItem, Product, QnaItem, ReviewItem } from '../types/store';

interface CommunityViewProps {
  activeTab: CommunityTab;
  notices: NoticeItem[];
  reviews: ReviewItem[];
  qnas: QnaItem[];
  products: Product[];
  onChangeTab: (tab: CommunityTab) => void;
  onSelectProductById: (productId: string) => void;
  onSubmitQna: (qna: Omit<QnaItem, 'id' | 'date' | 'status'>) => void;
}

const QNA_TYPES: QnaItem['type'][] = ['사이즈', '배송', '재입고', '상품문의'];

export function CommunityView({
  activeTab,
  notices,
  reviews,
  qnas,
  products,
  onChangeTab,
  onSelectProductById,
  onSubmitQna,
}: CommunityViewProps) {
  const [openNoticeId, setOpenNoticeId] = useState<string | null>(notices[0]?.id ?? null);
  const [openQnaId, setOpenQnaId] = useState<string | null>(qnas[0]?.id ?? null);

  const [showQnaForm, setShowQnaForm] = useState(false);
  const [qnaType, setQnaType] = useState<QnaItem['type']>('사이즈');
  const [qnaProductId, setQnaProductId] = useState('');
  const [qnaAuthor, setQnaAuthor] = useState('');
  const [qnaTitle, setQnaTitle] = useState('');
  const [qnaQuestion, setQnaQuestion] = useState('');
  const [qnaError, setQnaError] = useState('');

  const handleQnaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!qnaAuthor.trim() || !qnaTitle.trim() || !qnaQuestion.trim()) {
      setQnaError('작성자, 제목, 문의 내용을 모두 입력해 주세요.');
      return;
    }

    const matchedProduct = products.find((p) => p.id === qnaProductId);
    onSubmitQna({
      type: qnaType,
      productId: matchedProduct?.id,
      productName: matchedProduct?.name,
      author: qnaAuthor.trim(),
      title: qnaTitle.trim(),
      question: qnaQuestion.trim(),
    });

    setQnaAuthor('');
    setQnaTitle('');
    setQnaQuestion('');
    setQnaProductId('');
    setQnaError('');
    setShowQnaForm(false);
  };

  return (
    <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 pb-16">
      {/* Header */}
      <div className="pb-6 border-b border-black">
        <p className="text-xs tracking-[0.18em] text-neutral-400">COMMUNITY</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-semibold text-black tracking-tight">
          고객 게시판
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-neutral-600">
          배송·재입고 공지사항, 실제 구매 고객 후기 및 상품 문의를 확인하실 수 있습니다.
        </p>
      </div>

      {/* Tab Bar */}
      <div className="flex items-center gap-6 border-b border-neutral-200">
        {(
          [
            { key: 'notice', label: `공지사항 (${notices.length})` },
            { key: 'review', label: `구매후기 (${reviews.length})` },
            { key: 'qna', label: `상품 Q&A (${qnas.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChangeTab(tab.key)}
            className={`relative py-4 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.key
                ? 'font-semibold text-black'
                : 'text-neutral-500 hover:text-black'
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-black" />
            )}
          </button>
        ))}
      </div>

      {/* 1. NOTICE TAB */}
      {activeTab === 'notice' && (
        <section aria-label="공지사항 목록" className="mt-6">
          <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
            {notices.map((notice) => {
              const isOpen = openNoticeId === notice.id;
              return (
                <li key={notice.id}>
                  <button
                    type="button"
                    onClick={() => setOpenNoticeId(isOpen ? null : notice.id)}
                    className="w-full py-4 px-2 flex items-center justify-between gap-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <span className="font-mono tabular-nums text-xs text-neutral-400 w-7 shrink-0">
                        {notice.pinned ? '공지' : String(notice.number).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] text-neutral-500 shrink-0 hidden sm:inline">
                        [{notice.tag}]
                      </span>
                      <span
                        className={`text-xs sm:text-sm truncate ${
                          notice.pinned ? 'font-semibold text-black' : 'text-neutral-800'
                        }`}
                      >
                        {notice.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 text-xs text-neutral-400">
                      <span className="font-mono tabular-nums">{notice.date}</span>
                      <span className="hidden sm:inline font-mono tabular-nums w-14 text-right">
                        조회 {notice.views}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-neutral-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-neutral-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-14 py-6 bg-neutral-50 border-t border-neutral-100 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-700">
                      {notice.content.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* 2. REVIEW TAB */}
      {activeTab === 'review' && (
        <section aria-label="구매후기 목록" className="mt-8">
          <div className="flex items-center justify-between mb-6 text-xs text-neutral-500">
            <span>실제 구매 고객님들의 착용 후기입니다. 상품명을 클릭하면 상세페이지로 이동합니다.</span>
            <span className="font-mono tabular-nums text-black font-medium">
              평균 4.9 / 5.0
            </span>
          </div>

          <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {reviews.map((review) => (
              <li key={review.id} className="py-6 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-0.5 text-black" aria-label={`별점 ${review.rating}점`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5"
                          fill={idx < review.rating ? '#000000' : 'none'}
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProductById(review.productId)}
                      className="text-xs font-semibold text-black hover:underline underline-offset-4 cursor-pointer"
                    >
                      {review.productName}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono tabular-nums">
                    <span>{review.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.date}</span>
                  </div>
                </div>

                <p className="text-[11px] text-neutral-500">
                  구매 옵션: {review.optionText} · 체형 정보: {review.bodySpec}
                </p>

                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-800">
                  {review.content}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Q&A TAB */}
      {activeTab === 'qna' && (
        <section aria-label="상품 Q&A 목록" className="mt-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="text-xs text-neutral-500">
              사이즈 추천·배송·재입고 관련 문의를 남겨주시면 영업시간 내 순차 답변드립니다.
            </p>
            <button
              type="button"
              onClick={() => setShowQnaForm((prev) => !prev)}
              className="px-4 py-2 bg-black text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showQnaForm ? '작성 닫기' : '문의 작성하기'}
            </button>
          </div>

          {showQnaForm && (
            <form
              onSubmit={handleQnaSubmit}
              className="mb-8 p-5 sm:p-6 bg-neutral-50 border border-neutral-200 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="comm-qna-type" className="block text-xs text-neutral-600 mb-1.5">
                    문의 유형
                  </label>
                  <select
                    id="comm-qna-type"
                    value={qnaType}
                    onChange={(e) => setQnaType(e.target.value as QnaItem['type'])}
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  >
                    {QNA_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="comm-qna-product" className="block text-xs text-neutral-600 mb-1.5">
                    관련 상품 (선택)
                  </label>
                  <select
                    id="comm-qna-product"
                    value={qnaProductId}
                    onChange={(e) => setQnaProductId(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  >
                    <option value="">일반 문의</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="comm-qna-author" className="block text-xs text-neutral-600 mb-1.5">
                    작성자 *
                  </label>
                  <input
                    id="comm-qna-author"
                    type="text"
                    value={qnaAuthor}
                    onChange={(e) => {
                      setQnaAuthor(e.target.value);
                      setQnaError('');
                    }}
                    placeholder="홍길동"
                    className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="comm-qna-title" className="block text-xs text-neutral-600 mb-1.5">
                  제목 *
                </label>
                <input
                  id="comm-qna-title"
                  type="text"
                  value={qnaTitle}
                  onChange={(e) => {
                    setQnaTitle(e.target.value);
                    setQnaError('');
                  }}
                  placeholder="예: 178cm / 70kg 사이즈 추천 부탁드립니다."
                  className="w-full h-10 px-3 bg-white border border-neutral-300 text-xs text-black"
                />
              </div>

              <div>
                <label htmlFor="comm-qna-body" className="block text-xs text-neutral-600 mb-1.5">
                  문의 내용 *
                </label>
                <textarea
                  id="comm-qna-body"
                  rows={3}
                  value={qnaQuestion}
                  onChange={(e) => {
                    setQnaQuestion(e.target.value);
                    setQnaError('');
                  }}
                  placeholder="궁금하신 내용을 입력해 주세요."
                  className="w-full p-3 bg-white border border-neutral-300 text-xs text-black"
                />
              </div>

              {qnaError && (
                <p role="alert" className="text-xs text-red-700">
                  {qnaError}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-black text-white text-xs font-medium hover:bg-neutral-800 cursor-pointer"
                >
                  문의 등록
                </button>
              </div>
            </form>
          )}

          <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {qnas.map((qna) => {
              const isOpen = openQnaId === qna.id;
              return (
                <li key={qna.id}>
                  <button
                    type="button"
                    onClick={() => setOpenQnaId(isOpen ? null : qna.id)}
                    className="w-full py-4 px-2 flex items-center justify-between gap-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-[11px] font-medium shrink-0 w-14 ${
                          qna.status === '답변완료' ? 'text-black' : 'text-neutral-400'
                        }`}
                      >
                        {qna.status}
                      </span>
                      <span className="text-[11px] text-neutral-500 shrink-0 hidden sm:inline">
                        [{qna.type}]
                      </span>
                      <span className="text-xs sm:text-sm text-neutral-900 truncate">
                        {qna.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-xs text-neutral-400 font-mono tabular-nums">
                      <span className="hidden sm:inline">{qna.author}</span>
                      <span>{qna.date}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-8 py-5 bg-neutral-50 border-t border-neutral-100 space-y-4 text-xs sm:text-[13px]">
                      {qna.productName && qna.productId && (
                        <button
                          type="button"
                          onClick={() => onSelectProductById(qna.productId!)}
                          className="text-xs text-neutral-500 hover:text-black underline underline-offset-4 cursor-pointer"
                        >
                          문의 상품: {qna.productName}
                        </button>
                      )}
                      <div className="space-y-1">
                        <p className="text-[11px] font-semibold text-neutral-500">Q. 문의 내용</p>
                        <p className="text-neutral-800 leading-relaxed">{qna.question}</p>
                      </div>

                      {qna.answer ? (
                        <div className="pt-4 border-t border-neutral-200 space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-black">A. (주)베리에이션 CS</span>
                            <span className="font-mono tabular-nums text-neutral-400">
                              {qna.answerDate}
                            </span>
                          </div>
                          <p className="text-neutral-700 leading-relaxed">{qna.answer}</p>
                        </div>
                      ) : (
                        <p className="pt-3 border-t border-neutral-200 text-xs text-neutral-500">
                          담당자 확인 중입니다. 평일 영업시간 기준 순차 답변드립니다.
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
