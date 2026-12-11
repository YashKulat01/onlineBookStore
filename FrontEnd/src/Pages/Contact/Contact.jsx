
import { Link } from 'react-router-dom'
import './Contact.css'

export default function Contact() {
  return (
    <main className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-label">
            BOOK NEXT / CONTACT
          </span>

          <h1>
            Here for
            <br />
            <span>our readers.</span>
          </h1>

          <p>
            Need a little help? Find our contact details
            below. We're happy to assist with your
            questions about Book Next.
          </p>

          <a href="#contact-details" className="contact-hero-link">
            Contact information <span>↓</span>
          </a>

          <div className="contact-hero-bottom">
            <span>HERE FOR OUR READERS</span>
            <span>BOOK NEXT / 2026</span>
          </div>
        </div>

        <div className="contact-hero-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200"
            alt="A welcoming library filled with books"
          />

          <div className="contact-image-caption">
            <span>01 / CONTACT</span>
            <span>A place for every reader.</span>
          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="contact-details" id="contact-details">
        <div className="contact-details-heading">
          <span className="contact-label">01 — REACH US</span>

          <h2>
            We're always
            <br />
            here to help.
          </h2>

          <p>
            Whether it's an order query or a question
            about our collection, here's how you can
            reach the Book Next team.
          </p>
        </div>

        <div className="contact-details-list">

          <article className="contact-detail-item">
            <span className="contact-detail-number">01</span>
            <div>
              <small>EMAIL US</small>
              <h3>Drop us a line.</h3>
              <span href="">
                support@booknext.com 
              </span>
            </div>
          </article>

          <article className="contact-detail-item">
            <span className="contact-detail-number">02</span>
            <div>
              <small>CALL US</small>
              <h3>Give us a call.</h3>
              <span >
                +91 1234567890 
              </span>
            </div>
          </article>

          <article className="contact-detail-item">
            <span className="contact-detail-number">03</span>
            <div>
              <small>OUR LOCATION</small>
              <h3>Find us.</h3>
              <p>Mumbai, Maharashtra, India</p>
            </div>
          </article>

          <article className="contact-detail-item">
            <span className="contact-detail-number">04</span>
            <div>
              <small>WORKING HOURS</small>
              <h3>When we're available.</h3>
              <p>Monday – Saturday, 9 AM – 6 PM</p>
            </div>
          </article>

        </div>
      </section>

      {/* Brand Statement */}
      <section className="contact-statement">
        <span className="contact-label">
          02 — THE BOOK NEXT PROMISE
        </span>

        <h2>
          Every reader
          <br />
          <span>matters to us.</span>
        </h2>

        <p>
          From discovering your next favourite book
          to getting help with an order, we're here
          to make your reading journey easier.
        </p>
      </section>

      {/* FAQ */}
      <section className="contact-faq">
        <div className="faq-heading">
          <div>
            <span className="contact-label">
              03 — A LITTLE HELP
            </span>

            <h2>
              Good questions.
              <br />
              <span>Simple answers.</span>
            </h2>
          </div>

          <p>
            A few things our readers often ask.
            Find the information you need below.
          </p>
        </div>

        <div className="faq-list">

          <article className="faq-item">
            <span>01</span>
            <div>
              <h3>How can I track my order?</h3>
              <p>
                You can check your order status from
                your account's order history section.
              </p>
            </div>
          </article>

          <article className="faq-item">
            <span>02</span>
            <div>
              <h3>What payment methods are available?</h3>
              <p>
                Available payment methods will be
                displayed during the checkout process.
              </p>
            </div>
          </article>

          <article className="faq-item">
            <span>03</span>
            <div>
              <h3>Can I cancel my order?</h3>
              <p>
                Please contact our support team as
                soon as possible for cancellation assistance.
              </p>
            </div>
          </article>

          <article className="faq-item">
            <span>04</span>
            <div>
              <h3>How long does delivery take?</h3>
              <p>
                Standard delivery usually takes 3–5
                business days, depending on your location.
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="contact-bottom">
        <div>
          <span className="contact-label">
            UNTIL WE SPEAK AGAIN
          </span>

          <h2>
            Until then,
            <br />
            <span>happy reading.</span>
          </h2>

          <p>
            There's always another story waiting
            to be discovered.
          </p>

          <Link to="/categories" className="contact-bottom-button">
            Explore our books <span>↗</span>
          </Link>
        </div>

        
      </section>

    </main>
  )
}
