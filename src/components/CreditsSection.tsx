interface CreditItem {
  label: string;
  value: string;
}

const CREDIT_ITEMS: CreditItem[] = [
  {
    label: '안내',
    value:
      "SILENT 350은 'AI 아트코딩과 윤리' 수업 과제를 위해 기획된 가상의 제품입니다. 실제로 판매하지 않습니다.",
  },
  {
    label: '내가 한 일',
    value: '제품 기획, 카피 문구 작성, 스펙 검증, 수정 방향 설계',
  },
  {
    label: 'AI가 한 일',
    value: 'Google AI Studio(Gemini)를 활용한 웹 구조 및 코드 구현',
  },
  {
    label: '이미지·영상',
    value: "AI 생성 이미지 (추후 실제 생성 이미지 교체 예정, 이미지 하단 'AI 생성 이미지' 표기 적용)",
  },
  {
    label: '글꼴',
    value: 'Noto Sans KR (SIL Open Font License)',
  },
];

export function CreditsSection() {
  return (
    <section id="credits" className="bg-[#ffffff]">
      <div className="layout-container section-spacing">
        <div className="flex flex-col gap-3 mb-10">
          <h2>정보 · Credits</h2>
        </div>

        <dl className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg divide-y divide-[#e2e8f0]">
          {CREDIT_ITEMS.map((item) => (
            <div
              key={item.label}
              className="px-6 py-5 grid grid-cols-1 min-[601px]:grid-cols-12 gap-2 min-[601px]:gap-6"
            >
              <dt className="min-[601px]:col-span-3 text-[15px] font-bold text-[#111827]">
                {item.label}
              </dt>
              <dd className="min-[601px]:col-span-9 text-[16px] text-[#4b5563]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
