import { useState, FormEvent } from 'react';
import { Check } from 'lucide-react';

const PRODUCT_SPECS = [
  { label: '제품명', value: 'SILENT 350' },
  { label: '핵심 기능', value: '무소음 3단 각도 조절' },
  { label: '구조 특성', value: '초경량 접이식 일체형 휴대 구조' },
  { label: '주요 대상', value: '대학생 · 대학원생 · 각종 수험생' },
  { label: '권장 환경', value: '도서관 · 열람실 · 스터디카페 · 개인 책상' },
  { label: '활용 범위', value: '전공 서적 · 수험서 · 기출문제집 거치 및 필기 보조' },
];

type StudyPurpose = '전공 서적 학습용' | '수험서 정독용' | '강의실·도서관 휴대용';

interface SubmittedReceipt {
  receiptNumber: string;
  name: string;
  contact: string;
  purpose: StudyPurpose;
  quantity: number;
  note: string;
}

export function SpecsAndInquirySection() {
  const [purpose, setPurpose] = useState<StudyPurpose>('수험서 정독용');
  const [quantity, setQuantity] = useState<number>(1);
  const [name, setName] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName) {
      setErrorMsg('신청자 성함을 입력해 주세요.');
      return;
    }
    if (!trimmedContact || trimmedContact.length < 5) {
      setErrorMsg('안내받으실 연락처 또는 이메일 주소를 정확히 입력해 주세요.');
      return;
    }

    setErrorMsg('');
    const code = `S350-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setReceipt({
      receiptNumber: code,
      name: trimmedName,
      contact: trimmedContact,
      purpose,
      quantity,
      note: note.trim(),
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setName('');
    setContact('');
    setNote('');
    setQuantity(1);
    setErrorMsg('');
  };

  return (
    <section id="specs" className="bg-[#ffffff]">
      <div className="layout-container section-spacing">
        <div className="responsive-grid-2 items-start">
          {/* 왼쪽: 제품 정보 요약 */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2>제품 기본 정보</h2>
              <p className="text-[16px] text-[#4b5563]">
                SILENT 350은 확인된 설계 기준에 충실하게 제작된 학습 전용 독서대입니다.
              </p>
            </div>

            <dl className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg divide-y divide-[#e2e8f0]">
              {PRODUCT_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-[14px] font-medium text-[#4b5563] shrink-0">
                    {spec.label}
                  </dt>
                  <dd className="text-[15px] font-bold text-[#111827] sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 오른쪽: 구매 및 도입 문의 모듈 */}
          <div
            id="inquiry"
            className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-6 sm:p-8 scroll-mt-24"
          >
            <div className="flex flex-col gap-2 mb-6">
              <h2>구매 및 단체 도입 문의</h2>
              <p className="text-[15px] text-[#4b5563]">
                개인 구매 또는 학과·스터디그룹 단위 문의를 남겨주시면 안내해 드립니다.
              </p>
            </div>

            {receipt ? (
              <div className="bg-[#ffffff] border border-[#e2e8f0] rounded-lg p-6 flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#1e40af] text-[#ffffff] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3>문의 접수가 완료되었습니다</h3>
                    <p className="text-[14px] text-[#4b5563] tabular-nums">
                      접수 번호: {receipt.receiptNumber}
                    </p>
                  </div>
                </div>

                <dl className="border-t border-[#e2e8f0] pt-4 flex flex-col gap-2 text-[14px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4b5563]">신청자</dt>
                    <dd className="font-bold text-[#111827]">{receipt.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4b5563]">연락처</dt>
                    <dd className="font-bold text-[#111827]">{receipt.contact}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4b5563]">주 사용 목적</dt>
                    <dd className="font-bold text-[#111827]">{receipt.purpose}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4b5563]">희망 수량</dt>
                    <dd className="font-bold text-[#111827] tabular-nums">{receipt.quantity}개</dd>
                  </div>
                  {receipt.note && (
                    <div className="flex flex-col gap-1 pt-2 border-t border-[#e2e8f0]">
                      <dt className="text-[#4b5563]">추가 메모</dt>
                      <dd className="text-[#111827]">{receipt.note}</dd>
                    </div>
                  )}
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[42px] w-full px-4 py-2 text-[15px] font-medium text-[#111827] bg-[#f8fafc] hover:bg-[#f1f5f9] border border-[#e2e8f0] rounded-md transition-colors cursor-pointer"
                >
                  새 문의 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-[14px] font-bold text-[#111827]">주 사용 목적</span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      ['수험서 정독용', '전공 서적 학습용', '강의실·도서관 휴대용'] as StudyPurpose[]
                    ).map((option) => {
                      const isSelected = purpose === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPurpose(option)}
                          className={`min-h-[40px] px-3.5 py-2 text-[14px] rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                            isSelected
                              ? 'bg-[#1e40af] text-[#ffffff] border-[#1e40af] font-bold'
                              : 'bg-[#ffffff] text-[#4b5563] border-[#e2e8f0] font-medium hover:text-[#111827]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 bg-[#ffffff] border border-[#e2e8f0] rounded-md px-4 py-2.5">
                  <span className="text-[14px] font-bold text-[#111827]">희망 수량</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="수량 줄이기"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 flex items-center justify-center rounded border border-[#e2e8f0] bg-[#f8fafc] text-[#111827] font-bold hover:bg-[#e2e8f0] transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-[15px] font-bold text-[#111827] tabular-nums">
                      {quantity}개
                    </span>
                    <button
                      type="button"
                      aria-label="수량 늘리기"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      className="w-9 h-9 flex items-center justify-center rounded border border-[#e2e8f0] bg-[#f8fafc] text-[#111827] font-bold hover:bg-[#e2e8f0] transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-name" className="text-[14px] font-bold text-[#111827]">
                    이름
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    required
                    className="min-h-[44px] px-3.5 py-2.5 text-[15px] bg-[#ffffff] text-[#111827] border border-[#e2e8f0] rounded-md focus:outline-none focus:border-[#1e40af]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-contact" className="text-[14px] font-bold text-[#111827]">
                    연락처 또는 이메일
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="010-0000-0000 또는 email@example.com"
                    required
                    className="min-h-[44px] px-3.5 py-2.5 text-[15px] bg-[#ffffff] text-[#111827] border border-[#e2e8f0] rounded-md focus:outline-none focus:border-[#1e40af]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-note" className="text-[14px] font-bold text-[#111827]">
                    문의 사항 (선택)
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="사용 환경이나 궁금한 점을 간단히 남겨주세요."
                    className="px-3.5 py-2.5 text-[15px] bg-[#ffffff] text-[#111827] border border-[#e2e8f0] rounded-md focus:outline-none focus:border-[#1e40af] resize-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[14px] font-medium text-[#b91c1c]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[46px] w-full px-6 py-3 text-[16px] font-bold text-[#ffffff] bg-[#1e40af] hover:bg-[#1e3a8a] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
                >
                  SILENT 350 안내 신청하기
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
