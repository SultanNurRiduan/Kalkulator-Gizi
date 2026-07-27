import { getAllArticles } from "@/lib/giziUmum";
import ArticleCard from "@/components/gizi-anak/ArticleCard";
import ArticleSidebar from "@/components/gizi-anak/ArticleSidebar";

export const metadata = {
  title: "Gizi Umum | Teman SiGIZI",
  description: "Artikel seputar gizi seimbang dan pola hidup sehat untuk umum.",
};

const GiziUmum = () => {
  const articles = getAllArticles();

  return (
    <section className="max-w-6xl mx-auto py-10 px-4 md:px-8 lg:px-6">
      <div className="md:flex md:gap-8 md:items-start">
        <div className="flex-1 space-y-5">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} basePath="/informasi/GiziUmum" />
          ))}
        </div>

        <ArticleSidebar recentArticles={articles.slice(0, 4)} basePath="/informasi/GiziUmum" />
      </div>
    </section>
  );
};

export default GiziUmum;