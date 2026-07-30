import { notFound } from "next/navigation";
import Image from "next/image";
import { getAllArticles, getArticleBySlug, getRecentArticles } from "@/lib/giziIbuHamil";
import ArticleSidebar from "@/components/gizi-anak/ArticleSidebar";
import ArticleContent from "@/components/gizi-anak/ArticleContent";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} | Teman SiGIZI`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return notFound();

  return (
    <section className="max-w-6xl mx-auto py-10 px-4 md:px-8 lg:px-6">
      <div className="md:flex md:gap-8 md:items-start">
        <article className="flex-1 min-w-0 bg-white rounded-xl border border-black/5 shadow-sm p-5 md:p-8">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-14 h-14 rounded-lg bg-primary-dark text-white flex flex-col items-center justify-center leading-none shadow-sm">
              <span className="text-lg font-bold">{article.date.day}</span>
              <span className="text-[10px] uppercase tracking-wide">
                {article.date.month}, {article.date.year}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-snug">
              {article.title}
            </h1>
          </div>

          {article.excerpt && (
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              {article.excerpt}
            </p>
          )}

          {article.image && (
            <figure className="mt-6">
              <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  quality={80}
                  priority
                  className="object-cover"
                />
              </div>
              {article.imageCaption && (
                <figcaption className="mt-2 text-xs text-[var(--muted)] italic">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="mt-6">
            <ArticleContent content={article.content} />
          </div>

          {article.source && (
            <p className="mt-8 text-sm text-[var(--muted)]">Sumber : {article.source}</p>
          )}
        </article>

        <ArticleSidebar
          recentArticles={getRecentArticles(article.slug, 4)}
          basePath="/informasi/GiziIbuHamil"
        />
      </div>
    </section>
  );
}