import "./SideBar.css";

const categories = [
  "Fiction",
  "Non Fiction",
  "Self Help",
  "Science Fiction",
  "Biography",
  "Children",
  "Business",
  "Technology",
];

const priceRanges = [
  { label: "₹0 – ₹200", min: 0, max: 200 },
  { label: "₹200 – ₹400", min: 200, max: 400 },
  { label: "₹400 – ₹600", min: 400, max: 600 },
  { label: "₹600 – ₹1000", min: 600, max: 1000 },
];

const ratings = [4, 3, 2, 1];

export default function Sidebar() {
  return (
    <aside className="category-sidebar">
      <div className="sidebar-heading">
        <h2>Categories</h2>
      </div>

      <div className="filter-section">
        {categories.map((category) => (
          <label className="filter-option" key={category}>
            <input
              type="checkbox"
              name="category"
            />
            <span>{category}</span>
          </label>
        ))}
      </div>

      <div className="filter-divider" />

      <div className="filter-section">
        <h3>Price Range</h3>

        {priceRanges.map((range) => (
          <label className="filter-option" key={range.label}>
            <input
              type="checkbox"
              name="price"
            />
            <span>{range.label}</span>
          </label>
        ))}

        {/* <div className="price-slider">
          <input
            type="range"
            min="0"
            max="1000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />

          <div className="price-labels">
            <span>₹0</span>
            <span>₹{maxPrice}</span>
          </div>
        </div> */}
      </div>

      <div className="filter-divider" />

      <div className="filter-section">
        <h4>Ratings</h4>

        {ratings.map((rating) => (
          <label className="filter-option" key={rating}>
            <input
              type="checkbox"
              name="rating"
            />

            <span>
              {rating} ★ & above
            </span>
          </label>
        ))}
      </div>

      <div className="filter-divider" />

      <div className="filter-section">
        <h4>Availability</h4>

        {["In Stock", "Out of Stock"].map((item) => (
          <label className="filter-option" key={item}>
            <input
              type="checkbox"
              name="availability"
            />
            <span>{item}</span>
          </label>
        ))}
      </div>

      <button type="button" className="clear-filters">
        Clear All Filters
      </button>
    </aside>
  );
}