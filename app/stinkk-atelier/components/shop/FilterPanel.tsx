import React from 'react';

const FilterPanel = () => {
  return (
    <div className="filter-panel">
      <h2 className="filter-title">Filter Projects</h2>
      <div className="filter-options">
        <div className="filter-option">
          <label htmlFor="category">Category</label>
          <select id="category" name="category">
            <option value="">All</option>
            <option value="apparel">Apparel</option>
            <option value="accessories">Accessories</option>
            <option value="footwear">Footwear</option>
          </select>
        </div>
        <div className="filter-option">
          <label htmlFor="price">Price Range</label>
          <input type="range" id="price" name="price" min="0" max="1000" />
        </div>
        <div className="filter-option">
          <label htmlFor="sort">Sort By</label>
          <select id="sort" name="sort">
            <option value="newest">Newest</option>
            <option value="priceLowToHigh">Price: Low to High</option>
            <option value="priceHighToLow">Price: High to Low</option>
          </select>
        </div>
      </div>
      <button className="btn apply-filters">Apply Filters</button>
    </div>
  );
};

export default FilterPanel;