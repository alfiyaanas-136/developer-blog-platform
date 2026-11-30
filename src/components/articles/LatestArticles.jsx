
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Clock3 } from 'lucide-react';

import useArticles from '../../hooks/useArticles';
import { formatDate } from '../../utils/dateUtils';
import { getReadingTime } from '../../utils/textUtils';
import { useBookmarks } from '../../context/useBookmarks';

import './LatestArticles.css';

function LatestArticles() {
  const { articles, loading, error } = useArticles();
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const latestArticles = [...articles]
    .sort(
      (a, b) =>
        new Date(b.publishedAt) - new Date(a.publishedAt)
    )
    .slice(0, 4);

  return (
    <section className="latest-articles-section">
      <Container>
        <div className="latest-section-header">
          <div>
            <span className="latest-section-label">
              FRESH FROM THE BLOG
            </span>

            <h2 className="latest-section-title">
              Latest Articles
            </h2>

            <p className="latest-section-description">
              Stay up to date with our newest tutorials, insights,
              and ideas from the developer community.
            </p>
          </div>

          <Link to="/articles" className="latest-view-all">
            View All Articles
            <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <p className="text-center py-5">Loading latest articles...</p>
        ) : error ? (
          <div className="text-center py-5" role="alert">
            <p>Unable to load latest articles.</p>
            <p>{error}</p>
          </div>
        ) : latestArticles.length === 0 ? (
          <p className="text-center py-5">
            No articles available right now.
          </p>
        ) : (
          <Row className="g-4">
            {latestArticles.map((article) => {
              const bookmarked = isBookmarked(article.slug);

              return (
                <Col key={article.id} lg={3} md={4} sm={6}>
                  <article className="latest-article-card">
                    <div className="latest-article-image-wrapper">
                      <Link to={`/articles/${article.slug}`}>
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="latest-article-image"
                          loading="lazy"
                        />
                      </Link>

                      <span className="latest-article-category">
                        {article.category}
                      </span>

                      <button
                        type="button"
                        className={`latest-bookmark-button ${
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

                    <div className="latest-article-content">
                      <div className="latest-article-meta">
                        <span>{formatDate(article.publishedAt)}</span>

                        <span className="latest-meta-separator">•</span>

                        <span className="latest-reading-time">
                          <Clock3 size={14} />
                          {getReadingTime(article.readingTime)}
                        </span>
                      </div>

                      <h3 className="latest-article-title">
                        <Link to={`/articles/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>

                      <p className="latest-article-excerpt">
                        {article.excerpt}
                      </p>

                      <div className="latest-article-footer">
                        <div className="latest-author">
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
                          className="latest-read-more"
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

        <div className="latest-bottom-action">
          <Link to="/articles" className="latest-all-button">
            Discover More Articles
            <ArrowRight size={17} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default LatestArticles;
