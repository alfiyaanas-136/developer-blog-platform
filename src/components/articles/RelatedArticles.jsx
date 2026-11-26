
import { Container, Row, Col } from 'react-bootstrap';

import { articles } from '../../data/articles';
import ArticleCard from './ArticleCard';

import './RelatedArticles.css';

function RelatedArticles({ currentArticle }) {
  if (!currentArticle) {
    return null;
  }

  const currentTags = currentArticle.tags || [];

  const relatedArticles = articles
    .filter((article) => article.slug !== currentArticle.slug)
    .map((article) => {
      const sameCategory =
        article.category === currentArticle.category;

      const matchingTags = (article.tags || []).filter((tag) =>
        currentTags.includes(tag)
      ).length;

      const score =
        (sameCategory ? 2 : 0) + matchingTags;

      return {
        article,
        score,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.article.publishedAt) -
          new Date(a.article.publishedAt)
    )
    .slice(0, 4);

  if (relatedArticles.length === 0) {
    return null;
  }

  return (
    <section className="related-articles-section section-padding">
      <Container>
        <div className="related-articles-heading">
          <span className="related-articles-label">
            KEEP EXPLORING
          </span>

          <h2>Related Articles</h2>

          <p>
            Continue learning with more articles selected
            based on this topic.
          </p>
        </div>

        <Row className="g-4">
          {relatedArticles.map(({ article }) => (
            <Col
              key={article.id}
              lg={4}
              md={6}
              xs={12}
            >
              <ArticleCard article={article} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default RelatedArticles;
