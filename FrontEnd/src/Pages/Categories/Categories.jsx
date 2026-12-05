import React, { useMemo, useState } from 'react'
import '../Categories/Categories.css';
import Sidebar from '../../Components/Categories/SideBar/SideBar';
import Card from '../../Components/Card/Card';

const books = [
  { title: 'Atomic Habits', author: 'James Clear', price: 299, rating: 4.8, category: 'Self Help', inStock: true, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500' },
  { title: 'The Silent Patient', author: 'Alex Michaelides', price: 350, rating: 4.5, category: 'Fiction', inStock: true, image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500' },
  { title: 'The Psychology of Money', author: 'Morgan Housel', price: 399, rating: 4.7, category: 'Business', inStock: true, image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500' },
  { title: 'The Alchemist', author: 'Paulo Coelho', price: 249, rating: 4.6, category: 'Fiction', inStock: true, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500' },
  { title: 'The Midnight Library', author: 'Matt Haig', price: 320, rating: 4.3, category: 'Fiction', inStock: true, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500' },
  { title: 'The Design of Everyday Things', author: 'Don Norman', price: 520, rating: 4.7, category: 'Technology', inStock: true, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', price: 499, rating: 4.8, category: 'Non Fiction', inStock: false, image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=500' },
  { title: 'Project Hail Mary', author: 'Andy Weir', price: 599, rating: 4.9, category: 'Science Fiction', inStock: true, image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500' },
  { title: 'The Lean Startup', author: 'Eric Ries', price: 450, rating: 4.2, category: 'Business', inStock: true, image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500' },
  { title: 'Steve Jobs', author: 'Walter Isaacson', price: 650, rating: 4.6, category: 'Biography', inStock: true, image: 'https://images.unsplash.com/photo-1526243741027-444d633d7365?w=500' },
  { title: 'The Very Hungry Caterpillar', author: 'Eric Carle', price: 180, rating: 4.9, category: 'Children', inStock: true, image: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=500' },
  { title: 'Deep Work', author: 'Cal Newport', price: 380, rating: 4.4, category: 'Self Help', inStock: false, image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500' },
];

export default function Categories() {
  const [filters, setFilters] = useState({
    categories: [],
    priceRanges: [],
    rating: null,
    availability: [],
  });
  const [sortBy, setSortBy] = useState('featured');

  const visibleBooks = useMemo(() => {
    let result = books.filter((book) => {
      if (filters.categories.length && !filters.categories.includes(book.category)) return false;
      if (filters.priceRanges.length) {
        const inSelectedRange = filters.priceRanges.some((range) => {
          if (range === '₹0 – ₹200') return book.price >= 0 && book.price < 200;
          if (range === '₹200 – ₹400') return book.price >= 200 && book.price < 400;
          if (range === '₹400 – ₹600') return book.price >= 400 && book.price < 600;
          if (range === '₹600 – ₹1000') return book.price >= 600 && book.price <= 1000;
          return false;
        });
        if (!inSelectedRange) return false;
      }
      if (filters.rating && book.rating < filters.rating) return false;
      if (filters.availability.length) {
        const matchesAvailability = filters.availability.some((item) =>
          item === 'In Stock' ? book.inStock : !book.inStock
        );
        if (!matchesAvailability) return false;
      }
      return true;
    });

    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [filters, sortBy]);

  return (
    <main className="categories-page">
      <div className="categories-layout">
        <Sidebar onFiltersChange={setFilters} />

        <section className="book-listing">
          <div className="listing-header">
            <div>
              <p className="listing-eyebrow">Browse collection</p>
              <h1>All Books</h1>
            </div>
            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </label>
          </div>

          <p className="results-count">{visibleBooks.length} books found</p>

          {visibleBooks.length ? (
            <div className="book-grid">
              {visibleBooks.map((book) => (
                <Card key={book.title} {...book} variant="listing" />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <h2>No books found</h2>
              <p>Try clearing one or more filters.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
