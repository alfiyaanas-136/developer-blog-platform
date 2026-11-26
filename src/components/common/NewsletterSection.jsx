
import { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import './NewsletterSection.css';

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage('Please enter a valid email address.');
      setIsSubscribed(false);
      return;
    }

    setMessage('Thank you for subscribing to DevSpace!');
    setIsSubscribed(true);
    setEmail('');
  }

  return (
    <section className="newsletter-section">
      <Container>
        <div className="newsletter-content">
          <div className="newsletter-icon">
            <Mail size={28} />
          </div>

          <span className="newsletter-label">
            STAY UPDATED
          </span>

          <h2>
            Get the Latest Developer Insights
            <span> Straight to Your Inbox</span>
          </h2>

          <p className="newsletter-description">
            Subscribe to our newsletter and receive the latest
            articles, programming tips, tutorials, and developer
            resources.
          </p>

          <Form
            className="newsletter-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <Form.Group className="newsletter-input-group">
              <Form.Control
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage('');
                  setIsSubscribed(false);
                }}
                aria-label="Email address"
                required
              />

              <Button type="submit" className="newsletter-button">
                Subscribe
                <ArrowRight size={17} />
              </Button>
            </Form.Group>
          </Form>

          {message && (
            <p
              className={`newsletter-message ${
                isSubscribed ? 'success' : 'error'
              }`}
              role="status"
            >
              {isSubscribed && <CheckCircle size={17} />}
              {message}
            </p>
          )}

          <p className="newsletter-note">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default NewsletterSection;
