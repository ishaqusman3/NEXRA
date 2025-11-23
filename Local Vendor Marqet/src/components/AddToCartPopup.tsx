import React, { useEffect, useState, useCallback } from 'react';
import { CheckCircle, X, ShoppingCart, Eye } from 'lucide-react';
import { Button } from './ui/button';

export function AddToCartPopup({ 
  isOpen, 
  onClose, 
  product, 
  onViewCart, 
  onContinueShopping 
}) {
  const [isVisible, setIsVisible] = useState(false);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300); // Wait for animation to complete
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Auto close after 4 seconds
      const timer = setTimeout(() => {
        handleClose();
      }, 4000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/10 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Popup */}
      <div className={`
        relative bg-white rounded-lg shadow-2xl border max-w-md w-full mx-4 p-6
        transform transition-all duration-300 ease-out
        ${isVisible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95'}
      `}>
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close popup"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Success Icon & Message */}
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Added to Cart!
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              <span className="font-medium">{product?.name}</span> has been added to your shopping cart.
            </p>
          </div>
        </div>

        {/* Product Info */}
        {product && (
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg mb-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-12 h-12 object-cover rounded-md"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {product.name}
              </p>
              <p className="text-sm text-gray-600">
                ₦{product.price?.toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            onClick={() => {
              onViewCart();
              handleClose();
            }}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            View Cart
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              onContinueShopping();
              handleClose();
            }}
            className="flex-1"
          >
            <Eye className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
        </div>

        {/* Quick Stats (Optional) */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-center text-gray-500">
            Free delivery on orders over ₦10,000
          </p>
        </div>
      </div>
    </div>
  );
}