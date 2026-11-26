
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  Code2,
  ArrowRight,
  Target,
  Eye,
  BookOpen,
  Layers,
  Tags,
  Bookmark,
  Search,
  Compass,
} from 'lucide-react';

import './About.css';

const platformFeatures = [
  {
    icon: BookOpen,
    title: 'Practical Tutorials',
    description:
      'Explore useful programming tutorials and learn concepts through clear, developer-focused articles.',
  },
  {
    icon: Layers,
    title: 'Organized Categories',
    description:
      'Discover content organized into development topics to make your learning journey easier.',
  },
  {
    icon: Tags,
    title: 'Topic-Based Tags',
    description:
      'Find articles covering specific technologies, programming languages, and development concepts.',
  },
  {
    icon: Bookmark,
    title: 'Article Bookmarks',
    description:
      'Save valuable articles to your personal library and revisit them whenever you need.',
  },
  {
    icon: Search,
    title: 'Powerful Search',
    description:
      'Quickly find relevant tutorials and developer resources using article search and filters.',
  },
  {
    icon: Compass,
    title: 'Easy Navigation',
    description:
      'Explore the platform through a clean interface and discover content without unnecessary complexity.',
  },
];

function About() {
  return (
    <div className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-decoration about-decoration-one" />
        <div className="about-hero-decoration about-decoration-two" />

        <Container>
          <div className="about-hero-content">

            <div className="about-hero-icon">
              <Code2 size={25} />
            </div>

            <span className="about-eyebrow">
              A SPACE FOR DEVELOPER GROWTH
            </span>

            <h1>
              Empowering Developers.
              <span> Inspiring Growth.</span>
            </h1>

            <p>
              Welcome to DevSpace — a place where curiosity meets
              technology. Explore practical tutorials, discover
              new tools, and build the skills you need to grow
              as a developer.
            </p>

            <div className="about-hero-actions">
              <Link
                to="/articles"
                className="about-primary-button"
              >
                Explore Articles
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="about-secondary-button"
              >
                Get in Touch
              </Link>
            </div>

          </div>
        </Container>
      </section>

      {/* About Introduction */}
      <section className="about-content-section">
        <Container>
          <div className="about-content-heading">

            <span className="about-content-label">
              WHO WE ARE
            </span>

            <h2>Welcome to DevSpace</h2>

            <p>
              A space dedicated to learning, sharing knowledge,
              and building better developers.
            </p>

          </div>

          {/* Mission and Vision */}
          <Row className="g-4 about-purpose-row">

            <Col lg={6} md={6} xs={12}>
              <div className="about-purpose-card">
                <div className="about-purpose-icon">
                  <Target size={28} />
                </div>

                <span className="about-purpose-label">
                  OUR MISSION
                </span>

                <h3>Make Learning Accessible</h3>

                <p>
                  Our mission is to make developer education
                  approachable and practical. We aim to share
                  useful tutorials, programming concepts, and
                  resources that help developers learn, practice,
                  and improve their technical skills.
                </p>
              </div>
            </Col>

            <Col lg={6} md={6} xs={12}>
              <div className="about-purpose-card">
                <div className="about-purpose-icon">
                  <Eye size={28} />
                </div>

                <span className="about-purpose-label">
                  OUR VISION
                </span>

                <h3>Inspire Continuous Growth</h3>

                <p>
                  Our vision is to create a welcoming learning
                  space where developers can explore emerging
                  technologies, exchange ideas, stay curious,
                  and continue growing throughout their
                  development journey.
                </p>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* Platform Features */}
      <section className="about-features-section">
        <Container>

          <div className="about-features-heading">
            <span className="about-content-label">
              WHAT WE OFFER
            </span>

            <h2>Everything You Need to Keep Growing</h2>

            <p>
              Discover the tools and features that make learning
              and exploring developer resources easier with DevSpace.
            </p>
          </div>

          <Row className="g-4">
            {platformFeatures.map((feature) => {
              const FeatureIcon = feature.icon;

              return (
                <Col
                  key={feature.title}
                  lg={4}
                  md={6}
                  xs={12}
                >
                  <div className="about-feature-card">

                    <div className="about-feature-icon">
                      <FeatureIcon size={25} />
                    </div>

                    <h3>{feature.title}</h3>

                    <p>{feature.description}</p>

                  </div>
                </Col>
              );
            })}
          </Row>

        </Container>
      </section>

    </div>
  );
}

export default About;
