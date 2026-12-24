export type AiCardProps = {
  kind: "article" | "review";
  title: string;
  summary: string;
  image: string;
};

// 카드 종류마다 배지의 내용이 바뀐다(article: 여행기사, review: 사용자 후기)
const badges = {
  article: { label: "여행기사", icon: "/assets/icons/file_text16.svg" },
  review: { label: "사용자 후기", icon: "/assets/icons/chat_fill.svg" },
};

function AiCard({ kind, title, summary, image }: AiCardProps) {
  const badge = badges[kind];

  return (
    <div
      className="relative h-full overflow-hidden rounded-[20px] bg-surface px-9
  pt-13 shadow-[0_0_20px_#d0dbf0]"
    >
      {/* 배지 */}
      <em
        className="absolute top-0 left-9 flex h-8 items-center gap-1
   rounded-b-[4px] bg-primary px-2 text-body-sm leading-[1.4] font-bold
   tracking-normal text-on-primary not-italic"
      >
        <img src={badge.icon} alt={badge.label} className="size-4" />
        {badge.label}
      </em>

      {/* 동그란 사진 */}
      <span className="absolute top-13 left-9 size-13 overflow-hidden rounded-full">
        <img src={image} alt={title} className="size-full object-cover" />
      </span>

      {/* 제목 */}
      <div className="ml-17 flex h-13 items-center">
        <strong
          className="line-clamp-2 text-title-md leading-6.5 font-semibold
    tracking-tighter text-primary"
        >
          {title}
        </strong>
      </div>

      {/* 요약 */}
      <p className="mt-5 line-clamp-6 border-t border-border pt-4.25 text-on-surface-muted">
        {summary}
      </p>

      {/* 바로 가기 */}
      <a
        href="#"
        className="absolute bottom-9 left-9 flex h-8 items-center
      rounded-full bg-surface-muted px-3 text-body-sm leading-3.5 
      font-bold tracking-normal"
      >
        바로가기
      </a>
    </div>
  );
}

export default AiCard;
