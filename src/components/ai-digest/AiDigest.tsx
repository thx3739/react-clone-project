import { Swiper, SwiperSlide } from "swiper/react";
import { aiCards } from "../../data/aiCards";
import SectionTitle from "../common/SectionTitle";
import AiCard from "./AiCard";
import { Navigation, Pagination } from "swiper/modules";
import ArrowButton from "../common/ArrowButton";

// 영역 배경 그림
const background =
  "bg-[url(/assets/images/bg_ai_digest.png),linear-gradient(180deg,#e9f0fe_0%,rgb(242_246_255/0.6)_123.06%)] bg-[position:calc(50%+290px)_0,0_0] bg-no-repeat";

// 카드가 5장 뿐이라서 loop를 위해 복사
const loopCards = aiCards.concat(aiCards);

// 점 모양 페이지네이션 스타일
const bulletClass = "h-2 rounded-full";
const bulletOff = "w-2 bg-[#8e8e8e]";
const bulletOn = "w-4 bg-on-surface-strong";

function AiDigest() {
  return (
    <section className={`pt-21.75 ${background}`}>
      <div className="flex mx-auto w-content items-center gap-3">
        <SectionTitle>
          AI가 지금 막, <strong>여행기사ㆍ사용자 후기를 요약했어요.</strong>
        </SectionTitle>

        {/* (i) 안내 버튼 */}
        <button
          type="button"
          aria-label="AI 요약 안내"
          className="size-5 cursor-pointer"
        >
          <img src="/assets/icons/guide_info32.svg" alt="안내 버튼" />
        </button>
      </div>

      <Swiper
        className="pt-9.25! pb-21.5!"
        modules={[Navigation, Pagination]}
        slidesPerView="auto"
        centeredSlides={true}
        spaceBetween={24}
        loop={true}
        navigation={{ prevEl: ".ai-prev", nextEl: ".ai-next" }}
        pagination={{
          el: ".ai-pagination",
          type: "custom",
          renderCustom: (_swiper, current) => {
            return aiCards
              .map(
                (_card, index) =>
                  `<span class="${bulletClass} ${index === (current - 1) % aiCards.length ? bulletOn : bulletOff}"></span>`,
              )
              .join("");
          },
        }}
      >
        {loopCards.map((card, index) => (
          <SwiperSlide key={index} className="h-94! w-102.5!">
            <AiCard
              kind={card.kind}
              title={card.title}
              summary={card.summary}
              image={card.image}
            />
          </SwiperSlide>
        ))}

        {/* 이전, 다음 버튼 */}
        <div className="absolute top-56.5 left-1/2 z-5 w-content -translate-x-1/2">
          <ArrowButton
            direction="prev"
            size="lg"
            label="이전 카드"
            className="ai-prev absolute top-0 -left-4.75"
          />
          <ArrowButton
            direction="next"
            size="lg"
            label="다음 카드"
            className="ai-next absolute top-0 -right-4.75"
          />
        </div>

        {/* 점 모양 페이지네이션 */}
        <div className="ai-pagination absolute bottom-12.5 left-0 z-5 flex w-full justify-center gap-2"></div>
      </Swiper>
    </section>
  );
}

export default AiDigest;
