import { useParams } from "react-router";
import { articles } from "../data/articles";
import NotFoundPage from "./NotFoundPage";
import ArticleHeader from "../components/detail/ArticleHeader";
import ArticleStats from "../components/detail/ArticleStats";
import ArticleSection from "../components/detail/ArticleSection";

function DetailPage() {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  if (!article) return <NotFoundPage message="기사를 찾을 수 없어요." />;

  return (
    <main className="pt-header">
      <article className="mx-auto w-235 pt-13 text-detail-text">
        <ArticleHeader
          title={article.title}
          region={article.region}
          date={article.date}
        />
        <div className="pt-10">
          <ArticleStats
            likeCount={article.likeCount}
            viewCount={article.viewCount}
          />
        </div>
        <div className="pt-10 text-center text-detail-body">
          {article.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {article.sections.map((section) => (
          <ArticleSection
            key={section.title}
            title={section.title}
            image={section.image}
            text={section.text}
          />
        ))}
      </article>
    </main>
  );
}

export default DetailPage;
