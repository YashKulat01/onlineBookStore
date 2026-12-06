
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  return (
    <main className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span>GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>
            Have a question, suggestion, or need help?
            We'd love to hear from you.
          </p>
          <Link to="/books" className="contact-hero-button">
            Explore Books
          </Link>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info-section">
        <div className="contact-info-card">
          <div className="contact-info-icon">📍</div>
          <h3>Our Address</h3>
          <p>Mumbai, Maharashtra, India</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">📧</div>
          <h3>Email Us</h3>
          <p>support@booknext.com</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">📞</div>
          <h3>Call Us</h3>
          <p>+91 1234567890</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">🕒</div>
          <h3>Working Hours</h3>
          <p>Mon - Sat: 9 AM - 6 PM</p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-main-section">

        <div className="contact-left">
          <span className="contact-tag">CONTACT US</span>
          <h2>Let's Start a Conversation</h2>
          <p>
            Whether you need help with an order, want to know
            more about our books, or simply want to share your
            thoughts, our team is always ready to help.
          </p>

          <div className="contact-detail">
            <span>📧</span>
            <div>
              <h4>Email Support</h4>
              <p>support@booknext.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📞</span>
            <div>
              <h4>Phone Support</h4>
              <p>+91 1234567890</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h4>Our Location</h4>
              <p>Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send Us a Message</h2>
          <p>Fill out the form below and we'll get back to you.</p>

          {submitted && (
            <div className="contact-success">
              Thank you! Your message has been submitted successfully.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="contact-form-group">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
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

            <div className="contact-form-group">
              <label htmlFor="contact-subject">Subject</label>
              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Select a subject</option>
                <option value="Order Related">Order Related</option>
                <option value="Book Inquiry">Book Inquiry</option>
                <option value="Payment Issue">Payment Issue</option>
                <option value="Delivery Issue">Delivery Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-button">
              Send Message →
            </button>

          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <span className="contact-tag">NEED HELP?</span>
        <h2>Frequently Asked Questions</h2>
        <p>Here are some common questions from our readers.</p>

        <div className="faq-grid">
          <article className="faq-card">
            <h3>How can I track my order?</h3>
            <p>
              You can check your order status from your account's
              order history section.
            </p>
          </article>

          <article className="faq-card">
            <h3>What payment methods are available?</h3>
            <p>
              Available payment methods will be displayed during
              the checkout process.
            </p>
          </article>

          <article className="faq-card">
            <h3>Can I cancel my order?</h3>
            <p>
              Please contact our support team as soon as possible
              for assistance with order cancellation.
            </p>
          </article>

          <article className="faq-card">
            <h3>How long does delivery take?</h3>
            <p>
              Standard delivery usually takes 3-5 business days,
              depending on your location.
            </p>
          </article>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="contact-bottom">
        <h2>Happy Reading Starts Here!</h2>
        <p>
          Thank you for being a part of our reading community.
        </p>
        <Link to="/categories" className="contact-bottom-button">
          Browse Our Collection
        </Link>
      </section>

    </main>
  )
}
