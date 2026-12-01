import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '도서관이나 조용한 열람실에서 각도를 바꿀 때 소리가 나지 않나요?',
    answer:
      'SILENT 350은 거친 금속 걸쇠가 부딪히는 방식 대신 부드러운 무소음 조절 구조를 채택했습니다. 조용한 열람실이나 스터디카페에서 공부 도중 각도를 변경해도 주변 학습자에게 방해가 되는 소음을 만들지 않습니다.',
  },
  {
    id: 'faq-2',
    question: '두꺼운 전공 서적이나 수험서를 올려도 안정적으로 받쳐주나요?',
    answer:
      '대학생과 수험생이 주로 사용하는 두꺼운 전공 원서와 기출문제집 거치를 기준으로 설계되었습니다. 책을 펼쳐둔 상태에서 밑줄을 긋거나 간단한 메모를 할 때도 안정적인 지지력을 유지합니다.',
  },
  {
    id: 'faq-3',
    question: '매일 가방에 넣고 도서관이나 강의실로 가지고 다니기 편한가요?',
    answer:
      '초경량 휴대 설계와 슬림한 접이식 일체형 구조를 갖추어 전공 교재 및 노트북과 함께 가방에 수납하기 수월합니다. 이동이 잦은 학생과 수험생의 일상에 부담을 덜어줍니다.',
  },
  {
    id: 'faq-4',
    question: '1단, 2단, 3단 각도는 각각 어떤 학습 상황에 알맞나요?',
    answer:
      '1단은 필기와 문제 풀이 중심의 완만한 작업에 적합하며, 2단은 일반 독서와 노트북 병행 복습에 알맞습니다. 3단은 장시간 이론서나 수험서를 정독할 때 눈높이를 편안하게 맞추어 줍니다.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#f8fafc] border-t border-[#e2e8f0]">
      <div className="layout-container section-spacing">
        <div className="flex flex-col gap-3 mb-10">
          <h2>자주 묻는 질문</h2>
          <p className="text-[16px] text-[#4b5563]">
            SILENT 350의 무소음 구조와 실제 학습 환경 활용에 대해 자주 확인하시는 내용입니다.
          </p>
        </div>

        <div className="bg-[#ffffff] border border-[#e2e8f0] rounded-lg divide-y divide-[#e2e8f0]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#f8fafc] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1e40af]"
                >
                  <span
                    className={`text-[16px] font-bold ${
                      isOpen ? 'text-[#1e40af]' : 'text-[#111827]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#4b5563] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1e40af]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="px-6 pb-6 pt-1 text-[16px] text-[#4b5563]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
