import React from "react";
import { Star } from "lucide-react";

const ProductCard = ({ product, onProductClick, onAddToCart }) => {
  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      <div onClick={() => onProductClick(product)} className="relative">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
        {product.discountPercentage > 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-bold">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <span className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-md text-xs">
            Only {product.stock} left!
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">
          {/* Show brand if available, otherwise show category name */}
          {product.brand || (product.category?.name ?? "Uncategorized")}
        </p>
        <h3 className="font-semibold text-gray-800 mb-2 truncate">
          {product.title}
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-2">
            ({product.rating})
          </span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xl font-bold text-orange-600">
              ${discountedPrice.toFixed(2)}
            </p>
            {product.discountPercentage > 0 && (
              <p className="text-sm text-gray-400 line-through">
                ${product.price.toFixed(2)}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          disabled={product.stock === 0}
          className={`w-full py-2 rounded-md font-semibold transition-colors ${
            product.stock === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-orange-500 text-white hover:bg-orange-600"
          }`}
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
