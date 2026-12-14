
import { useState } from 'react';
import {
  FiMail,
  FiMapPin,
  FiClock,
  FiHeadphones,
  FiSend,
  FiCheckCircle,
  FiMessageCircle,
} from 'react-icons/fi';
import { apiFetch } from '../../api';
import './index.css';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const ContactUs = () => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
    setSuccess(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await apiFetch('/api/support/contact/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        const firstError = Object.values(data).flat()[0];

        throw new Error(
          firstError || 'Unable to submit your message. Please try again.'
        );
      }

      setSuccess(true);
      setFormData(initialForm);
    } catch (err) {
      setError(
        err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            WE ARE HERE TO HELP
          </span>

          <h1>Let's Start a Conversation</h1>

          <p>
            Whether you're looking for the perfect piece for your home
            or need assistance with an order, we're always happy to help.
          </p>

          <div className="contact-hero-note">
            <FiMessageCircle />
            <span>
              Your home deserves beautiful things. So does your experience
              with us.
            </span>
          </div>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-intro">
          <span className="contact-section-label">GET IN TOUCH</span>
          <h2>How Can We Help You?</h2>
          <p>
            Send us your questions, feedback or concerns. Our team will
            review your message and get back to you.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-info-heading">
              <span>HOMEDECORHIVE SUPPORT</span>
              <h3>We're just a message away.</h3>
              <p>
                We're here to make your furniture shopping experience
                comfortable and hassle-free.
              </p>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMail />
              </div>
              <div>
                <h4>Email Support</h4>
                <p>Send us your questions through the contact form.</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiHeadphones />
              </div>
              <div>
                <h4>Customer & Seller Support</h4>
                <p>
                  Assistance with orders, products, listings and
                  seller accounts.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiClock />
              </div>
              <div>
                <h4>Support Enquiries</h4>
                <p>
                  Submit your message anytime. Our team can review
                  it from the support dashboard.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMapPin />
              </div>
              <div>
                <h4>Here for Your Home</h4>
                <p>
                  Helping you create spaces that feel warm,
                  welcoming and uniquely yours.
                </p>
              </div>
            </div>

            <div className="contact-info-footer">
              Every Home Deserves a Beautiful Story.
            </div>
          </div>

          <div className="contact-form-container">
            <div className="contact-form-heading">
              <span className="contact-section-label">
                SEND US A MESSAGE
              </span>
              <h3>We'd Love to Hear From You</h3>
              <p>
                Fill in the details below and share how we can help.
              </p>
            </div>

            {success && (
              <div className="contact-success" role="status">
                <FiCheckCircle />
                <div>
                  <strong>Message submitted successfully!</strong>
                  <p>
                    Thank you for contacting HomeDecorHive.
                    Your message has been received.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="contact-error" role="alert">
                {error}
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  <option value="Product Enquiry">
                    Product Enquiry
                  </option>
                  <option value="Order and Delivery">
                    Order and Delivery
                  </option>
                  <option value="Returns and Cancellations">
                    Returns and Cancellations
                  </option>
                  <option value="Seller Support">
                    Seller Support
                  </option>
                  <option value="Account Assistance">
                    Account Assistance
                  </option>
                  <option value="Feedback">
                    Feedback
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                />
                <span className="contact-character-count">
                  {formData.message.length} characters
                </span>
              </div>

              <button
                type="submit"
                className="contact-submit-button"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Message'}
                {!loading && <FiSend />}
              </button>

              <p className="contact-form-note">
                Your message will be securely submitted to
                HomeDecorHive support.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactUs;
