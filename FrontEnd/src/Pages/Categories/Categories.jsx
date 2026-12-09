import { useEffect, useMemo, useState } from 'react';
import '../Categories/Categories.css';
import Sidebar from '../../Components/Categories/SideBar/SideBar';
import Card from '../../Components/Card/Card';
import { api, getErrorMessage, getImageUrl } from '../../api';

const priceRanges = {
  '₹0 – ₹200': (price) => price < 200,
  '₹200 – ₹400': (price) => price >= 200 && price < 400,
  '₹400 – ₹600': (price) => price >= 400 && price < 600,
  '₹600 – ₹1000': (price) => price >= 600 && price <= 1000,
};

export default function Categories() {
  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({ categories: [], priceRanges: [] });
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/book/get_books')
      .then(({ data }) => setBooks(Array.isArray(data) ? data : []))
      .catch((requestError) => setError(getErrorMessage(requestError, 'Could not load books.')))
      .finally(() => setLoading(false));
  }, []);

  const visibleBooks = useMemo(() => {
    let result = books.filter((book) => {
      const price = Number(book.bookPrice || 0);
      const categoryMatches = !filters.categories.length || filters.categories.includes(book.bookCategory);
      const priceMatches = !filters.priceRanges.length || filters.priceRanges.some((range) => priceRanges[range]?.(price));
      return categoryMatches && priceMatches;
    });

    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.bookPrice - b.bookPrice);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.bookPrice - a.bookPrice);
    return result;
  }, [books, filters, sortBy]);

  return (
    <main className="categories-page">
      <div className="categories-layout">
        <Sidebar onFiltersChange={setFilters} />
        <section className="book-listing">
          <div className="listing-header">
            <div>
              <h1>All Books</h1>
              <p className="results-count">{visibleBooks.length} books found</p>
            </div>
            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>
          {error && <p className="adminFormMessage error" role="alert">{error}</p>}
          {loading ? (
            <p role="status">Loading books...</p>
          ) : visibleBooks.length ? (
            <div className="book-grid">
              {visibleBooks.map((book) => (
                <Card
                  key={book.bookId}
                  bookId={book.bookId}
                  title={book.bookTitle}
                  author={book.bookAuthor}
                  price={book.bookPrice}
                  image={getImageUrl(book.bookImage)}
                  inStock={true}
                  variant="listing"
                />
              ))}
            </div>
          ) : !error ? (
            <div className="empty-results">
              <h2>{books.length ? 'No books match these filters' : 'No books available yet'}</h2>
              <p>{books.length ? 'Try adjusting your filters.' : 'Please check back soon.'}</p>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
