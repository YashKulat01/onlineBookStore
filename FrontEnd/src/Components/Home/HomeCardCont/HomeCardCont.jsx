import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../../Card/Card'
import { api, getErrorMessage, getImageUrl } from '../../../api'
import './HomeCardCont.css'

function SectionHead({ title }) {
    return (
        <div className="section-head">
            <h2>{title}</h2>
            <Link to="/categories">View All <span aria-hidden="true">›</span></Link>
        </div>
    )
}

export default function HomeCard() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        api.get('/book/get_books')
            .then(({ data }) => setBooks(Array.isArray(data) ? data : []))
            .catch((requestError) => setError(getErrorMessage(requestError, 'Could not load featured books.')))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="home-sections">
            <section>
                <SectionHead title="Featured Books" />
                {loading ? <p role="status">Loading books...</p> : error ? (
                    <p role="alert">{error}</p>
                ) : books.length ? (
                    <div className="featured-grid">
                        {books.slice(0, 4).map((book) => (
                            <Card
                                key={book.bookId}
                                title={book.bookTitle}
                                author={book.bookAuthor}
                                description={book.bookDescription}
                                price={book.bookPrice}
                                image={getImageUrl(book.bookImage)}
                                variant="featured"
                            />
                        ))}
                    </div>
                ) : <p>No books available yet.</p>}
            </section>

            {books.length > 4 && (
                <section>
                    <SectionHead title="More to Explore" />
                    <div className="bestseller-row">
                        {books.slice(4, 10).map((book) => (
                            <Link key={book.bookId} to="/categories" className="bestseller-cover" title={book.bookTitle}>
                                <img src={getImageUrl(book.bookImage)} alt={book.bookTitle} />
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}
