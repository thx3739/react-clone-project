import { useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { heroSlides } from "../../data/heroSlides";
import HeroArrowButton from "./HeroArrowButton";
import HeroSlide from "./HeroSlide";
import PauseButton from "../common/PauseButton";

function Hero() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // 버튼을 누르면: 재생중이면 멈추고, 멈춰 있으면 다시 재생
  // 이벤트 핸들러
  function handlePauseClick() {
    if (isPlaying) {
      swiper?.autoplay.stop();
    } else {
      swiper?.autoplay.start();
    }
  }

  return (
    <section>
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView="auto"
        centeredSlides={true}
        spaceBetween={16}
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
        pagination={{
          el: ".hero-pagination",
          type: "fraction",
          renderFraction: (currentClass, totalClass) =>
            `<span class="${currentClass} text-on-primary"></span> / <span class="${totalClass}"></span>`,
        }}
        onSwiper={setSwiper}
        onAutoplayStart={() => setIsPlaying(true)}
        onAutoplayStop={() => setIsPlaying(false)}
      >
        {heroSlides.map((slide) => (
          <SwiperSlide
            key={slide.id}
            className="h-156.5! w-235! overflow-hidden rounded-lg"
          >
            {({ isActive }) => <HeroSlide slide={slide} isActive={isActive} />}
          </SwiperSlide>
        ))}

        {/* 이전 다음 버튼 */}
        <div className="absolute top-70.75 left-1/2 z-5 h-15 w-content -translate-x-1/2">
          <HeroArrowButton direction="prev" />
          <HeroArrowButton direction="next" />
        </div>

        {/* 숫자 페이지네이션, 정지/재생 버튼 */}
        <div className="absolute bottom-0 left-1/2 z-5 h-4 w-235 -translate-x-1/2">
          <div className="hero-pagination  absolute right-21 bottom-14 flex h-4 items-center gap-2 text-[20px] leading-4 tracking-normal text-on-primary/50"></div>
          <PauseButton
            size="md"
            isPlaying={isPlaying}
            label="메인 슬라이드 자동 넘김"
            onClick={handlePauseClick}
            className="absolute right-12 bottom-13.5"
          />
        </div>
      </Swiper>
    </section>
  );
}

export default Hero;
