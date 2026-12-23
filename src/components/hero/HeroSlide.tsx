// 7장 5절 — 히어로 슬라이드 한 장의 모양. 내용(slide)과 지금 카드인지(isActive)를 받아 그려요.
// Figma 컴포넌트 HeroSlide 와 짝: 속성 title·subtitle = slide 의 값, state(active/inactive) = isActive
import type { HeroSlideData } from "../../data/heroSlides";

type HeroSlideProps = {
 slide: HeroSlideData;
 isActive: boolean;
};

// 지금 카드 아래쪽을 어둡게 — 원본 .swiper-slide-active::after 의 그라데이션 그대로
const shade =
 "bg-[linear-gradient(180deg,rgb(0_0_0/0)_20.32%,rgb(0_0_0/0.008)_26.35%,rgb(0_0_0/0.03)_32.38%,rgb(0_0_0/0.07)_38.41%,rgb(0_0_0/0.125)_44.44%,rgb(0_0_0/0.196)_50.46%,rgb(0_0_0/0.282)_56.49%,rgb(0_0_0/0.376)_62.52%,rgb(0_0_0/0.475)_68.55%,rgb(0_0_0/0.57)_74.58%,rgb(0_0_0/0.655)_80.61%,rgb(0_0_0/0.725)_86.64%,rgb(0_0_0/0.78)_92.67%,rgb(0_0_0/0.82)_98.7%,rgb(0_0_0/0.843)_104.73%,rgb(0_0_0/0.85)_110.76%)]";

// 글자가 나타나는 움직임 — 원본: opacity · 위치 0.6초, ease
const reveal = "transition-[opacity,translate] duration-600 ease-[ease]";

function HeroSlide({ slide, isActive }: HeroSlideProps) {
 return (
  <>
   <img src={slide.image} alt="" className="size-full object-cover" />
   {/* 지금 카드에만 그라데이션 */}
   <span
    className={`absolute inset-0 ${shade} ${isActive ? "block" : "hidden"}`}
   ></span>
   <a href="#" className="absolute bottom-12 left-12 z-5 w-157.5">
    <strong
     className={`mt-10 line-clamp-2 text-display-lg whitespace-pre-line text-on-primary ${reveal} ${isActive ? "translate-x-0 opacity-100 delay-100" : "translate-x-25 opacity-0"}`}
    >
     {slide.title}
    </strong>
    <em
     className={`block truncate pt-2.25 text-title-md leading-6 text-on-primary/75 not-italic ${reveal} ${isActive ? "translate-x-0 opacity-100 delay-200" : "translate-x-25 opacity-0"}`}
    >
     {slide.subtitle}
    </em>
    <span
     className={`mt-7.75 inline-flex h-8 items-center gap-0.75 rounded-sm border border-on-primary/50 px-4 text-body-sm leading-8 text-on-primary ${reveal} ${isActive ? "translate-x-0 opacity-100 delay-300" : "translate-x-25 opacity-0"}`}
    >
     자세히 보기
     <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-4 -rotate-90"
     >
      <path
       d="M19 9L12 16L5 9"
       stroke="currentColor"
       strokeWidth="2"
       strokeLinecap="round"
       strokeLinejoin="round"
      />
     </svg>
    </span>
   </a>
  </>
 );
}

export default HeroSlide;
