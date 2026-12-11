
import { Link } from 'react-router-dom'
import './About.css'

export default function About() {
  return (
    <main className="about-page">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">
            BOOK NEXT / OUR STORY
          </span>

          <h1>
            For the love
            <br />
            of <span>reading.</span>
          </h1>

          <p>
            Some stories stay with us forever.
            Some ideas change everything.
            We bring both a little closer to you.
          </p>

          <Link to="/categories" className="about-hero-link">
            Explore our collection <span>↗</span>
          </Link>

          <div className="about-hero-bottom">
            <span>GOOD BOOKS. GOOD IDEAS.</span>
            <span>EST. FOR READERS</span>
          </div>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200"
            alt="Beautiful library filled with books"
          />
          <div className="hero-image-note">
            <span>01 / 04</span>
            <span>A place for curious minds</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-intro">
        <div className="about-intro-left">
          <span className="about-label">01 — ABOUT BOOK NEXT</span>
          <h2>
            Every reader
            <br />
            has a story.
            <br />
            <span>So do we.</span>
          </h2>
        </div>

        <div className="about-intro-right">
          <p className="intro-highlight">
            We are here to make discovering your next
            favourite book feel effortless.
          </p>

          <p>
            Book Next is an online bookstore built around
            a simple belief: everyone deserves access to
            good books and the experiences they bring.
          </p>

          <p>
            From unforgettable fiction and thoughtful
            biographies to educational reads and inspiring
            ideas, our collection brings different worlds
            together in one place.
          </p>

          <p>
            Whether you read every day or are picking up
            your first book in years, you're always welcome
            here.
          </p>

          <Link to="/categories" className="about-text-link">
            Discover your next book <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Statement */}
      <section className="about-statement">
        <span className="about-label">02 — WHAT WE STAND FOR</span>

        <h2>
          A good book is never
          <br />
          <span>just a book.</span>
        </h2>

        <p>
          It's a new perspective, a different world,
          a fresh beginning, or an idea you carry
          long after the last page.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="purpose-heading">
          <span className="about-label">03 — OUR PURPOSE</span>
          <h2>What matters<br />to us.</h2>
          <p>
            The values behind every book we bring
            to our readers.
          </p>
        </div>

        <div className="purpose-items">
          <article className="purpose-item">
            <span>01</span>
            <div>
              <h3>Our Mission</h3>
              <p>
                To make quality books accessible and
                affordable, encouraging more people
                to make reading a part of everyday life.
              </p>
            </div>
          </article>

          <article className="purpose-item">
            <span>02</span>
            <div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted destination for
                readers looking for knowledge,
                inspiration and meaningful stories.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Benefits */}
      <section className="about-benefits">
        <div className="benefits-heading">
          <span className="about-label">04 — THE EXPERIENCE</span>
          <h2>
            Reading made
            <br />
            <span>more accessible.</span>
          </h2>
          <p>
            Thoughtfully bringing the little things
            together for a better book-shopping experience.
          </p>
        </div>

        <div className="benefits-list">
          <article>
            <span>01</span>
            <div>
              <h3>A collection worth exploring</h3>
              <p>
                Discover books across genres, interests
                and subjects.
              </p>
            </div>
          </article>

          <article>
            <span>02</span>
            <div>
              <h3>Honest, affordable prices</h3>
              <p>
                Enjoy reading without stretching your budget.
              </p>
            </div>
          </article>

          <article>
            <span>03</span>
            <div>
              <h3>Convenient delivery</h3>
              <p>
                Shop online and have your favourite books
                delivered to your doorstep.
              </p>
            </div>
          </article>

          <article>
            <span>04</span>
            <div>
              <h3>A reader-first experience</h3>
              <p>
                A simple, comfortable way to discover
                and shop for books.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Final CTA */}
      <section className="about-bottom">
        <div className="bottom-content">
          <span className="about-label">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2>
            Turn the page.
            <br />
            <span>Find your story.</span>
          </h2>

          <p>
            There's always something new to discover.
            Let's find the book you'll love next.
          </p>

          <Link to="/categories" className="about-bottom-link">
            Start exploring <span>↗</span>
          </Link>
        </div>

        
      </section>

    </main>
  )
}
