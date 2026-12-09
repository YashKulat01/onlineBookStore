import { useState } from "react";
import "./SideBar.css";

const categories = [
  ["BOOKCATE_FICTION", "Fiction"],
  ["BOOKCATE_NONFICTION", "Non Fiction"],
  ["BOOKCATE_SCIFICTION", "Science Fiction"],
  ["BOOKCATE_FANTASY", "Fantasy"],
  ["BOOKCATE_HORROR", "Horror"],
  ["BOOKCATE_HISTORY", "History"],
  ["BOOKCATE_SCITECH", "Science & Technology"],
  ["BOOKCATE_COMPPROG", "Computer & Programming"],
  ["BOOKCATE_BIOAUTOBIO", "Biography & Autobiography"],
  ["BOOKCATE_BUSINESSMNG", "Business & Management"],
  ["BOOKCATE_COMICS", "Comics"],
  ["BOOKCATE_RELIGION", "Religion"],
  ["BOOKCATE_CHILDREN", "Children"],
];
const priceRanges = ["₹0 – ₹200", "₹200 – ₹400", "₹400 – ₹600", "₹600 – ₹1000"];

export default function Sidebar({ onFiltersChange }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);

  const toggle = (value, values) => (
    values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
  );

  const changeCategories = (value) => {
    const next = toggle(value, selectedCategories);
    setSelectedCategories(next);
    onFiltersChange?.({ categories: next, priceRanges: selectedPrices });
  };

  const changePrices = (value) => {
    const next = toggle(value, selectedPrices);
    setSelectedPrices(next);
    onFiltersChange?.({ categories: selectedCategories, priceRanges: next });
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPrices([]);
    onFiltersChange?.({ categories: [], priceRanges: [] });
  };

  return (
    <aside className="category-sidebar">
      <div className="sidebar-heading"><h2>Categories</h2></div>
      <div className="filter-section">
        {categories.map(([value, label]) => (
          <label className="filter-option" key={value}>
            <input
              type="checkbox"
              checked={selectedCategories.includes(value)}
              onChange={() => changeCategories(value)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
      <div className="filter-divider" />
      <div className="filter-section">
        <h3>Price Range</h3>
        {priceRanges.map((range) => (
          <label className="filter-option" key={range}>
            <input
              type="checkbox"
              checked={selectedPrices.includes(range)}
              onChange={() => changePrices(range)}
            />
            <span>{range}</span>
          </label>
        ))}
      </div>
      <button
        type="button"
        className="clear-filters"
        onClick={clearFilters}
      >
        Clear All Filters
      </button>
    </aside>
  );
}
