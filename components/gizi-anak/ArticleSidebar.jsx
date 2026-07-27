import Link from "next/link";

const ArticleSidebar = ({ recentArticles = [], basePath = "/informasi/GiziAnak" }) => {
  return (
    <aside className="w-full md:w-72 shrink-0">
      <div className="bg-primary-dark rounded-xl shadow-sm overflow-hidden">
        <h3 className="flex items-center gap-2 text-white text-sm font-semibold uppercase tracking-wide px-5 py-4">
          <span className="text-accent">//</span> Recent Posts
        </h3>
        <ul className="bg-white">
          {recentArticles.map((article) => (
            <li key={article.slug} className="border-t border-black/5 first:border-t-0">
              <Link
                href={`${basePath}/${article.slug}`}
                className="group flex items-center justify-between gap-2 px-5 py-3.5 text-sm text-foreground/80 hover:bg-primary/5 hover:text-primary-dark transition-colors"
              >
                <span className="leading-snug">{article.title}</span>
                <span className="shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-primary-dark">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default ArticleSidebar;