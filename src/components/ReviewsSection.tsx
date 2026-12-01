interface ReviewItem {
  id: string;
  quote: string;
  author: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    quote:
      '중간고사 기간 내내 열람실에서 썼는데 각도 바꿀 때 소리가 전혀 안 나서 정말 편해요.',
    author: '경영학과 2학년 김OO (예시 후기)',
  },
  {
    id: 'review-2',
    quote:
      '가방에 넣고 다녀도 어깨가 안 무겁고, 55도로 세우면 아이패드 필기할 때도 딱 좋습니다.',
    author: '컴퓨터공학과 3학년 이OO (예시 후기)',
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-[#ffffff] border-b border-[#e2e8f0]">
      <div className="layout-container section-spacing">
        <div className="flex flex-col gap-3 max-w-[680px] mb-12">
          <h2>사용자 후기</h2>
          <p className="text-[14px] text-[#4b5563]">
            ※ 아래 내용은 이해를 돕기 위한 예시 후기입니다.
          </p>
        </div>

        <div className="responsive-grid-2 items-stretch">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-[16px] text-[#111827] leading-[1.75]">
                "{review.quote}"
              </blockquote>
              <figcaption className="pt-4 border-t border-[#e2e8f0] text-[14px] font-medium text-[#4b5563]">
                - {review.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
