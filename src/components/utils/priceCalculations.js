/**
 * Calculate the discounted price of a product
 * @param {number} price - Original price
 * @param {number} discountPercentage - Discount percentage
 * @returns {number} - Discounted price
 */
export const calculateDiscountedPrice = (price, discountPercentage) => {
  return price - (price * discountPercentage / 100);
};

/**
 * Format price with currency symbol
 * @param {number} price - Price to format
 * @param {string} currency - Currency symbol (default: $)
 * @returns {string} - Formatted price
 */
export const formatPrice = (price, currency = '$') => {
  return `${currency}${price.toFixed(2)}`;
};

/**
 * Calculate total cart value
 * @param {Array} cartItems - Array of cart items
 * @returns {number} - Total cart value
 */
export const calculateCartTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    const discountedPrice = calculateDiscountedPrice(item.price, item.discountPercentage);
    return total + (discountedPrice * item.quantity);
  }, 0);
};

/**
 * Calculate savings from discount
 * @param {number} price - Original price
 * @param {number} discountPercentage - Discount percentage
 * @returns {number} - Amount saved
 */
export const calculateSavings = (price, discountPercentage) => {
  return (price * discountPercentage / 100);
};

/**
 * Calculate cart subtotal (before discounts)
 * @param {Array} cartItems - Array of cart items
 * @returns {number} - Subtotal
 */
export const calculateSubtotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
};

/**
 * Calculate total discount amount in cart
 * @param {Array} cartItems - Array of cart items
 * @returns {number} - Total discount amount
 */
export const calculateTotalDiscount = (cartItems) => {
  return cartItems.reduce((total, item) => {
    const savings = calculateSavings(item.price, item.discountPercentage);
    return total + (savings * item.quantity);
  }, 0);
};