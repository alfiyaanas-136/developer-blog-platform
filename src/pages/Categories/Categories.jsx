
import { Container } from 'react-bootstrap';
import { Layers, BookOpen, ArrowDown } from 'lucide-react';

import { articles, articleCategories } from '../../data/articles';
import CategoryCards from '../../components/articles/CategoryCards';
import './Categories.css';

function Categories() {
  return (
    <div className="categories-page">
      {/* Categories Hero */}
      <section className="categories-hero">
        <Container>
          <div className="categories-hero-content">
            <div className="categories-hero-icon">
              <Layers size={22} />
              <span>EXPLORE TOPICS</span>
            </div>

            <h1>
              Discover Knowledge.
              <span> Explore Every Topic.</span>
            </h1>

            <p>
              Explore developer topics, discover practical tutorials,
              and find the knowledge you need to grow your skills.
            </p>

            <div className="categories-hero-stats">
              <div className="categories-stat">
                <Layers size={20} />
                <div>
                  <h3>{articleCategories.length}</h3>
                  <span>Categories</span>
                </div>
              </div>

              <div className="categories-stat">
                <BookOpen size={20} />
                <div>
                  <h3>{articles.length}</h3>
                  <span>Articles</span>
                </div>
              </div>
            </div>

            <a href="#browse-categories" className="categories-scroll-link">
              Explore Categories
              <ArrowDown size={17} />
            </a>
          </div>
        </Container>
      </section>

      {/* Categories Content */}
      <section
        className="categories-content-section section-padding"
        id="browse-categories"
      >
        <Container>
          <div className="categories-section-heading">
            <span>FIND YOUR INTEREST</span>
            <h2>Browse by Category</h2>
            <p>
              Choose a topic and explore articles designed to help
              you learn, practice, and improve.
            </p>
          </div>

          <CategoryCards />
          
        </Container>
      </section>
    </div>
  );
}

export default Categories;
