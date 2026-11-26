
import { API_BASE_URL } from './api';

// Fetch all articles
export async function fetchArticles() {
  const response = await fetch(`${API_BASE_URL}/articles`);

  if (!response.ok) {
    throw new Error('Failed to fetch articles.');
  }

  return response.json();
}

// Fetch a single article by slug
export async function fetchArticleBySlug(slug) {
  const articles = await fetchArticles();

  return articles.find((article) => article.slug === slug) || null;
}

// Fetch featured articles
export async function fetchFeaturedArticles() {
  const articles = await fetchArticles();

  return articles.filter((article) => article.featured);
}
