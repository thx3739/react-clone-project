import type { ArticleSectionData } from "../../data/articles";

function ArticleSection({ title, image, text }: ArticleSectionData) {
  return (
    <section className="pt-7.5">
      <h3 className="flex gap-3.75 text-headline-md leading-compact tracking-normal">
        {/* 소제목 앞에 막대 4*22px */}
        <span className="mt-1.5 h-5.5 w-1 shrink-0 bg-[#0a97cd]"></span>
      </h3>

      {image && (
        <img
          src={image}
          alt=""
          className="mx-auto mt-10 h-137.5 w-206.25 object-cover"
        />
      )}

      <p className="mt-7.5 text-detail-body">{text}</p>
    </section>
  );
}

export default ArticleSection;
