type ArrowButtonProps = {
  direction: "prev" | "next";
  size: "sm" | "lg";
  label: string;
  className: string;
};

// 크기- sm: 32px, lg: 40px
const sizeClass = {
  sm: "size-8",
  lg: "size-10",
};

function ArrowButton({
  direction,
  size,
  label,
  className = "",
}: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      // 테두리 #949499 — 원본 측정, 토큰에 없는 색이라 대괄호로 써요
      className={`${className} ${sizeClass[size]} flex cursor-pointer items-center justify-center rounded-full border border-[#949499] bg-surface text-on-surface-strong`}
    >
      {/* 아래 꺾쇠 하나를 그리고 돌려 써요: 이전 = 시계 방향 90도(왼쪽), 다음 = 반대로 90도(오른쪽) */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={
          direction === "prev" ? "size-3.5 rotate-90" : "size-3.5 -rotate-90"
        }
      >
        <path
          d="M19 9L12 16L5 9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default ArrowButton;
