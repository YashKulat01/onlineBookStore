import './Card.css';

export default function Card({
    title = 'Atomic Habits',
    author = 'James Clear',
    price = 299,
    rating = 4.8,
    image = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    inStock = true,
    variant = 'default',
}) {
    if (variant === 'featured') {
        return (
            <article className="featured-card">
                <div className="featured-cover">
                    <img src={image} alt={title} />
                </div>
                <div className="featured-body">
                    <h3>{title}</h3>
                    <p>{author}</p>
                    <div className="featured-meta">
                        <span className="featured-price">₹{price}</span>
                        <span className="featured-rating" aria-label={`${rating} out of 5 stars`}>★ {rating}</span>
                    </div>
                </div>
            </article>
        )
    }

    const listingCard = variant === 'listing';

    return (
        <article className={listingCard ? 'book-card' : 'card'}>
            {listingCard ? (
                <>
                    <div className="book-card-cover">
                        <img src={image} className="card-img-top" alt={title} />
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text">{author}</p>
                        <div className="book-card-meta">
                            <span className="book-price">₹{price}</span>
                            <span className="book-rating" aria-label={`${rating} out of 5 stars`}>
                                ★ {rating}
                            </span>
                        </div>
                        <button
                            type="button"
                            className="book-card-cart"
                            disabled={!inStock}
                            onClick={(event) => event.stopPropagation()}
                        >
                            {inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <img src={image} className="card-img-top" alt={title} />
                    <hr />
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text">{author}</p>
                        <h5>₹{price}</h5>
                        <h6>★ {rating}</h6>
                    </div>
                </>
            )}
        </article>
    )
}
