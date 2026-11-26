
import './Footer.css';

import { Container, Row, Col } from 'react-bootstrap';
import { Code2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="devspace-footer">
      <Container>
        <Row className="footer-main gy-5">
          {/* Brand section */}
          <Col lg={4} md={12}>
            <Link to="/" className="footer-brand">
              <span className="footer-brand-icon">
                <Code2 size={23} />
              </span>
              <span>DevSpace</span>
            </Link>

            <p className="footer-description">
              A space for developers to learn, share ideas,
              explore technology and grow together.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GitHub <ArrowUpRight size={14} />
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                X <ArrowUpRight size={14} />
              </a>
            </div>
          </Col>

          {/* Explore links */}
          <Col lg={2} sm={4} xs={6}>
            <h6 className="footer-heading">Explore</h6>

            <ul className="footer-links">
              <li><Link to="/articles">Articles</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/tags">Tags</Link></li>
              <li><Link to="/bookmarks">Bookmarks</Link></li>
            </ul>
          </Col>

          {/* Company links */}
          <Col lg={2} sm={4} xs={6}>
            <h6 className="footer-heading">Company</h6>

            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/">Home</Link></li>
            </ul>
          </Col>

          {/* Mission */}
          <Col lg={4} sm={4}>
            <h6 className="footer-heading">Our Mission</h6>

            <p className="footer-mission">
              Making developer knowledge accessible through
              practical articles, useful resources and ideas
              that inspire continuous learning.
            </p>

            <span className="footer-tagline">
              Learn. Build. Share. Grow.
            </span>
          </Col>
        </Row>

        {/* Bottom section */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} DevSpace.
            All rights reserved.
          </p>

          <p>Built for developers, by developers.</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
