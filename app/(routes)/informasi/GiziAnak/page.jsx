import { getAllArticles } from "@/lib/giziAnak";
import ArticleCard from "@/components/gizi-anak/ArticleCard";
import ArticleSidebar from "@/components/gizi-anak/ArticleSidebar";

export const metadata = {
  title: "Gizi Anak | Teman SiGIZI",
  description: "Artikel seputar gizi anak, stunting, dan pola asuh sehat.",
};

const GiziAnak = () => {
  const articles = getAllArticles();

  return (
    <section className="max-w-6xl mx-auto py-10 px-4 md:px-8 lg:px-6">
      <div className="md:flex md:gap-8 md:items-start">
        <div className="flex-1 space-y-5">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} basePath="/informasi/GiziAnak" />
          ))}
        </div>

        <ArticleSidebar recentArticles={articles.slice(0, 4)} basePath="/informasi/GiziAnak" />
      </div>
    </section>
  );
};

export default GiziAnak;