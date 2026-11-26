
import { useState } from 'react';
import { Container, Navbar, Nav, Button, Form } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Code2, Search, Bookmark } from 'lucide-react';

import { useBookmarks } from '../../context/useBookmarks';

import './Header.css';

function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expanded, setExpanded] = useState(false);

  const { bookmarks } = useBookmarks();

  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const query = searchTerm.trim();

    if (!query) return;

    navigate(`/articles?search=${encodeURIComponent(query)}`);
    setSearchTerm('');
    setExpanded(false);
  }

  function closeMenu() {
    setExpanded(false);
  }

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={setExpanded}
      className="devspace-navbar"
      sticky="top"
    >
      <Container>
        {/* Brand */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="brand-logo"
          onClick={closeMenu}
        >
          <span className="brand-icon">
            <Code2 size={23} />
          </span>

          <span>DevSpace</span>
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle
          aria-controls="devspace-navbar"
          aria-label="Toggle navigation"
        />

        <Navbar.Collapse id="devspace-navbar">

          {/* Navigation Links */}
          <Nav className="mx-auto nav-links">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              onClick={closeMenu}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/articles"
              onClick={closeMenu}
            >
              Articles
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/categories"
              onClick={closeMenu}
            >
              Categories
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/about"
              onClick={closeMenu}
            >
              About
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/contact"
              onClick={closeMenu}
            >
              Contact
            </Nav.Link>
          </Nav>

          {/* Header Actions */}
          <div className="header-actions">

            {/* Search */}
            <Form
              className="header-search"
              onSubmit={handleSearch}
            >
              <Search size={18} />

              <Form.Control
                type="search"
                placeholder="Search articles..."
                aria-label="Search articles"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </Form>

            {/* Bookmarks */}
            <Button
              as={Link}
              to="/bookmarks"
              variant="light"
              className="icon-button bookmark-header-button"
              aria-label={`View bookmarks (${bookmarks.length} saved)`}
              onClick={closeMenu}
            >
              <Bookmark size={19} />

              {bookmarks.length > 0 && (
                <span className="bookmark-count-badge">
                  {bookmarks.length > 99
                    ? '99+'
                    : bookmarks.length}
                </span>
              )}
            </Button>

            {/* Start Reading */}
            <Button
              as={Link}
              to="/articles"
              className="write-button"
              onClick={closeMenu}
            >
              Start Reading
            </Button>

          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
