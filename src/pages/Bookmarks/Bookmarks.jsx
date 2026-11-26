
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  ArrowUpRight,
  Trash2,
} from 'lucide-react';

import { useBookmarks } from '../../context/useBookmarks';
import ArticleCard from '../../components/articles/ArticleCard';
import './Bookmarks.css';

function Bookmarks() {
  const { bookmarks, clearBookmarks } = useBookmarks();

  function handleClearBookmarks() {
    const confirmed = window.confirm(
      'Are you sure you want to remove all saved articles?'
    );

    if (confirmed) {
      clearBookmarks();
    }
  }

  return (
    <div className="bookmarks-page">
      {/* Bookmarks Hero */}
      <section className="bookmarks-hero">
        <Container>
          <div className="bookmarks-hero-content">
            <div className="bookmarks-hero-icon">
              <Bookmark size={22} />
            </div>

            <span className="bookmarks-eyebrow">
              YOUR PERSONAL LIBRARY
            </span>

            <h1>
              Your Bookmarks.
              <span> Your Knowledge.</span>
            </h1>

            <p>
              Keep your favorite developer articles together.
              Revisit useful tutorials, explore new ideas, and
              continue learning whenever you want.
            </p>
          </div>
        </Container>
      </section>

      {/* Saved Articles */}
      <section className="bookmarks-content-section">
        <Container>
          <div className="bookmarks-content-heading">
            <div>
              <span className="bookmarks-content-label">
                YOUR COLLECTION
              </span>

              <h2>Saved Articles</h2>

              <p>
                All your bookmarked developer resources in one place.
              </p>
            </div>

            <div className="bookmarks-actions">
              <span className="bookmarks-count">
                {bookmarks.length}{' '}
                {bookmarks.length === 1 ? 'Article' : 'Articles'}
              </span>

              {bookmarks.length > 0 && (
                <button
                  type="button"
                  className="bookmarks-clear-button"
                  onClick={handleClearBookmarks}
                >
                  <Trash2 size={16} />
                  Clear All
                </button>
              )}
            </div>
          </div>

          {bookmarks.length > 0 ? (
            <Row className="g-4">
              {bookmarks.map((article) => (
                <Col
                  key={article.slug || article.id}
                  lg={4}
                  md={6}
                  xs={12}
                >
                  <ArticleCard article={article} />
                </Col>
              ))}
            </Row>
          ) : (
            <div className="bookmarks-empty-state">
              <div className="bookmarks-empty-icon">
                <Bookmark size={32} />
              </div>

              <h3>No Bookmarks Yet</h3>

              <p>
                You haven't saved any articles yet.
                Explore our library and bookmark articles
                you'd like to read later.
              </p>

              <Link
                to="/articles"
                className="bookmarks-explore-button"
              >
                Explore Articles
                <ArrowUpRight size={17} />
              </Link>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}

export default Bookmarks;
