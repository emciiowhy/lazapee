/**
 * Filter products by search query
 * @param {Array} products - Array of products
 * @param {string} query - Search query
 * @returns {Array} - Filtered products
 */
export const searchProducts = (products, query) => {
  if (!query) return products;
  
  const lowerQuery = query.toLowerCase();
  return products.filter(product => 
    product.title.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery) ||
    product.brand?.toLowerCase().includes(lowerQuery) ||
    product.category.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Filter products by category
 * @param {Array} products - Array of products
 * @param {string} category - Category to filter by
 * @returns {Array} - Filtered products
 */
export const filterByCategory = (products, category) => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

/**
 * Filter products by price range
 * @param {Array} products - Array of products
 * @param {Array} priceRange - [min, max] price range
 * @returns {Array} - Filtered products
 */
export const filterByPriceRange = (products, priceRange) => {
  const [min, max] = priceRange;
  return products.filter(product => {
    const price = product.price - (product.price * product.discountPercentage / 100);
    return price >= min && price <= max;
  });
};

/**
 * Sort products by specified criteria
 * @param {Array} products - Array of products
 * @param {string} sortBy - Sort criteria
 * @returns {Array} - Sorted products
 */
export const sortProducts = (products, sortBy) => {
  const productsCopy = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return productsCopy.sort((a, b) => {
        const priceA = a.price - (a.price * a.discountPercentage / 100);
        const priceB = b.price - (b.price * b.discountPercentage / 100);
        return priceA - priceB;
      });
    
    case 'price-high':
      return productsCopy.sort((a, b) => {
        const priceA = a.price - (a.price * a.discountPercentage / 100);
        const priceB = b.price - (b.price * b.discountPercentage / 100);
        return priceB - priceA;
      });
    
    case 'rating':
      return productsCopy.sort((a, b) => b.rating - a.rating);
    
    case 'discount':
      return productsCopy.sort((a, b) => b.discountPercentage - a.discountPercentage);
    
    case 'name-asc':
      return productsCopy.sort((a, b) => a.title.localeCompare(b.title));
    
    case 'name-desc':
      return productsCopy.sort((a, b) => b.title.localeCompare(a.title));
    
    default:
      return productsCopy;
  }
};

/**
 * Apply all filters to products
 * @param {Array} products - Array of products
 * @param {Object} filters - Filter options
 * @returns {Array} - Filtered and sorted products
 */
export const applyAllFilters = (products, filters) => {
  let result = [...products];
  
  // Apply search
  result = searchProducts(result, filters.searchQuery);
  
  // Apply category filter
  result = filterByCategory(result, filters.category);
  
  // Apply price range filter
  result = filterByPriceRange(result, filters.priceRange);
  
  // Apply sorting
  result = sortProducts(result, filters.sortBy);
  
  return result;
};

/**
 * Get unique categories from products
 * @param {Array} products - Array of products
 * @returns {Array} - Unique categories
 */
export const getUniqueCategories = (products) => {
  const categories = products.map(product => product.category);
  return [...new Set(categories)];
};

/**
 * Get price range from products
 * @param {Array} products - Array of products
 * @returns {Object} - { min, max } price range
 */
export const getPriceRange = (products) => {
  if (products.length === 0) return { min: 0, max: 0 };
  
  const prices = products.map(product => 
    product.price - (product.price * product.discountPercentage / 100)
  );
  
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices))
  };
};