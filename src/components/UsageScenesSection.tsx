import { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, Maximize2 } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import sceneStudentLibraryImg from '../assets/images/scene_student_library_1795502962660.jpg';
import sceneBackpackSlimImg from '../assets/images/scene_backpack_slim_1795502961928.jpg';
import videoPosterVerticalImg from '../assets/images/video_poster_vertical_1795502962391.jpg';
import detailSilentHingeImg from '../assets/images/detail_silent_hinge_1795497270883.jpg';

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'library-study',
    src: sceneStudentLibraryImg,
    alt: '도서관 열람실에서 SILENT 350 독서대를 사용하는 대학생',
    caption: '도서관 열람실 사용 장면',
  },
  {
    id: 'backpack-carry',
    src: sceneBackpackSlimImg,
    alt: '접어서 백팩에 넣는 1.5cm 슬림한 SILENT 350 독서대',
    caption: '1.5cm 슬림 접이식 휴대 장면',
  },
];

interface VideoStep {
  label: string;
  detail: string;
  imageSrc: string;
  imageAlt: string;
}

const VIDEO_STEPS: VideoStep[] = [
  {
    label: '1단계 · 35° 필기 각도',
    detail: '전공책 거치 및 요약 필기',
    imageSrc: videoPosterVerticalImg,
    imageAlt: 'SILENT 350 세로 제품 시연 장면',
  },
  {
    label: '2단계 · 45° 무소음 전환',
    detail: '열람실 정숙 유지 각도 조절',
    imageSrc: detailSilentHingeImg,
    imageAlt: 'SILENT 350 무소음 힌지 전환 장면',
  },
  {
    label: '3단계 · 55° 정독 및 1.5cm 수납',
    detail: '바른 자세 정독 후 슬림 폴딩',
    imageSrc: sceneBackpackSlimImg,
    imageAlt: 'SILENT 350 슬림 폴딩 보관 장면',
  },
];

const TOTAL_DURATION_SEC = 9;

export function UsageScenesSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // 모달 ESC 키 닫기 및 스크롤 잠금
  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  // 9:16 영상 재생 타이머 (자동 재생 없음, 버튼 클릭 시에만 동작)
  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 0.1 >= TOTAL_DURATION_SEC) {
          setIsPlaying(false);
          return TOTAL_DURATION_SEC;
        }
        return Number((prev + 0.1).toFixed(1));
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (elapsedSec >= TOTAL_DURATION_SEC) {
      setElapsedSec(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setElapsedSec(0);
    setIsPlaying(true);
  };

  const stepIndex = Math.min(
    VIDEO_STEPS.length - 1,
    Math.floor((elapsedSec / TOTAL_DURATION_SEC) * VIDEO_STEPS.length)
  );
  const currentStep = VIDEO_STEPS[stepIndex];
  const progressPercent = Math.min(100, (elapsedSec / TOTAL_DURATION_SEC) * 100);

  const formatSeconds = (sec: number) => {
    const whole = Math.floor(sec);
    return `0:0${whole}`;
  };

  return (
    <section id="scenes" className="bg-[#f8fafc] border-b border-[#e2e8f0]">
      <div className="layout-container section-spacing">
        <div className="flex flex-col gap-4 max-w-[680px] mb-12">
          <h2>실제 학습 환경에서의 사용 장면</h2>
          <p className="text-[16px] text-[#4b5563]">
            도서관 열람실에서의 거치 모습부터 백팩 수납까지, 실제 사용 흐름을 확인해 보세요. 사진을 누르면 크게 볼 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[601px]:grid-cols-12 gap-6 items-start">
          {/* 왼쪽: 사진 2장 (4:3 비율, 클릭 시 크게 보기 모달) */}
          <div className="min-[601px]:col-span-7 flex flex-col gap-6">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="bg-[#ffffff] border border-[#e2e8f0] rounded-lg overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  aria-label={`${photo.caption} 크게 보기`}
                  className="group relative w-full aspect-[4/3] overflow-hidden bg-[#f8fafc] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1e40af]"
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    caption={photo.caption}
                    width={1200}
                    height={896}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#111827]/80 text-[#ffffff] text-[13px] font-medium"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    크게 보기
                  </span>
                </button>
                <figcaption className="px-5 py-3.5 text-[15px] font-medium text-[#111827] border-t border-[#e2e8f0]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* 오른쪽: 영상 1개 자리 (세로 9:16 비율, 자동 재생 꺼짐) */}
          <div className="min-[601px]:col-span-5 flex flex-col">
            <div className="bg-[#ffffff] border border-[#e2e8f0] rounded-lg overflow-hidden flex flex-col">
              <div className="relative w-full aspect-[9/16] bg-[#111827] overflow-hidden">
                <ResilientImage
                  src={isPlaying || elapsedSec > 0 ? currentStep.imageSrc : VIDEO_STEPS[0].imageSrc}
                  alt={isPlaying || elapsedSec > 0 ? currentStep.imageAlt : 'SILENT 350 3단 각도 조절 및 수납 시연 영상'}
                  caption="SILENT 350 사용 시연 영상"
                  width={isPlaying || elapsedSec > 0 ? (stepIndex === 0 ? 768 : 1200) : 768}
                  height={isPlaying || elapsedSec > 0 ? (stepIndex === 0 ? 1376 : 896) : 1376}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                {/* 가독성 확보용 하단 스크림 */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
                />

                {/* 중앙 재생/일시정지 버튼 (자동 재생 OFF: 방문자 클릭 시에만 재생) */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={elapsedSec >= TOTAL_DURATION_SEC ? '시연 영상 다시 재생' : '시연 영상 재생'}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#ffffff]"
                  >
                    <span className="w-16 h-16 rounded-full bg-[#1e40af] hover:bg-[#1e3a8a] text-[#ffffff] flex items-center justify-center shadow-lg transition-transform duration-150 hover:scale-105">
                      {elapsedSec >= TOTAL_DURATION_SEC ? (
                        <RotateCcw className="w-6 h-6" aria-hidden="true" />
                      ) : (
                        <Play className="w-7 h-7 ml-0.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                )}

                {/* 하단 플레이어 컨트롤 바 */}
                <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-2.5 text-[#ffffff]">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[14px] font-bold">
                      {isPlaying || elapsedSec > 0 ? currentStep.label : 'SILENT 350 사용 시연'}
                    </span>
                    <span className="text-[13px] text-[#e2e8f0]">
                      {isPlaying || elapsedSec > 0
                        ? currentStep.detail
                        : '재생 버튼을 눌러 각도 전환을 확인하세요'}
                    </span>
                  </div>

                  {/* 진행 바 */}
                  <div className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#ffffff] transition-[width] duration-100"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={isPlaying ? '일시정지' : '재생'}
                        className="min-h-[36px] px-3 py-1 rounded bg-white/15 hover:bg-white/25 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>일시정지</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{elapsedSec > 0 && elapsedSec < TOTAL_DURATION_SEC ? '계속 재생' : '재생'}</span>
                          </>
                        )}
                      </button>

                      {elapsedSec > 0 && (
                        <button
                          type="button"
                          onClick={handleReplay}
                          aria-label="처음부터 다시 재생"
                          className="min-h-[36px] px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[13px] inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <span className="text-[12px] text-[#e2e8f0] tabular-nums">
                      {formatSeconds(elapsedSec)} / 0:0{TOTAL_DURATION_SEC}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 text-[15px] font-medium text-[#111827] border-t border-[#e2e8f0]">
                9:16 세로 시연 영상 (직접 재생)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 사진 크게 보기 모달 */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-[#111827]/85 flex items-center justify-center p-0 min-[601px]:p-6"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="크게 보기 닫기"
            className="fixed top-4 right-4 z-10 w-11 h-11 rounded-md bg-[#111827]/90 hover:bg-[#1e40af] text-[#ffffff] border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffffff]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full min-[601px]:max-w-[900px] bg-[#ffffff] min-[601px]:rounded-lg overflow-hidden shadow-2xl"
          >
            <div className="w-full aspect-[4/3] bg-[#f8fafc]">
              <ResilientImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                caption={selectedPhoto.caption}
                width={1200}
                height={896}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-5 py-4 bg-[#ffffff] border-t border-[#e2e8f0] flex items-center justify-between gap-4">
              <p className="text-[15px] font-medium text-[#111827]">{selectedPhoto.alt}</p>
              <span className="text-[13px] text-[#4b5563] whitespace-nowrap shrink-0 hidden min-[601px]:inline">
                ESC 또는 바깥 영역을 눌러 닫기
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
