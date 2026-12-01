import { useState } from 'react';

interface AngleLevel {
  id: 'step1' | 'step2' | 'step3';
  stepLabel: string;
  shortTitle: string;
  title: string;
  useCase: string;
  description: string;
  visualTiltDeg: number;
  notchIndex: number;
}

const ANGLE_LEVELS: AngleLevel[] = [
  {
    id: 'step1',
    stepLabel: '1단',
    shortTitle: '필기 및 요약 중심',
    title: '1단 각도 — 필기와 문제 풀이에 맞춘 완만한 기울기',
    useCase: '전공 노트 요약 · 기출문제 풀이 · 밑줄 작업',
    description:
      '책상 면에 가깝게 완만한 기울기를 형성하여 교재를 거치한 상태에서도 손목에 무리 없이 바로 메모하거나 밑줄을 그을 수 있는 단계입니다.',
    visualTiltDeg: -22,
    notchIndex: 0,
  },
  {
    id: 'step2',
    stepLabel: '2단',
    shortTitle: '일반 독서 및 강의 복습',
    title: '2단 각도 — 가장 보편적인 시선 높이를 위한 표준 기울기',
    useCase: '일반 교재 학습 · 강의 자료 복습 · 문제지 대조',
    description:
      '고개를 과도하게 숙이지 않으면서도 책장을 넘기기 편한 균형 잡힌 각도입니다. 노트북이나 필기 노트를 앞쪽에 두고 번갈아 보기에 알맞습니다.',
    visualTiltDeg: -40,
    notchIndex: 1,
  },
  {
    id: 'step3',
    stepLabel: '3단',
    shortTitle: '장시간 정독 및 이론 암기',
    title: '3단 각도 — 목과 어깨 부담을 줄여주는 높은 정독 기울기',
    useCase: '전공 원서 정독 · 기본서 회독 · 장시간 암기 학습',
    description:
      '교재 지면을 사용자의 눈높이에 가깝게 세워주어 장시간 이론서를 정독하거나 회독할 때 시선이 아래로 꺾이는 부담을 덜어줍니다.',
    visualTiltDeg: -58,
    notchIndex: 2,
  },
];

export function AngleSimulatorSection() {
  const [selectedId, setSelectedId] = useState<'step1' | 'step2' | 'step3'>('step2');
  const activeLevel = ANGLE_LEVELS.find((level) => level.id === selectedId) ?? ANGLE_LEVELS[1];

  return (
    <section id="angles" className="bg-[#f8fafc] border-y border-[#e2e8f0]">
      <div className="layout-container section-spacing">
        <div className="flex flex-col gap-4 max-w-[680px] mb-12">
          <h2>학습 목적에 맞춰 전환하는 3단 각도 조절</h2>
          <p className="text-[16px] text-[#4b5563]">
            필기할 때와 정독할 때 필요한 시선 높이는 다릅니다. 각 단계를 눌러 학습 상황별 거치 형태를 확인해 보세요.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="3단 각도 선택"
          className="inline-flex flex-wrap gap-2 p-1.5 bg-[#ffffff] border border-[#e2e8f0] rounded-lg mb-8"
        >
          {ANGLE_LEVELS.map((level) => {
            const isSelected = level.id === activeLevel.id;
            return (
              <button
                key={level.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(level.id)}
                className={`min-h-[40px] px-4 py-2 text-[15px] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af] ${
                  isSelected
                    ? 'bg-[#1e40af] text-[#ffffff] font-bold'
                    : 'bg-transparent text-[#4b5563] font-medium hover:text-[#111827] hover:bg-[#f8fafc]'
                }`}
              >
                {level.stepLabel} · {level.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="responsive-grid-2 items-stretch bg-[#ffffff] border border-[#e2e8f0] rounded-lg p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-bold text-[#1e40af]">
                선택된 단계 · {activeLevel.stepLabel}
              </p>
              <h3>{activeLevel.title}</h3>
              <p className="text-[16px] text-[#4b5563]">
                {activeLevel.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#e2e8f0] flex flex-col gap-1">
              <span className="text-[13px] font-medium text-[#4b5563]">추천 학습 활동</span>
              <span className="text-[15px] font-bold text-[#111827]">{activeLevel.useCase}</span>
            </div>
          </div>

          <div
            aria-label={`${activeLevel.stepLabel} 측면 거치 도식`}
            className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-6 flex flex-col items-center justify-center min-h-[260px]"
          >
            <svg
              viewBox="0 0 360 220"
              className="w-full max-w-[340px] h-auto"
              role="img"
              aria-hidden="true"
            >
              {/* 책상 기준선 */}
              <line x1="24" y1="184" x2="336" y2="184" stroke="#cbd5e1" strokeWidth="2" />

              {/* 바닥 받침 프레임 */}
              <rect x="70" y="174" width="210" height="10" rx="3" fill="#111827" />

              {/* 3단 고정 홈 표시 */}
              {[0, 1, 2].map((idx) => {
                const notchX = 212 + idx * 24;
                const isActiveNotch = idx === activeLevel.notchIndex;
                return (
                  <g key={idx}>
                    <rect
                      x={notchX}
                      y="170"
                      width="10"
                      height="6"
                      rx="1.5"
                      fill={isActiveNotch ? '#1e40af' : '#94a3b8'}
                    />
                    <text
                      x={notchX + 5}
                      y="204"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isActiveNotch ? '700' : '400'}
                      fill={isActiveNotch ? '#1e40af' : '#4b5563'}
                    >
                      {idx + 1}단
                    </text>
                  </g>
                );
              })}

              {/* 회전하는 독서대 판 및 책 */}
              <g
                style={{
                  transformOrigin: '84px 176px',
                  transform: `rotate(${activeLevel.visualTiltDeg}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* 책 받침 판 */}
                <rect x="84" y="166" width="170" height="8" rx="3" fill="#1e40af" />
                {/* 하단 책 걸이 턱 */}
                <rect x="84" y="148" width="8" height="26" rx="2" fill="#1e40af" />
                {/* 펼쳐진 책 측면 실루엣 */}
                <rect x="96" y="150" width="144" height="14" rx="2" fill="#ffffff" stroke="#4b5563" strokeWidth="1.5" />
                <line x1="104" y1="157" x2="232" y2="157" stroke="#cbd5e1" strokeWidth="1.5" />
              </g>

              {/* 무소음 힌지 축 */}
              <circle cx="84" cy="176" r="7" fill="#ffffff" stroke="#1e40af" strokeWidth="3" />
            </svg>
            <p className="mt-2 text-[13px] text-[#4b5563] text-center">
              무소음 마찰 힌지 기준 · {activeLevel.stepLabel} 거치 상태
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
