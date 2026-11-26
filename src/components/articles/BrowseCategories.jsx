
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  Code2,
  Braces,
  Globe,
  Palette,
  Database,
  GitBranch,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

import { articles, articleCategories } from '../../data/articles';

import './BrowseCategories.css';

const categoryIcons = {
  React: Layers,
  JavaScript: Braces,
  'Web Development': Globe,
  CSS: Palette,
  'Backend Development': Database,
  Git: GitBranch,
};

function BrowseCategories() {
  const categories = articleCategories.map((category) => ({
    name: category,
    count: articles.filter(
      (article) => article.category === category
    ).length,
    Icon: categoryIcons[category] || Code2,
  }));

  return (
    <section className="browse-categories-section">
      <Container>
        <div className="browse-categories-header">
          <div>
            <span className="browse-categories-label">
              EXPLORE BY TOPIC
            </span>

            <h2 className="browse-categories-title">
              Browse Categories
            </h2>

            <p className="browse-categories-description">
              Find articles that match your interests and explore
              different areas of software development.
            </p>
          </div>

          <Link
            to="/categories"
            className="browse-categories-view-all"
          >
            All Categories
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <Row className="g-4">
          {categories.map(({ name, count, Icon }) => (
            <Col key={name} lg={3} md={4} sm={6}>
              <Link
                to={`/articles?category=${encodeURIComponent(name)}`}
                className="browse-category-card"
              >
                <div className="browse-category-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <div className="browse-category-info">
                  <h3>{name}</h3>
                  <p>
                    {count} {count === 1 ? 'Article' : 'Articles'}
                  </p>
                </div>

                <span className="browse-category-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default BrowseCategories;
