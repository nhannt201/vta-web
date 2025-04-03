import { newsItems } from "@/data/mock/news";

/**
 * Find previous and next articles for navigation
 */
export const getAdjacentArticles = (currentArticleId: number | string) => {
  const currentIndex = newsItems.findIndex(
    (article) => article.id === currentArticleId
  );

  // If article not found, return empty
  if (currentIndex === -1)
    return { prevArticle: undefined, nextArticle: undefined };

  const prevArticle =
    currentIndex > 0 ? newsItems[currentIndex - 1] : undefined;
  const nextArticle =
    currentIndex < newsItems.length - 1
      ? newsItems[currentIndex + 1]
      : undefined;

  return { prevArticle, nextArticle };
};
