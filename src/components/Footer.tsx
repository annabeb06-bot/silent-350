import { NavItem } from './Navbar';

interface FooterProps {
  items: NavItem[];
  onSelectSection: (id: string) => void;
}

export function Footer({ items, onSelectSection }: FooterProps) {
  const handleLinkClick = (id: string) => {
    onSelectSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#ffffff] border-t border-[#e2e8f0]">
      <div className="layout-container py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-[18px] font-extrabold text-[#111827] tracking-tight">
            SILENT 350
          </span>
          <p className="text-[14px] text-[#4b5563]">
            대학생과 수험생을 위한 초경량 무소음 3단 각도 조절 독서대
          </p>
        </div>

        <nav aria-label="하단 메뉴" className="flex flex-wrap items-center gap-6">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="text-[14px] font-medium text-[#4b5563] hover:text-[#111827] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#e2e8f0]">
        <div className="layout-container py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13px] text-[#4b5563]">
          <span>SILENT 350 Study Equipment</span>
          <span>정숙하고 지속 가능한 학습 환경을 지향합니다.</span>
        </div>
      </div>
    </footer>
  );
}
