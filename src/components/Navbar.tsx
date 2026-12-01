import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  items: NavItem[];
  activeSection: string;
  onSelectSection: (id: string) => void;
}

export function Navbar({ items, activeSection, onSelectSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#ffffff] border-b border-[#e2e8f0]">
      <div className="layout-container h-16 flex items-center justify-between gap-8">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('overview');
          }}
          className="text-[18px] font-extrabold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e40af]"
        >
          SILENT 350
        </a>

        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-6">
          {items.map((item) => {
            const isSelected = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isSelected ? 'page' : undefined}
                className={`py-1 text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e40af] ${
                  isSelected
                    ? 'font-bold text-[#1e40af] border-[#1e40af]'
                    : 'font-medium text-[#4b5563] border-transparent hover:text-[#111827]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('inquiry')}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-[14px] font-bold text-[#ffffff] bg-[#1e40af] hover:bg-[#1e3a8a] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
          >
            구매 문의
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#111827] hover:bg-[#f8fafc] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e40af]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#ffffff] border-t border-[#e2e8f0]">
          <div className="layout-container py-4 flex flex-col gap-2">
            {items.map((item) => {
              const isSelected = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`min-h-[44px] flex items-center px-3 rounded-md text-[15px] whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#f8fafc] font-bold text-[#1e40af]'
                      : 'font-medium text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('inquiry')}
              className="mt-2 min-h-[44px] w-full flex items-center justify-center px-5 py-2.5 text-[15px] font-bold text-[#ffffff] bg-[#1e40af] hover:bg-[#1e3a8a] rounded-md transition-colors cursor-pointer"
            >
              구매 문의
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
