import React from 'react';
import { X } from 'lucide-react';

const FilterSidebar = ({ 
  showFilters, 
  setShowFilters, 
  sortBy, 
  setSortBy, 
  selectedCategory, 
  setSelectedCategory, 
  categories, 
  priceRange, 
  setPriceRange, 
  resetFilters 
}) => {
  return (
    <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 bg-white p-4 rounded-lg shadow-md h-fit sticky top-24`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-lg">Filters</h2>
        <button 
          onClick={() => setShowFilters(false)}
          className="md:hidden text-gray-500"
        >
          <X size={20} />
        </button>
      </div>

      {/* Sort */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">Sort By</label>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="discount">Best Discount</option>
        </select>
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">Category</label>
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <input 
          type="range"
          min="0"
          max="2000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
          className="w-full"
        />
      </div>

      <button 
        onClick={resetFilters}
        className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
      >
        Reset Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;