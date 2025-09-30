import React from 'react';
import { ShoppingCart, Search, Filter } from 'lucide-react';

const Header = ({ searchQuery, setSearchQuery, cartItemsCount, onCartClick, onFilterClick }) => {
  return (
    <header className="bg-orange-500 text-white sticky top-0 z-40 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          {/* Logo + Title */}
          <div className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="Lazapee Logo" 
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-3xl font-bold flex items-center gap-2">
              Lazapee
            </h1>
          </div>

          {/* Cart Button */}
          <button 
            onClick={onCartClick}
            className="relative bg-white text-orange-500 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            <ShoppingCart size={20} />
            Cart
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
        
        {/* Search + Filter */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products, brands, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
          <button 
            onClick={onFilterClick}
            className="bg-white text-orange-500 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors md:hidden flex items-center gap-2"
          >
            <Filter size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
