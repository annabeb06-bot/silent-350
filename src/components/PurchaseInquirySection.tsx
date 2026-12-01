import { useState, FormEvent } from 'react';
import { Check } from 'lucide-react';

export function PurchaseInquirySection() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleOpenForm = () => {
    setIsFormOpen(true);
    setIsSubmitted(false);
    setErrorMsg('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg('이름을 입력해 주세요.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('올바른 이메일 주소를 입력해 주세요.');
      return;
    }

    // 실제 개인정보 저장 기능 없음 (수업용 데모 상태 전환만 수행)
    setErrorMsg('');
    setName('');
    setEmail('');
    setIsSubmitted(true);
  };

  return (
    <section id="inquiry" className="bg-[#f8fafc] border-b border-[#e2e8f0] scroll-mt-16">
      <div className="layout-container section-spacing">
        <div className="max-w-[680px] flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2>지금 바로 조용하고 편안한 공부를 시작하세요</h2>
            <p className="text-[16px] text-[#4b5563]">
              SILENT 350 무소음 독서대 (구성: 본품 + 전용 파우치)
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={handleOpenForm}
              aria-expanded={isFormOpen}
              className="h-[48px] px-7 text-[16px] font-bold text-[#ffffff] bg-[#1e40af] hover:bg-[#1e3a8a] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
            >
              사전 예약 신청하기
            </button>
          </div>

          {isFormOpen && (
            <div className="bg-[#ffffff] border border-[#e2e8f0] rounded-lg p-6 sm:p-8 mt-2">
              {isSubmitted ? (
                <div className="flex items-center gap-3 text-[#111827]">
                  <span className="w-7 h-7 rounded-md bg-[#1e40af] text-[#ffffff] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <p className="text-[16px] font-bold">
                    신청이 접수되었습니다(수업용 데모)
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="preorder-name" className="text-[14px] font-bold text-[#111827]">
                      이름
                    </label>
                    <input
                      id="preorder-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="이름을 입력하세요"
                      required
                      className="min-h-[44px] px-3.5 py-2.5 text-[16px] bg-[#ffffff] text-[#111827] border border-[#e2e8f0] rounded-md focus:outline-none focus:border-[#1e40af]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="preorder-email" className="text-[14px] font-bold text-[#111827]">
                      이메일
                    </label>
                    <input
                      id="preorder-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@university.ac.kr"
                      required
                      className="min-h-[44px] px-3.5 py-2.5 text-[16px] bg-[#ffffff] text-[#111827] border border-[#e2e8f0] rounded-md focus:outline-none focus:border-[#1e40af]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-[14px] font-medium text-[#b91c1c]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="h-[46px] px-6 text-[16px] font-bold text-[#ffffff] bg-[#1e40af] hover:bg-[#1e3a8a] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
                    >
                      신청 완료
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
