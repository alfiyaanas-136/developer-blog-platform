
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import {
  ChevronRight,
  CalendarDays,
  Clock3,
  Bookmark,
  BookmarkCheck,
  List,
} from 'lucide-react';

import { fetchArticleBySlug } from '../../services/articleService';
import { formatDate } from '../../utils/dateUtils';
import { getReadingTime } from '../../utils/textUtils';
import { useBookmarks } from '../../context/useBookmarks';

import ReadingProgress from '../../components/articles/ReadingProgress';
import RelatedArticles from '../../components/articles/RelatedArticles';

import './ArticleDetails.css';

function ArticleDetails() {
  const { slug } = useParams();

  const [articleState, setArticleState] = useState({
    slug: null,
    article: null,
    loading: true,
    error: null,
  });

  const [activeSectionState, setActiveSectionState] = useState({
    slug: null,
    id: '',
  });

  const { toggleBookmark, isBookmarked } = useBookmarks();

  // Fetch article from the API
  useEffect(() => {
    let isMounted = true;

    async function loadArticle() {
      try {
        const data = await fetchArticleBySlug(slug);

        if (isMounted) {
          setArticleState({
            slug,
            article: data,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          setArticleState({
            slug,
            article: null,
            loading: false,
            error: error.message || 'Something went wrong.',
          });
        }
      }
    }

    loadArticle();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Avoid displaying the previous article while a new slug loads
  const isCurrentSlug = articleState.slug === slug;

  const loading = !isCurrentSlug || articleState.loading;
  const article = isCurrentSlug ? articleState.article : null;
  const error = isCurrentSlug ? articleState.error : null;

  // Table of Contents
  const tableOfContents = useMemo(
    () =>
      article
        ? (article.content || []).map((section, index) => ({
            id: `article-section-${index}`,
            title: section.heading,
          }))
        : [],
    [article]
  );

  const activeSection =
    activeSectionState.slug === slug
      ? activeSectionState.id
      : tableOfContents[0]?.id || '';

  // Track the currently visible article section
  useEffect(() => {
    if (!article || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleEntries.length > 0) {
          setActiveSectionState({
            slug,
            id: visibleEntries[0].target.id,
          });
        }
      },
      {
        rootMargin: '-100px 0px -70% 0px',
        threshold: 0,
      }
    );

    tableOfContents.forEach((section) => {
      const element = document.getElementById(section.id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [article, slug, tableOfContents]);

  // Loading state
  if (loading) {
    return (
      <section className="article-not-found section-padding">
        <Container className="text-center">
          <p>Loading article...</p>
        </Container>
      </section>
    );
  }

  // API error state
  if (error) {
    return (
      <section className="article-not-found section-padding">
        <Container className="text-center">
          <h2>Unable to Load Article</h2>
          <p>{error}</p>
          <p>Please check whether the API server is running.</p>

          <Link to="/articles" className="btn btn-primary">
            Back to Articles
          </Link>
        </Container>
      </section>
    );
  }

  // Article not found state
  if (!article) {
    return (
      <section className="article-not-found section-padding">
        <Container className="text-center">
          <h2>Article Not Found</h2>
          <p>The article you're looking for doesn't exist.</p>

          <Link to="/articles" className="btn btn-primary">
            Back to Articles
          </Link>
        </Container>
      </section>
    );
  }

  const bookmarked = isBookmarked(article.slug);

  return (
    <>
      <ReadingProgress />

      <section className="article-details-section">
        <Container>
          <div className="article-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <Link to="/articles">Articles</Link>
            <ChevronRight size={15} />
            <span>{article.category}</span>
          </div>

          <Row className="article-details-layout">
            <Col lg={9}>
              <div className="article-details-main">
                <span className="article-details-category">
                  {article.category}
                </span>

                <h1 className="article-details-title">
                  {article.title}
                </h1>

                <p className="article-details-excerpt">
                  {article.excerpt}
                </p>

                <div className="article-details-header-meta">
                  <div className="article-details-author">
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                    />

                    <div>
                      <h6>{article.author.name}</h6>
                      <span>{article.author.role}</span>
                    </div>
                  </div>

                  <div className="article-details-meta-items">
                    <span>
                      <CalendarDays size={16} />
                      {formatDate(article.publishedAt)}
                    </span>

                    <span>
                      <Clock3 size={16} />
                      {getReadingTime(article.readingTime)}
                    </span>
                  </div>
                </div>

                <div className="article-details-actions">
                  <div className="article-details-tags">
                    {(article.tags || []).map((tag) => (
                      <Link
                        key={tag}
                        to={`/tags?tag=${encodeURIComponent(tag)}`}
                        className="article-details-tag"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={`article-details-bookmark ${
                      bookmarked ? 'bookmarked' : ''
                    }`}
                    onClick={() => toggleBookmark(article)}
                    aria-label={
                      bookmarked
                        ? 'Remove bookmark'
                        : 'Bookmark article'
                    }
                  >
                    {bookmarked ? (
                      <BookmarkCheck size={18} />
                    ) : (
                      <Bookmark size={18} />
                    )}

                    <span>
                      {bookmarked ? 'Bookmarked' : 'Save Article'}
                    </span>
                  </button>
                </div>

                <div className="article-details-cover">
                  <img
                    src={article.coverImage}
                    alt={`${article.title} cover`}
                    loading="eager"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        'https://placehold.co/1200x675/f7f8fc/667085?text=DevSpace+Article';
                    }}
                  />
                </div>

                <div className="article-details-content">
                  {(article.content || []).map((section, index) => (
                    <section
                      key={`${section.heading}-${index}`}
                      id={`article-section-${index}`}
                      className="article-content-section"
                    >
                      <h2>{section.heading}</h2>

                      {section.paragraphs?.map(
                        (paragraph, paragraphIndex) => (
                          <p key={`paragraph-${paragraphIndex}`}>
                            {paragraph}
                          </p>
                        )
                      )}

                      {section.blocks?.map((block, blockIndex) => {
                        if (block.type === 'paragraph') {
                          return (
                            <p key={`block-${blockIndex}`}>
                              {block.text}
                            </p>
                          );
                        }

                        if (block.type === 'code') {
                          return (
                            <div
                              className="article-code-block"
                              key={`block-${blockIndex}`}
                            >
                              <div className="article-code-header">
                                <span>{block.language || 'Code'}</span>
                                <span>Example</span>
                              </div>

                              <pre>
                                <code>{block.code}</code>
                              </pre>
                            </div>
                          );
                        }

                        if (block.type === 'list') {
                          const ListTag =
                            block.style === 'numbered' ? 'ol' : 'ul';

                          return (
                            <ListTag
                              className="article-content-list"
                              key={`block-${blockIndex}`}
                            >
                              {block.items.map((item, itemIndex) => (
                                <li key={itemIndex}>{item}</li>
                              ))}
                            </ListTag>
                          );
                        }

                        if (block.type === 'heading') {
                          return (
                            <h3 key={`block-${blockIndex}`}>
                              {block.text}
                            </h3>
                          );
                        }

                        return null;
                      })}
                    </section>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={3}>
              <aside className="article-details-sidebar">
                <div className="article-toc-heading">
                  <List size={19} />
                  <h5>Table of Contents</h5>
                </div>

                <nav
                  className="article-toc-nav"
                  aria-label="Article table of contents"
                >
                  {tableOfContents.length > 0 ? (
                    <ul className="article-toc-list">
                      {tableOfContents.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className={
                              activeSection === section.id
                                ? 'active'
                                : ''
                            }
                            aria-current={
                              activeSection === section.id
                                ? 'location'
                                : undefined
                            }
                            onClick={() =>
                              setActiveSectionState({
                                slug,
                                id: section.id,
                              })
                            }
                          >
                            {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No sections available.</p>
                  )}
                </nav>

                <div className="article-toc-about">
                  <h5>About This Article</h5>
                  <p>
                    Explore practical developer knowledge and tutorials.
                  </p>
                </div>
              </aside>
            </Col>
          </Row>

          {/* Related Articles Section */}
          <RelatedArticles currentArticle={article} />
        </Container>
      </section>
    </>
  );
}

export default ArticleDetails;
