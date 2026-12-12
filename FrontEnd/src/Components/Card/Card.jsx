import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { api, getErrorMessage, getImageUrl } from '../../api';
import { useToast } from '../../ToastContext';
import './Card.css';

const bookImages = import.meta.glob(
    '/src/assets/Images/*',
    {
        eager: true,
        query: '?url',
        import: 'default',
    }
);

export default function Card({
    bookId,
    title = 'Atomic Habits',
    author = 'James Clear',
    description = '',
    price = 299,
    rating,
    image = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    inStock = true,
    variant = 'default',
}) {
    const navigate = useNavigate();
    const { user } = useAuth();
    const showToast = useToast();
    const [adding, setAdding] = useState(false);

    const addToCart = async () => {
        if (!user) {
            navigate('/login', { state: { message: 'Sign in to add books to your cart.' } });
            return;
        }
        setAdding(true);
        try {
            await api.post('/cart/add_cart', null, {
                params: { userId: user.id, bookId, quantity: 1 },
            });
            showToast('Added to cart.');
        } catch (error) {
            showToast(getErrorMessage(error, 'Could not add this book.'), 'error');
        } finally {
            setAdding(false);
        }
    };

    

    const cover = bookImages[`/src/assets/Images/${bookId}.jpg`] ||
    getImageUrl(image);

    if (variant === 'featured') {
        return (
            <article className="featured-card">
                <div className="featured-cover">
                    <img src={cover} alt={title} />
                </div>
                <div className="featured-body">
                    <h3>{title}</h3>
                    <p>{author}</p>
                    {description && <p className="featured-description">{description}</p>}
                    <div className="featured-meta">
                        <span className="featured-price">₹{price}</span>
                        {rating && <span className="featured-rating" aria-label={`${rating} out of 5 stars`}>★ {rating}</span>}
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
                        <img src={cover} className="card-img-top" alt={title} />
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text">{author}</p>
                        {description && <p className="book-card-description">{description}</p>}
                        <div className="book-card-meta">
                            <span className="book-price">₹{price}</span>
                            {rating && <span className="book-rating" aria-label={`${rating} out of 5 stars`}>★ {rating}</span>}
                        </div>
                        <button
                            type="button"
                            className="book-card-cart"
                            disabled={!inStock || adding || !bookId}
                            onClick={addToCart}
                        >
                            {!inStock ? 'Out of Stock' : adding ? 'Adding...' : 'Add to Cart'}
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <img src={cover} className="card-img-top" alt={title} />
                    <hr />
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text">{author}</p>
                        {description && <p className="card-description">{description}</p>}
                        <h5>₹{price}</h5>
                        {rating && <h6>★ {rating}</h6>}
                    </div>
                </>
            )}
        </article>
    )
}
