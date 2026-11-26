
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  Code2,
  Braces,
  Palette,
  Globe,
  Database,
  GitBranch,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

import {
  articles,
  articleCategories,
} from '../../data/articles';

import './CategoryCards.css';

const categoryIcons = {
  react: Code2,
  javascript: Braces,
  css: Palette,
  html: Globe,
  api: Database,
  git: GitBranch,
};

const categoryDescriptions = {
  react: 'Learn React components, hooks, state management, and modern frontend development.',
  javascript: 'Explore JavaScript fundamentals, ES6+ features, and programming concepts.',
  css: 'Discover styling techniques, layouts, animations, and responsive design.',
  html: 'Understand HTML structure, semantic elements, and web page foundations.',
  api: 'Learn about REST APIs, HTTP requests, and connecting applications to services.',
  git: 'Master version control, Git commands, and collaborative development with GitHub.',
};

function getCategoryKey(category) {
  const normalized = category.toLowerCase();

  if (normalized.includes('javascript')) return 'javascript';
  if (normalized.includes('react')) return 'react';
  if (normalized.includes('css')) return 'css';
  if (normalized.includes('html')) return 'html';
  if (
    normalized.includes('api') ||
    normalized.includes('rest')
  ) {
    return 'api';
  }
  if (normalized.includes('git')) return 'git';

  return 'default';
}

function CategoryCards() {
  const categories = articleCategories.map((category) => {
    const articleCount = articles.filter(
      (article) => article.category === category
    ).length;

    const categoryKey = getCategoryKey(category);

    const Icon =
      categoryIcons[categoryKey] || Layers;

    const description =
      categoryDescriptions[categoryKey] ||
      `Explore practical tutorials and developer resources about ${category}.`;

    return {
      name: category,
      count: articleCount,
      icon: Icon,
      description,
    };
  });

  return (
    <section className="category-cards-section">
      <Container>
        <Row className="g-4">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Col
                key={category.name}
                lg={4}
                md={6}
                xs={12}
              >
                <Link
                  to={`/articles?category=${encodeURIComponent(
                    category.name
                  )}`}
                  className="category-card-link"
                >
                  <article
                    className="category-card"
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <div className="category-card-top">
                      <div className="category-card-icon">
                        <Icon size={25} />
                      </div>

                      <span className="category-card-arrow">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>

                    <h3>{category.name}</h3>

                    <p>{category.description}</p>

                    <div className="category-card-bottom">
                      <span className="category-card-count">
                        {category.count}{' '}
                        {category.count === 1
                          ? 'Article'
                          : 'Articles'}
                      </span>

                      <span className="category-card-explore">
                        Explore Articles
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </article>
                </Link>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}

export default CategoryCards;
