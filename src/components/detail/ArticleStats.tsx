type ArticleStatsProps = {
  likeCount: number;
  viewCount: number;
};

function ArticleStats({ likeCount, viewCount }: ArticleStatsProps) {
  return (
    <div className="border-b border-detail-line pb-4.5">
      <ul
        className="flex h-5.5 items-center gap-5.5 text-label
        font-light tracking-normal text-detail-text-muted"
      >
        <li className="flex items-center gap-2">
          <img
            src="/assets/icons/heart24.svg"
            alt="좋아요"
            className="size-6"
          />
          {likeCount}
        </li>
        <li className="flex items-center gap-2">
          <img src="/assets/icons/eye24.svg" alt="조회수" className="size-6" />
          {viewCount}
        </li>
      </ul>
    </div>
  );
}

export default ArticleStats;
