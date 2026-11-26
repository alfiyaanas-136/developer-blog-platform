import TagCloud from '../../components/articles/TagCloud';
import { Container } from 'react-bootstrap';
import { Tags as TagsIcon, BookOpen, ArrowDown } from 'lucide-react';

import { articles, articleTags } from '../../data/articles';

import './Tags.css';

function Tags() {
  return (
    <div className="tags-page">
      {/* Tags Hero */}
      <section className="tags-hero">
        <Container>
          <div className="tags-hero-content">
            <div className="tags-hero-icon">
              <TagsIcon size={22} />
              <span>EXPLORE KEYWORDS</span>
            </div>

            <h1>
              Find Your Topics.
              <span> Follow Your Curiosity.</span>
            </h1>

            <p>
              Explore developer keywords, discover related tutorials,
              and find articles that match your interests.
            </p>

            <div className="tags-hero-stats">
              <div className="tags-stat">
                <TagsIcon size={20} />
                <div>
                  <h3>{articleTags.length}</h3>
                  <span>Tags</span>
                </div>
              </div>

              <div className="tags-stat">
                <BookOpen size={20} />
                <div>
                  <h3>{articles.length}</h3>
                  <span>Articles</span>
                </div>
              </div>
            </div>

            <a href="#browse-tags" className="tags-scroll-link">
              Explore Tags
              <ArrowDown size={17} />
            </a>
          </div>
        </Container>
      </section>

      {/* Tags Content */}
      <section
        className="tags-content-section section-padding"
        id="browse-tags"
      >
        <Container>
          <div className="tags-section-heading">
            <span>DISCOVER BY KEYWORD</span>
            <h2>Browse All Tags</h2>
            <p>
              Find specific development topics and explore
              articles grouped by their keywords.
            </p>
          </div>

          <TagCloud />
          
        </Container>
      </section>
    </div>
  );
}

export default Tags;
