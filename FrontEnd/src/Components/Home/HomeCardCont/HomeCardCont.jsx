import { Link } from 'react-router-dom'
import Card from '../../Card/Card'
import './HomeCardCont.css'

const featuredBooks = [
    {
        title: 'Atomic Habits',
        author: 'James Clear',
        price: 299,
        rating: 4.8,
        image: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg',
    },
    {
        title: 'The Psychology of Money',
        author: 'Morgan Housel',
        price: 249,
        rating: 4.7,
        image: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg',
    },
    {
        title: 'Rich Dad Poor Dad',
        author: 'Robert T. Kiyosaki',
        price: 399,
        rating: 4.6,
        image: 'https://covers.openlibrary.org/b/isbn/9781612681139-L.jpg',
    },
    {
        title: 'Dune',
        author: 'Frank Herbert',
        price: 699,
        rating: 4.5,
        image: 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg',
    },
]

const bestSellers = [
    { title: 'Sapiens', image: 'https://covers.openlibrary.org/b/isbn/9780062316097-M.jpg' },
    { title: 'The Alchemist', image: 'https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg' },
    { title: 'Deep Work', image: 'https://covers.openlibrary.org/b/isbn/9781455586691-M.jpg' },
    { title: 'The Martian', image: 'https://covers.openlibrary.org/b/isbn/9780804139021-M.jpg' },
    { title: 'Project Hail Mary', image: 'https://covers.openlibrary.org/b/isbn/9780593135204-M.jpg' },
    { title: 'The Midnight Library', image: 'https://covers.openlibrary.org/b/isbn/9780525559474-M.jpg' },
]

function SectionHead({ title }) {
    return (
        <div className="section-head">
            <h2>{title}</h2>
            <Link to="/categories">
                View All
                <span aria-hidden="true">›</span>
            </Link>
        </div>
    )
}

export default function HomeCard() {
    return (
        <div className="home-sections">
            <section>
                <SectionHead title="Featured Books" />
                <div className="featured-grid">
                    {featuredBooks.map((book) => (
                        <Card key={book.title} {...book} variant="featured" />
                    ))}
                </div>
            </section>

            <section>
                <SectionHead title="Best Sellers" />
                <div className="bestseller-row">
                    {bestSellers.map((book) => (
                        <Link key={book.title} to="/categories" className="bestseller-cover" title={book.title}>
                            <img src={book.image} alt={book.title} />
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}
