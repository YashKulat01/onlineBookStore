
import { Link } from 'react-router-dom'
import './About.css'

export default function About() {
  return (
    <main className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">OUR STORY</span>
          <h1>Discover the World Through Books</h1>
          <p>
            Every book has a story, and every story has the
            power to change your world. Find your next favorite
            read with us.
          </p>
          <Link to="/books" className="about-button">
            Explore Books
          </Link>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800"
            alt="Books arranged in a library"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-tag">WHO WE ARE</span>
          <h2>Welcome to Book Next</h2>
          <p>
            Book Next is an online bookstore created for
            people who love reading, learning, and discovering
            new ideas.
          </p>
          <p>
            From inspiring novels to educational books,
            biographies, and bestsellers, we bring a wide
            collection of books right to your fingertips.
          </p>
          <p>
            We believe that reading should be accessible to
            everyone. That's why we focus on quality books,
            affordable prices, and a convenient shopping
            experience.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-mission">
        <div className="about-section-heading">
          <span className="about-tag">OUR PURPOSE</span>
          <h2>What Drives Us</h2>
          <p>Our passion for books inspires everything we do.</p>
        </div>

        <div className="mission-grid">
          <article className="mission-card">
            <div className="mission-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To make books easily accessible and affordable
              for everyone while encouraging people to develop
              a lifelong love of reading.
            </p>
          </article>

          <article className="mission-card">
            <div className="mission-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted online bookstore where
              readers can discover knowledge, inspiration,
              and stories that make a difference.
            </p>
          </article>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-features">
        <div className="about-section-heading">
          <span className="about-tag">WHY BOOK NEXT</span>
          <h2>Why Readers Choose Us</h2>
          <p>We make your reading journey simple and enjoyable.</p>
        </div>

        <div className="features-grid">
          <article className="about-feature-card">
            <span>📚</span>
            <h3>Huge Collection</h3>
            <p>
              Explore a wide range of books across multiple
              genres and categories.
            </p>
          </article>

          <article className="about-feature-card">
            <span>💰</span>
            <h3>Affordable Prices</h3>
            <p>
              Find your favorite books at prices that
              are friendly to your budget.
            </p>
          </article>

          <article className="about-feature-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>
              Get your favorite books delivered safely
              to your doorstep.
            </p>
          </article>

          <article className="about-feature-card">
            <span>❤️</span>
            <h3>Customer Satisfaction</h3>
            <p>
              We are committed to providing a smooth
              and enjoyable shopping experience.
            </p>
          </article>
        </div>
      </section>

      {/* Final Section */}
      <section className="about-bottom">
        <h2>A New Adventure Begins With Every Book</h2>
        <p>
          Turn the page and discover something amazing.
          Your next favorite book is waiting for you.
        </p>
        <Link to="/" className="about-bottom-button">
          Start Reading
        </Link>
      </section>

    </main>
  )
}
