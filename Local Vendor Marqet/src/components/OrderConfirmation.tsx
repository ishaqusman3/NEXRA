import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, CheckCircle, Package, Truck, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function OrderConfirmation({ 
  isOpen, 
  onClose, 
  orderDetails, 
  onTrackOrder
}) {
  // Mock ads data
  const ads = [
    {
      id: 1,
      title: 'Northern Beauty Premium',
      subtitle: '20% Off Skincare',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
      cta: 'Shop Now',
      badge: 'Limited Time'
    },
    {
      id: 2,
      title: 'Kano Traditional Crafts',
      subtitle: 'New Collection Available',
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300',
      cta: 'View Collection',
      badge: 'New'
    },
    {
      id: 3,
      title: 'Fresh Local Honey',
      subtitle: 'Farm to Table Quality',
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300',
      cta: 'Order Now',
      badge: 'Organic'
    },
    {
      id: 4,
      title: 'Tech Repair Services',
      subtitle: 'Expert Phone Repairs',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300',
      cta: 'Book Service',
      badge: 'Professional'
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-black/20 flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Thank You for Your Order!</h2>
              <p className="text-gray-600">Your order has been successfully placed</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Order Summary */}
        <div className="p-6 border-b">
          <div className="bg-blue-50 p-4 rounded-lg mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-blue-900">Order ID</span>
              <span className="text-blue-800 font-mono">{orderDetails.id}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-blue-900">Total Amount</span>
              <span className="text-blue-800 font-bold">₦{orderDetails.total.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-blue-900">Status</span>
              <Badge className="bg-yellow-100 text-yellow-800">Processing</Badge>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Order Items</h3>
            {orderDetails.items.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
                <span className="font-medium text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>Delivery to: {orderDetails.shippingAddress}</span>
            </div>
          </div>
        </div>

        {/* Featured Ads */}
        <div className="p-6 border-b bg-gradient-to-br from-amber-50 to-yellow-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Featured for You</h3>
            <span className="text-xs text-amber-800 bg-amber-100 px-2 py-1 rounded-full font-medium">Sponsored</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {ads.slice(0, 4).map((ad) => (
              <div key={ad.id} className="relative border rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <div className="relative">
                  <ImageWithFallback
                    src={ad.image}
                    alt={ad.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="text-xs bg-gradient-to-r from-amber-500 to-yellow-600 text-black px-2 py-1 rounded-full font-medium shadow-sm">
                      {ad.badge}
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-gray-900 text-sm mb-1">{ad.title}</h4>
                  <p className="text-gray-600 text-xs mb-2">{ad.subtitle}</p>
                  <Button 
                    size="sm" 
                    className="w-full text-xs bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-black font-semibold shadow-md border-0"
                  >
                    {ad.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <Package className="h-3 w-3 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">Your order is being processed by the vendor</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <Truck className="h-3 w-3 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">You'll receive SMS/Email updates on delivery status</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-3 w-3 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">Expected delivery: 2-5 business days</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button onClick={onTrackOrder} className="flex-1">
              <Package className="h-4 w-4 mr-2" />
              Proceed to Track Order
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}