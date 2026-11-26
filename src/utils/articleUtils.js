
export function searchArticles(articles, searchTerm) {
  if (!searchTerm?.trim()) {
    return articles;
  }

  const query = searchTerm.toLowerCase().trim();

  return articles.filter((article) => {
    return (
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query) ||
      article.author.name.toLowerCase().includes(query) ||
      article.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      )
    );
  });
}

export function filterArticlesByCategory(articles, category) {
  if (!category || category === 'All') {
    return articles;
  }

  return articles.filter(
    (article) => article.category === category
  );
}

export function filterArticlesByTag(articles, tag) {
  if (!tag || tag === 'All') {
    return articles;
  }

  return articles.filter((article) =>
    article.tags.includes(tag)
  );
}

export function sortArticles(articles, sortBy = 'newest') {
  const sortedArticles = [...articles];

  switch (sortBy) {
    case 'oldest':
      return sortedArticles.sort(
        (a, b) =>
          new Date(a.publishedAt) - new Date(b.publishedAt)
      );

    case 'popular':
      return sortedArticles.sort(
        (a, b) => (b.views || 0) - (a.views || 0)
      );

    case 'newest':
    default:
      return sortedArticles.sort(
        (a, b) =>
          new Date(b.publishedAt) - new Date(a.publishedAt)
      );
  }
}
