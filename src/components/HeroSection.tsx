import { ResilientImage } from './ResilientImage';
import heroBookstandImg from '../assets/images/hero_bookstand_desk_1795497270785.jpg';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const handleGoToPurchase = () => {
    onNavigate('specs');
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="overview" className="bg-[#ffffff] border-b border-[#e2e8f0]">
      <div className="layout-container section-spacing">
        <div className="hero-grid">
          <div className="hero-area-header flex flex-col gap-4">
            <p className="text-[14px] font-bold text-[#1e40af] tracking-tight">
              도서관 전용 초경량 독서대 · SILENT 350
            </p>
            <h1>
              책장 넘기는 소리조차 조심스러운 도서관에서
            </h1>
          </div>

          <p className="hero-area-desc text-[16px] text-[#4b5563] leading-[1.7]">
            무소음 3단 각도 조절 · 350g 초경량 접이식
          </p>

          <div className="hero-area-cta pt-2">
            <button
              type="button"
              onClick={handleGoToPurchase}
              className="h-[48px] px-7 text-[16px] font-bold text-[#ffffff] bg-[#1e40af] hover:bg-[#1e3a8a] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
            >
              구매하러 가기
            </button>
          </div>

          <div className="hero-area-photo bg-[#f8fafc] border border-[#e2e8f0] rounded-lg overflow-hidden aspect-[4/3] w-full">
            <ResilientImage
              src={heroBookstandImg}
              alt="도서관 책상 위 SILENT 350 독서대에 전공책을 올려둔 모습"
              caption="도서관 책상 위 SILENT 350 독서대에 전공책을 올려둔 모습"
              width={1200}
              height={896}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
