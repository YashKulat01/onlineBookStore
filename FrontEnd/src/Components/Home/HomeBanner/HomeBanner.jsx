import { Link } from 'react-router-dom'
import './HomeBanner.css'

const benefits = [
    {
        title: 'Free Shipping',
        text: 'On orders above ₹499',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7h11v8H3z" />
                <path d="M14 10h4l3 3v2h-7z" />
                <circle cx="7" cy="17.5" r="1.5" />
                <circle cx="17.5" cy="17.5" r="1.5" />
            </svg>
        ),
    },
    {
        title: 'Secure Payment',
        text: '100% secure payment',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
        ),
    },
    {
        title: 'Easy Returns',
        text: '7 day return policy',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12a8 8 0 1 0 2.3-5.6" />
                <path d="M4 5v5h5" />
            </svg>
        ),
    },
    {
        title: '24/7 Support',
        text: 'Dedicated support',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 13a8 8 0 0 1 16 0" />
                <rect x="3" y="13" width="4" height="6" rx="1.5" />
                <rect x="17" y="13" width="4" height="6" rx="1.5" />
                <path d="M19 19v1a2 2 0 0 1-2 2h-3" />
            </svg>
        ),
    },
]

function HomeBanner() {
    return (
        <>
            <section className="home-hero">
                <div className="hero-copy">
                    <h1>
                        Good Books
                        <br />
                        <span>Better World</span>
                    </h1>
                    <p>Discover, read and grow with our wide collection of books.</p>
                    <Link to="/categories" className="shop-now">Shop Now</Link>
                </div>
                <div className="hero-photo">
                    <img
                        src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1400&q=80"
                        alt="Stack of books on a reading table"
                    />
                </div>
            </section>

            <section className="benefit-row" aria-label="Store benefits">
                {benefits.map((item) => (
                    <article className="benefit-card" key={item.title}>
                        <span className="benefit-icon" aria-hidden="true">{item.icon}</span>
                        <div>
                            <h2>{item.title}</h2>
                            <p>{item.text}</p>
                        </div>
                    </article>
                ))}
            </section>
        </>
    )
}

export default HomeBanner
