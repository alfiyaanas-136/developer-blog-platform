import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page-placeholder">
      <Container>
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the page you are looking for doesn't exist.</p>

        <Button as={Link} to="/" className="write-button">
          Back to Home
        </Button>
      </Container>
    </section>
  );
}

export default NotFound;