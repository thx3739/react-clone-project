type HeroArrowButtonProps = {
 direction: "prev" | "next";
};

// 지름 56px 반투명 검정 원 — 원본 1920px 측정 (docs/reference/hero.md)
const buttonClass =
 "absolute top-0.5 flex size-14 cursor-pointer items-center justify-center rounded-full bg-[rgb(0_0_0/40%)] text-on-primary shadow-[1px_1px_6px_rgb(26_26_26/12%)] backdrop-blur-[5px] hover:bg-surface hover:text-on-surface-strong";

function HeroArrowButton({ direction }: HeroArrowButtonProps) {
 const isPrev = direction === "prev";

 return (
  <button
   type="button"
   aria-label={isPrev ? "이전 슬라이드" : "다음 슬라이드"}
   className={`hero-${direction} ${buttonClass} ${isPrev ? "left-14" : "right-14"}`}
  >
   {/* 오른쪽 화살표 하나를 그리고, 이전 버튼은 180도 돌려 써요 */}
   <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={isPrev ? "size-6 rotate-180" : "size-6"}
   >
    <path
     d="M5 12L19 12M12 5L19 12L12 19"
     stroke="currentColor"
     strokeWidth="2.5"
     strokeLinecap="round"
     strokeLinejoin="round"
    />
   </svg>
  </button>
 );
}

export default HeroArrowButton;
