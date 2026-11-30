
import { useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import {
  Container,
  Form,
  InputGroup,
  Pagination,
} from 'react-bootstrap';

import {
  BookOpen,
  Code2,
  Search,
  X,
  Tags,
  ArrowUpDown,
} from 'lucide-react';

import {
  articleCategories,
  articleTags,
} from '../../data/articles';

import {
  searchArticles,
  filterArticlesByCategory,
  filterArticlesByTag,
  sortArticles,
} from '../../utils/articleUtils';

import ArticleCard from '../../components/articles/ArticleCard';
import useArticles from '../../hooks/useArticles';

import './Articles.css';

const ARTICLES_PER_PAGE = 6;

function Articles() {
  const {
    articles,
    loading,
    error,
  } = useArticles();

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearchTerm = searchParams.get('search') || '';

  const [searchState, setSearchState] = useState({
    urlSearchTerm,
    value: urlSearchTerm,
  });

  const searchTerm =
    searchState.urlSearchTerm === urlSearchTerm
      ? searchState.value
      : urlSearchTerm;

  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get('category') || 'All'
  );

  const [selectedTag, setSelectedTag] = useState(
    () => searchParams.get('tag') || 'All'
  );

  // Search, filter, and sort articles
  const filteredArticles = useMemo(() => {
    let result = searchArticles(articles, searchTerm);

    if (selectedCategory !== 'All') {
      result = filterArticlesByCategory(result, selectedCategory);
    }

    if (selectedTag !== 'All') {
      result = filterArticlesByTag(result, selectedTag);
    }

    return sortArticles(result, sortBy);
  }, [
    articles,
    searchTerm,
    selectedCategory,
    selectedTag,
    sortBy,
  ]);

  // Calculate pagination
  const totalPages = Math.ceil(
    filteredArticles.length / ARTICLES_PER_PAGE
  );

  const totalArticles = filteredArticles.length;

  // Get articles for the current page
  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;

    return filteredArticles.slice(
      startIndex,
      startIndex + ARTICLES_PER_PAGE
    );
  }, [filteredArticles, currentPage]);

  const hasActiveFilters =
    searchTerm ||
    selectedCategory !== 'All' ||
    selectedTag !== 'All';

  // Search handler
  function handleSearch(event) {
    setCurrentPage(1);

    setSearchState({
      urlSearchTerm,
      value: event.target.value,
    });
  }

  function clearSearch() {
    setCurrentPage(1);

    setSearchState({
      urlSearchTerm: '',
      value: '',
    });

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('search');

    setSearchParams(nextParams, { replace: true });
  }

  // Category handler
  function handleCategoryChange(event) {
    setCurrentPage(1);
    setSelectedCategory(event.target.value);
  }

  // Tag handler
  function handleTagChange(event) {
    setCurrentPage(1);
    setSelectedTag(event.target.value);
  }

  // Sorting handler
  function handleSortChange(event) {
    setCurrentPage(1);
    setSortBy(event.target.value);
  }

  // Clear all filters
  function clearFilters() {
    setCurrentPage(1);

    setSearchState({
      urlSearchTerm: '',
      value: '',
    });

    setSearchParams({}, { replace: true });

    setSelectedCategory('All');
    setSelectedTag('All');
    setSortBy('newest');
  }

  // Pagination handler
  function handlePageChange(page) {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  return (
    <div className="articles-page">
      {/* Articles Hero */}
      <section className="articles-hero">
        <Container>
          <div className="articles-hero-content">
            <div className="articles-hero-icon">
              <BookOpen size={22} />
            </div>

            <span className="articles-eyebrow">
              EXPLORE DEVSPACE
            </span>

            <h1>
              Discover Articles.
              <span> Expand Your Knowledge.</span>
            </h1>

            <p>
              Explore practical tutorials, programming guides,
              development tips, and insights to help you grow
              as a developer.
            </p>

            <div className="articles-hero-stats">
              <div>
                <Code2 size={18} />
                <span>Developer Resources</span>
              </div>

              <div>
                <BookOpen size={18} />
                <span>Practical Tutorials</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Articles Content */}
      <section className="articles-content-section">
        <Container>
          <div className="articles-content-heading">
            <div>
              <span className="articles-content-label">
                THE DEVSPACE LIBRARY
              </span>

              <h2>Explore All Articles</h2>

              <p>
                Find helpful resources and discover something new.
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="articles-search-wrapper">
            <InputGroup className="articles-search">
              <InputGroup.Text>
                <Search size={19} />
              </InputGroup.Text>

              <Form.Control
                type="search"
                placeholder="Search articles, topics, categories..."
                value={searchTerm}
                onChange={handleSearch}
                aria-label="Search articles"
              />

              {searchTerm && (
                <InputGroup.Text
                  as="button"
                  type="button"
                  className="articles-search-clear"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <X size={18} />
                </InputGroup.Text>
              )}
            </InputGroup>
          </div>

          {/* Category, Tag and Sorting Filters */}
          <div className="articles-filter-wrapper">
            <div className="articles-filter-group">
              <Form.Label htmlFor="category-filter">
                Category
              </Form.Label>

              <Form.Select
                id="category-filter"
                value={selectedCategory}
                onChange={handleCategoryChange}
              >
                <option value="All">All Categories</option>

                {articleCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Form.Select>
            </div>

            <div className="articles-filter-group">
              <Form.Label htmlFor="tag-filter">
                <Tags size={15} />
                Tag
              </Form.Label>

              <Form.Select
                id="tag-filter"
                value={selectedTag}
                onChange={handleTagChange}
              >
                <option value="All">All Tags</option>

                {articleTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </Form.Select>
            </div>

            <div className="articles-filter-group">
              <Form.Label htmlFor="sort-filter">
                <ArrowUpDown size={15} />
                Sort By
              </Form.Label>

              <Form.Select
                id="sort-filter"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Popular</option>
              </Form.Select>
            </div>

            {(selectedCategory !== 'All' ||
              selectedTag !== 'All' ||
              searchTerm ||
              sortBy !== 'newest') && (
              <button
                type="button"
                className="articles-clear-filters"
                onClick={clearFilters}
              >
                <X size={15} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Active Filter Indicators */}
          {hasActiveFilters && (
            <div className="active-filters">
              <span className="active-filters-label">
                Active Filters:
              </span>

              {searchTerm && (
                <span className="active-filter-badge">
                  Search: {searchTerm}
                </span>
              )}

              {selectedCategory !== 'All' && (
                <span className="active-filter-badge">
                  Category: {selectedCategory}
                </span>
              )}

              {selectedTag !== 'All' && (
                <span className="active-filter-badge">
                  Tag: {selectedTag}
                </span>
              )}
            </div>
          )}

          {/* Loading, Error and Articles Content */}
          {loading ? (
            <div className="text-center py-5">
              <p>Loading articles...</p>
            </div>
          ) : error ? (
            <div
              className="text-center py-5"
              role="alert"
            >
              <h3>Unable to Load Articles</h3>
              <p>{error}</p>
              <p>Please check whether the API server is running.</p>
            </div>
          ) : (
            <>
              {/* Results Count */}
              <p className="articles-search-results">
                {filteredArticles.length}{' '}
                {filteredArticles.length === 1
                  ? 'article'
                  : 'articles'}{' '}
                found
              </p>

              <p className="articles-result-count">
                Showing {paginatedArticles.length} of {totalArticles} articles
              </p>

              {/* Article Cards */}
              <div className="articles-grid">
                {filteredArticles.length > 0 ? (
                  paginatedArticles.map((article) => (
                    <ArticleCard
                      key={article.slug}
                      article={article}
                    />
                  ))
                ) : (
                  <div className="articles-empty-state">
                    <Search size={32} />

                    <h3>No articles found</h3>

                    <p>
                      Try changing your search keyword or selected filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="articles-pagination-wrapper">
                  <Pagination>
                    <Pagination.First
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(1)}
                    />

                    <Pagination.Prev
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(currentPage - 1)}
                    />

                    {Array.from(
                      { length: totalPages },
                      (_, index) => (
                        <Pagination.Item
                          key={index + 1}
                          active={currentPage === index + 1}
                          onClick={() => handlePageChange(index + 1)}
                        >
                          {index + 1}
                        </Pagination.Item>
                      )
                    )}

                    <Pagination.Next
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(currentPage + 1)}
                    />

                    <Pagination.Last
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(totalPages)}
                    />
                  </Pagination>
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </div>
  );
}

export default Articles;
