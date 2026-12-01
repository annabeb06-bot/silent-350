interface FeatureCard {
  number: string;
  title: string;
  description: string;
}

const FEATURES: FeatureCard[] = [
  {
    number: '01',
    title: '완전 무소음 힌지',
    description: '도서관 열람실에서도 소음 없이 부드럽게 각도를 조절합니다.',
  },
  {
    number: '02',
    title: '시선 맞춤 3단계 각도',
    description: '35도, 45도, 55도 3단계 조절로 거북목 없이 바른 자세를 유지합니다.',
  },
  {
    number: '03',
    title: '350g 초경량 접이식',
    description: '전공책보다 가벼운 무게와 1.5cm 슬림 두께로 백팩에 쏙 들어갑니다.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-[#ffffff] border-b border-[#e2e8f0]">
      <div className="layout-container section-spacing">
        <div className="flex flex-col gap-4 max-w-[680px] mb-12">
          <h2>학습 집중을 위한 세 가지 핵심 설계</h2>
          <p className="text-[16px] text-[#4b5563]">
            도서관과 열람실 환경에 꼭 필요한 기능만 담아 군더더기 없이 설계했습니다.
          </p>
        </div>

        <div className="responsive-grid-3 items-stretch">
          {FEATURES.map((feature) => (
            <article
              key={feature.number}
              className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-6 sm:p-8 flex flex-col gap-4"
            >
              <span className="text-[14px] font-bold text-[#1e40af] tabular-nums">
                {feature.number}
              </span>
              <h3>{feature.title}</h3>
              <p className="text-[16px] text-[#4b5563] leading-[1.7]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
