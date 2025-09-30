import React, { useState } from 'react';
import { X, Star } from 'lucide-react';

const ProductDetailModal = ({ product, onClose, onAddToCart }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const discountedPrice = product.price - (product.price * product.discountPercentage / 100);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full my-8 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
        >
          <X size={24} />
        </button>
        
        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <img 
              src={product.images[selectedImage]} 
              alt={product.title}
              className="w-full h-96 object-cover rounded-lg mb-4"
            />
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <img 
                  key={idx}
                  src={img}
                  alt={`${product.title} ${idx + 1}`}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${
                    selectedImage === idx ? 'border-orange-500' : 'border-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div>
            <p className="text-sm text-gray-500 mb-2">{product.brand || product.category}</p>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h2>
            
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-gray-600">({product.rating} rating)</span>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-4 mb-2">
                <p className="text-4xl font-bold text-orange-600">${discountedPrice.toFixed(2)}</p>
                {product.discountPercentage > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-md font-bold">
                    -{Math.round(product.discountPercentage)}%
                  </span>
                )}
              </div>
              {product.discountPercentage > 0 && (
                <p className="text-lg text-gray-400 line-through">${product.price.toFixed(2)}</p>
              )}
            </div>

            <div className="mb-6 space-y-2">
              <p className="text-gray-700"><span className="font-semibold">Category:</span> {product.category}</p>
              {product.brand && <p className="text-gray-700"><span className="font-semibold">Brand:</span> {product.brand}</p>}
              <p className="text-gray-700"><span className="font-semibold">Stock:</span> {product.stock} units available</p>
              <p className="text-gray-700"><span className="font-semibold">SKU:</span> {product.sku}</p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">Description</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            {product.tags && product.tags.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              disabled={product.stock === 0}
              className={`w-full py-3 rounded-lg font-semibold text-lg transition-colors ${
                product.stock === 0 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-orange-500 text-white hover:bg-orange-600'
              }`}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;