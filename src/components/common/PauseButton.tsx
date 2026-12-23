type PauseButtonProps = {
  size: "sm" | "md" | "lg";
  isPlaying: boolean;
  label: string;
  onClick: () => void;
  className: string;
};

// 크기 sm: 12px, md: 20px, lg: 28px

const sizeClass = {
  sm: "size-3",
  md: "size-5",
  lg: "size-7",
};

function PauseButton({
  size,
  isPlaying,
  label,
  onClick,
  className = "",
}: PauseButtonProps) {
  return (
    <button
      type="button"
      aria-label={`${label} ${isPlaying ? "정지" : "재생"}`}
      onClick={onClick}
      className={`${className} ${sizeClass[size]} cursor-pointer text-on-primary`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-full fill-current"
      >
        {isPlaying ? (
          <>
            <rect x="5" y="3" width="5" height="18" rx="2.5" />
            <rect x="14" y="3" width="5" height="18" rx="2.5" />
          </>
        ) : (
          <path d="M20.2589 10.7397C21.247 11.3156 21.247 12.6844 20.2589 13.2603L7.35603 20.781C6.32416 21.3824 5 20.6741 5 19.5207L5 4.4793C5 3.32588 6.32416 2.61757 7.35604 3.21902L20.2589 10.7397Z" />
        )}
      </svg>
    </button>
  );
}

export default PauseButton;
