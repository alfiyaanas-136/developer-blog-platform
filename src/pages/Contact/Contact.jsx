
import { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle,
} from 'lucide-react';

import './Contact.css';

const contactDetails = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Have a question or need assistance? Send us an email.',
    value: 'hello@devspace.com',
  },
  {
    icon: MapPin,
    title: 'Our Location',
    description: 'DevSpace is an online learning platform for developers.',
    value: 'Online — Everywhere',
  },
  {
    icon: MessageCircle,
    title: 'Get in Touch',
    description: 'We welcome your feedback, ideas, and suggestions.',
    value: 'We would love to hear from you.',
  },
];

const initialFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateField(name, value) {
  const trimmedValue = value.trim();

  switch (name) {
    case 'name':
      if (!trimmedValue) return 'Full name is required.';
      if (trimmedValue.length < 2) {
        return 'Name must contain at least 2 characters.';
      }
      return '';

    case 'email':
      if (!trimmedValue) return 'Email address is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
        return 'Please enter a valid email address.';
      }
      return '';

    case 'subject':
      if (!trimmedValue) return 'Subject is required.';
      if (trimmedValue.length < 3) {
        return 'Subject must contain at least 3 characters.';
      }
      return '';

    case 'message':
      if (!trimmedValue) return 'Message is required.';
      if (trimmedValue.length < 10) {
        return 'Message must contain at least 10 characters.';
      }
      return '';

    default:
      return '';
  }
}

function Contact() {

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setIsSubmitted(false);

    if (touched[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: validateField(name, value),
      }));
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target;

    setTouched((previousTouched) => ({
      ...previousTouched,
      [name]: true,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: validateField(name, value),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (Object.keys(newErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    // Frontend submission demonstration
    setIsSubmitted(true);
    setFormData(initialFormData);
    setErrors({});
    setTouched({});
  }

  return (
    <div className="contact-page">
      {/* Contact Hero */}
      <section className="contact-hero">
        <Container>
          <div className="contact-hero-content">
            <div className="contact-hero-icon">
              <Send size={25} />
            </div>

            <span className="contact-eyebrow">
              WE'RE HERE TO HELP
            </span>

            <h1>
              Let's Start a <span>Conversation.</span>
            </h1>

            <p>
              Have a question, suggestion, or idea to share?
              We'd love to hear from you. Reach out and let's
              connect.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Information */}
      <section className="contact-content-section">
        <Container>
          <div className="contact-content-heading">
            <span className="contact-content-label">
              GET IN TOUCH
            </span>

            <h2>We'd Love to Hear From You</h2>

            <p>
              Whether you have a question or simply want to share
              your thoughts, we're always happy to connect.
            </p>
          </div>

          <Row className="g-4 contact-info-row">
            {contactDetails.map((detail) => {
              const DetailIcon = detail.icon;

              return (
                <Col key={detail.title} lg={4} md={6} xs={12}>
                  <div className="contact-info-card">
                    <div className="contact-info-icon">
                      <DetailIcon size={25} />
                    </div>

                    <h3>{detail.title}</h3>
                    <p>{detail.description}</p>

                    <span className="contact-info-value">
                      {detail.value}
                    </span>
                  </div>
                </Col>
              );
            })}
          </Row>

          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="contact-form-heading">
              <span className="contact-content-label">
                SEND A MESSAGE
              </span>

              <h2>Let's Talk About It</h2>

              <p>
                Fill out the form below and share what's on your mind.
                We'd be happy to hear from you.
              </p>
            </div>

            {isSubmitted && (
              <div className="contact-success-message" role="status">
                <CheckCircle size={22} />

                <div>
                  <h4>Message Submitted Successfully!</h4>
                  <p>
                    Thank you for reaching out to DevSpace.
                    We appreciate your message.
                  </p>
                </div>
              </div>
            )}

            <Form className="contact-form" noValidate onSubmit={handleSubmit}>
              <Row className="g-4">
                <Col md={6}>
                  <Form.Group controlId="contactName">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      className="contact-form-control"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={Boolean(touched.name && errors.name)}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="contactEmail">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      className="contact-form-control"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={Boolean(touched.email && errors.email)}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="contactSubject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      placeholder="What would you like to discuss?"
                      className="contact-form-control"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={Boolean(touched.subject && errors.subject)}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.subject}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="contactMessage">
                    <Form.Label>Your Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      placeholder="Write your message here..."
                      className="contact-form-control contact-message-control"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={Boolean(touched.message && errors.message)}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Button
                    type="submit"
                    className="contact-submit-button"
                  >
                    Send Message
                    <Send size={17} />
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Contact;
