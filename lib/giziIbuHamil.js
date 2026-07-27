import { giziIbuHamilArticles } from "@/lib/data/giziIbuHamil";

const monthIndex = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5,
  Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11,
};

export function getAllArticles() {
  return [...giziIbuHamilArticles].sort((a, b) => {
    const dateA = new Date(Number(a.date.year), monthIndex[a.date.month] ?? 0, Number(a.date.day));
    const dateB = new Date(Number(b.date.year), monthIndex[b.date.month] ?? 0, Number(b.date.day));
    return dateB - dateA;
  });
}

export function getArticleBySlug(slug) {
  return giziIbuHamilArticles.find((article) => article.slug === slug) ?? null;
}

export function getRecentArticles(excludeSlug, limit = 4) {
  return getAllArticles()
    .filter((article) => article.slug !== excludeSlug)
    .slice(0, limit);
}