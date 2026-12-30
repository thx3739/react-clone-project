type ArticlHeaderProps = {
  title: string;
  region: string;
  date: string;
};

function ArticleHeader({ title, region, date }: ArticlHeaderProps) {
  return (
    <header className="pt-1.25">
      <p
        className="text-title-md leading-compact tracking-normal
    text-detail-text-muted"
      >
        여행기사
      </p>
      <h2
        className="pt-4.75 text-center text-[36px]
      leading-compact font-extrabold tracking-base"
      >
        {title}
      </h2>

      <div
        className="flex items-center justify-center gap-2.5 pt-1
      leading-compact tracking-normal text-detail-text-muted"
      >
        <span>{region}</span>
        {/* 지역과 날짜 사이 세로 선 1*14px */}
        <span className="h-3.5 w-px bg-detail-divider"></span>
        <span>수정일 : {date}</span>
      </div>
    </header>
  );
}

export default ArticleHeader;
