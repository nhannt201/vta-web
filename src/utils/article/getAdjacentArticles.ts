import { newsItems } from "@/data/mock/news";

/**
 * Find previous and next articles for navigation
 */
export const getAdjacentArticles = (currentArticleId: number | string) => {
  const currentIndex = newsItems.findIndex(
    (article) => article.id === currentArticleId,
  );

  // If article not found, return empty
  if (currentIndex === -1) return { prevArticle: null, nextArticle: null };

  const prevArticle = currentIndex > 0 ? newsItems[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < newsItems.length - 1 ? newsItems[currentIndex + 1] : null;

  return { prevArticle, nextArticle };
};
