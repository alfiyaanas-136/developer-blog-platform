
import { Container } from 'react-bootstrap';

function PagePlaceholder({ title, description }) {
  return (
    <section className="page-placeholder">
      <Container>
        <h1>{title}</h1>
        <p>{description}</p>
      </Container>
    </section>
  );
}

export default PagePlaceholder;
