
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Clock3 } from 'lucide-react';

import useArticles from '../../hooks/useArticles';
import { formatDate } from '../../utils/dateUtils';
import { getReadingTime } from '../../utils/textUtils';
import { useBookmarks } from '../../context/useBookmarks';

import './FeaturedArticles.css';

function FeaturedArticles() {
  const { articles, loading, error } = useArticles();
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const featuredArticles = articles.filter(
    (article) => article.featured
  );

  return (
    <section className="featured-articles-section">
      <Container>
        <div className="featured-section-header">
          <div>
            <span className="featured-section-label">
              HANDPICKED FOR YOU
            </span>

            <h2 className="featured-section-title">
              Featured Articles
            </h2>

            <p className="featured-section-description">
              Explore our handpicked articles covering programming,
              web development, and the latest technology.
            </p>
          </div>

          <Link to="/articles" className="featured-view-all">
            View All Articles
            <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <p className="text-center py-5">Loading featured articles...</p>
        ) : error ? (
          <div className="text-center py-5" role="alert">
            <p>Unable to load featured articles.</p>
            <p>{error}</p>
          </div>
        ) : featuredArticles.length === 0 ? (
          <p className="text-center py-5">
            No featured articles available right now.
          </p>
        ) : (
          <Row className="g-4">
            {featuredArticles.map((article) => {
              const bookmarked = isBookmarked(article.slug);

              return (
                <Col key={article.id} lg={3} md={6} sm={6}>
                  <article className="featured-article-card">
                    <div className="featured-article-image-wrapper">
                      <Link to={`/articles/${article.slug}`}>
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="featured-article-image"
                          loading="lazy"
                        />
                      </Link>

                      <span className="featured-article-category">
                        {article.category}
                      </span>

                      <button
                        type="button"
                        className={`featured-bookmark-button ${
                          bookmarked ? 'is-bookmarked' : ''
                        }`}
                        onClick={() => toggleBookmark(article)}
                        aria-label={
                          bookmarked
                            ? 'Remove article from bookmarks'
                            : 'Add article to bookmarks'
                        }
                        aria-pressed={bookmarked}
                      >
                        <Bookmark
                          size={18}
                          fill={bookmarked ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <div className="featured-article-content">
                      <div className="featured-article-meta">
                        <span>{formatDate(article.publishedAt)}</span>
                        <span className="meta-separator">•</span>
                        <span className="reading-time">
                          <Clock3 size={14} />
                          {getReadingTime(article.readingTime)}
                        </span>
                      </div>

                      <h3 className="featured-article-title">
                        <Link to={`/articles/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>

                      <p className="featured-article-excerpt">
                        {article.excerpt}
                      </p>

                      <div className="featured-article-footer">
                        <div className="featured-author">
                          <img
                            src={article.author.avatar}
                            alt={article.author.name}
                            loading="lazy"
                          />

                          <div>
                            <strong>{article.author.name}</strong>
                            <span>{article.author.role}</span>
                          </div>
                        </div>

                        <Link
                          to={`/articles/${article.slug}`}
                          className="featured-read-more"
                          aria-label={`Read ${article.title}`}
                        >
                          <ArrowRight size={19} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Col>
              );
            })}
          </Row>
        )}

        <div className="featured-bottom-action">
          <Button
            as={Link}
            to="/articles"
            variant="outline-primary"
            className="featured-all-button"
          >
            Explore All Articles
            <ArrowRight size={17} />
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default FeaturedArticles;
