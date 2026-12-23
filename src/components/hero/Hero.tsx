import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { heroSlides } from "../../data/heroSlides";
import HeroSlide from "./HeroSlide";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import HeroArrowButton from "./HeroArrowButton";

function Hero() {
 return (
  <section>
   <Swiper
    modules={[Autoplay, Navigation, Pagination]}
    slidesPerView="auto"
    centeredSlides={true}
    spaceBetween={16}
    loop={true}
    autoplay={{ delay: 3000, disableOnInteraction: true }}
    navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
    pagination={{
     el: ".hero-pagination",
     type: "fraction",
     renderFraction: (currentClass, totalClass) =>
      `<span class="${currentClass} text-on-primary"></span> / <span class="${totalClass}"></span>`,
    }}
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
    </div>
   </Swiper>
  </section>
 );
}

export default Hero;
