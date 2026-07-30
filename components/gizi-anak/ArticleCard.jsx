import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const ArticleCard = ({ article, basePath = "/informasi/GiziAnak" }) => {
  return (
    <article className="group bg-white rounded-xl border border-black/5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
      <div className="flex flex-col md:flex-row gap-5 p-5 md:p-6">
        <div className="flex-1 min-w-0 order-2 md:order-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="shrink-0 w-14 h-14 rounded-lg bg-primary-dark text-white flex flex-col items-center justify-center leading-none shadow-sm">
              <span className="text-lg font-bold">{article.date.day}</span>
              <span className="text-[10px] uppercase tracking-wide">
                {article.date.month}, {article.date.year}
              </span>
            </div>
          </div>

          <h2 className="text-base md:text-lg font-bold text-foreground leading-snug">
            <Link
              href={`${basePath}/${article.slug}`}
              className="group-hover:text-primary-dark transition-colors"
            >
              {article.title}
            </Link>
          </h2>

          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>

          <Link
            href={`${basePath}/${article.slug}`}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-white transition-colors">
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
            Read More
          </Link>
        </div>

        {article.image && (
          <div className="order-1 md:order-2 w-full md:w-56 shrink-0">
            <div className="relative w-full aspect-video md:aspect-square rounded-lg overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 224px"
                quality={75}
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default ArticleCard;