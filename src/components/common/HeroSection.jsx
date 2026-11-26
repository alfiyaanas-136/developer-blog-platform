
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2 } from 'lucide-react';

import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center gy-5">
          <Col lg={6}>
            <div className="hero-content">
              <span className="hero-badge">
                <Code2 size={15} />
                A Community for Developers
              </span>

              <h1>
                Explore Ideas.
                <br />
                <span>Build Something</span>
                <br />
                Amazing.
              </h1>

              <p className="hero-description">
                Discover practical tutorials, programming insights,
                and developer stories. Learn new skills and grow
                your knowledge with DevSpace.
              </p>

              <div className="hero-actions">
                <Button
                  as={Link}
                  to="/articles"
                  className="hero-primary-button"
                >
                  Explore Articles
                  <ArrowRight size={18} />
                </Button>

                <Button
                  as={Link}
                  to="/categories"
                  variant="outline-secondary"
                  className="hero-secondary-button"
                >
                  <BookOpen size={18} />
                  Browse Categories
                </Button>
              </div>

              <div className="hero-note">
                <span className="hero-note-dot" />
                Learn. Share. Grow together.
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <div className="hero-visual">
              <div className="hero-visual-glow" />

              <div className="hero-code-card">
                <div className="code-card-header">
                  <div className="code-card-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span>devspace.jsx</span>
                </div>

                <div className="code-card-content">
                  <p><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</p>
                  <p className="code-indent">name: <span className="code-green">'You'</span>,</p>
                  <p className="code-indent">passion: <span className="code-green">'Learning'</span>,</p>
                  <p className="code-indent">goal: <span className="code-green">'Building'</span></p>
                  <p>{'};'}</p>
                  <br />
                  <p><span className="code-purple">function</span> <span className="code-yellow">grow</span>() {'{'}</p>
                  <p className="code-indent">return <span className="code-green">'Keep Coding!'</span>;</p>
                  <p>{'}'}</p>
                </div>

                <div className="code-card-footer">
                  <span><span className="status-dot" /> Ready to learn</span>
                  <span>JavaScript</span>
                </div>
              </div>

              <div className="hero-floating-card hero-floating-top">
                <Code2 size={19} />
                <div>
                  <strong>Code. Learn. Repeat.</strong>
                  <span>Every day is an opportunity</span>
                </div>
              </div>

              <div className="hero-floating-card hero-floating-bottom">
                <BookOpen size={20} />
                <div>
                  <strong>Knowledge Hub</strong>
                  <span>Ideas worth sharing</span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HeroSection;
