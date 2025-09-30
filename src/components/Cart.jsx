import React, { useState } from "react";
import { X, Minus, Plus, CheckCircle, ShoppingCart } from "lucide-react";

const Cart = ({ cart, onUpdateQuantity, onRemoveItem, onClose, onCheckout }) => {
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const total = cart.reduce((sum, item) => {
    const discountedPrice = item.price - (item.price * item.discountPercentage / 100);
    return sum + discountedPrice * item.quantity;
  }, 0);

  const handleCheckout = () => {
    setCheckoutSuccess(true); // ✅ show success message

    if (onCheckout) {
      onCheckout(); // ✅ clear cart in parent
    }

    // Wait 2s before closing the modal
    setTimeout(() => {
      setCheckoutSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end md:items-center justify-end">
      <div className="bg-white w-full md:w-96 h-full md:h-auto md:max-h-screen md:rounded-l-lg flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Shopping Cart ({cart.length})</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 && !checkoutSuccess ? (
            <div className="text-center py-8 text-gray-500">
              <ShoppingCart size={48} className="mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const discountedPrice = item.price - (item.price * item.discountPercentage / 100);
                return (
                  <div key={item.id} className="flex gap-4 border-b pb-4">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                      <p className="text-orange-600 font-bold">
                        ${discountedPrice.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          className="bg-gray-200 p-1 rounded hover:bg-gray-300 disabled:opacity-50"
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="ml-auto text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkoutSuccess && (
          <div className="border-t p-4">
            <div className="flex justify-between mb-4">
              <span className="font-semibold text-lg">Total:</span>
              <span className="font-bold text-2xl text-orange-600">
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}

        {/* ✅ Success Message */}
        {checkoutSuccess && (
          <div className="p-6 text-center text-green-600 font-semibold text-lg">
            <div className="flex justify-center mb-2">
              <CheckCircle size={32} />
            </div>
            Checkout Successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
