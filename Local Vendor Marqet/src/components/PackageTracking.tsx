import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ArrowLeft, Package, MapPin, Clock, Truck, CheckCircle, AlertCircle, Phone, MessageCircle, Copy, Search } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PackageTracking({ onBackClick, orders, preSelectedOrder = null }) {
  const [trackingNumber, setTrackingNumber] = useState(preSelectedOrder?.trackingNumber || preSelectedOrder?.id || '');
  const [selectedOrder, setSelectedOrder] = useState(preSelectedOrder);
  const [searchError, setSearchError] = useState('');

  const handleTrackingSearch = () => {
    if (!trackingNumber.trim()) {
      setSearchError('Please enter a tracking number');
      return;
    }

    const order = orders.find(order => 
      order.trackingNumber?.toLowerCase() === trackingNumber.toLowerCase() ||
      order.id.toLowerCase() === trackingNumber.toLowerCase()
    );

    if (order) {
      setSelectedOrder(order);
      setSearchError('');
    } else {
      setSearchError('Tracking number not found. Please check and try again.');
      setSelectedOrder(null);
    }
  };

  const getTrackingSteps = (order) => {
    const baseSteps = [
      {
        id: 1,
        title: 'Order Confirmed',
        description: 'Your order has been confirmed and is being prepared',
        timestamp: order.date,
        completed: true,
        icon: CheckCircle
      },
      {
        id: 2,
        title: 'Package Prepared',
        description: 'Your items have been packaged and labeled',
        timestamp: order.status === 'Processing' ? null : 'Dec 21, 2024 09:30 AM',
        completed: order.status !== 'Processing',
        icon: Package
      },
      {
        id: 3,
        title: 'In Transit',
        description: 'Package is on its way to your location',
        timestamp: order.shippedDate || (order.status === 'Shipped' ? 'Dec 22, 2024 02:15 PM' : null),
        completed: order.status === 'Shipped' || order.status === 'Delivered',
        icon: Truck
      },
      {
        id: 4,
        title: 'Out for Delivery',
        description: 'Package is out for delivery in your area',
        timestamp: order.status === 'Delivered' ? 'Dec 23, 2024 10:00 AM' : null,
        completed: order.status === 'Delivered',
        icon: MapPin
      },
      {
        id: 5,
        title: 'Delivered',
        description: 'Package has been successfully delivered',
        timestamp: order.deliveredDate || null,
        completed: order.status === 'Delivered',
        icon: CheckCircle
      }
    ];

    return baseSteps;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Shipped':
        return 'bg-blue-100 text-blue-800';
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Button
        variant="ghost"
        onClick={onBackClick}
        className="mb-6 flex items-center"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Orders
      </Button>

      <div className="mb-8">
        <h1 className="mb-2">Track Your Package</h1>
        <p className="text-gray-600">Enter your tracking number or order ID to get real-time updates</p>
        {selectedOrder && (
          <div className="mt-3">
            <Badge className="bg-blue-100 text-blue-800">
              Currently viewing: Order {selectedOrder.id}
            </Badge>
            <Button
              variant="link"
              size="sm"
              onClick={() => {
                setSelectedOrder(null);
                setTrackingNumber('');
                setSearchError('');
              }}
              className="ml-2 text-blue-600 p-0 h-auto"
            >
              Search different order
            </Button>
          </div>
        )}
      </div>

      {/* Tracking Search */}
      <Card className="p-6 mb-8">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Enter tracking number or order ID (e.g., TRK123456789 or ORD-2024-001)"
                value={trackingNumber}
                onChange={(e) => {
                  setTrackingNumber(e.target.value);
                  setSearchError('');
                }}
                className="pl-10"
                onKeyPress={(e) => e.key === 'Enter' && handleTrackingSearch()}
              />
            </div>
            {searchError && (
              <p className="text-red-600 text-sm mt-2 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {searchError}
              </p>
            )}
          </div>
          <Button onClick={handleTrackingSearch}>
            Track Package
          </Button>
        </div>
      </Card>

      {/* Recent Orders Quick Access */}
      {!selectedOrder && orders.length > 0 && (
        <Card className="p-6 mb-8">
          <h3 className="mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => {
                  setSelectedOrder(order);
                  setTrackingNumber(order.trackingNumber || order.id);
                }}
              >
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-gray-600">
                    {order.trackingNumber && `Tracking: ${order.trackingNumber}`}
                  </p>
                </div>
                <Badge className={getStatusColor(order.status)}>
                  {order.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tracking Details */}
      {selectedOrder && (
        <div className="space-y-6">
          {/* Order Summary */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="mb-2">Order {selectedOrder.id}</h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Ordered on {selectedOrder.date}</span>
                  <span>•</span>
                  <span>₦{selectedOrder.total.toLocaleString()}</span>
                  <span>•</span>
                  <span>{selectedOrder.items.length} item(s)</span>
                </div>
              </div>
              <Badge className={`${getStatusColor(selectedOrder.status)} text-lg px-4 py-2`}>
                {selectedOrder.status}
              </Badge>
            </div>

            {selectedOrder.trackingNumber && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-blue-900">Tracking Number</p>
                    <p className="text-blue-800 font-mono text-lg">{selectedOrder.trackingNumber}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(selectedOrder.trackingNumber)}
                    className="text-blue-600 border-blue-200 hover:bg-blue-50"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                </div>
              </div>
            )}

            {/* Estimated Delivery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Clock className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">
                    {selectedOrder.status === 'Delivered' ? 'Delivered' : 'Estimated Delivery'}
                  </p>
                  <p className="text-gray-600">
                    {selectedOrder.deliveredDate || selectedOrder.estimatedDelivery}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Delivery Address</p>
                  <p className="text-gray-600">{selectedOrder.shippingAddress}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Tracking Timeline */}
          <Card className="p-6">
            <h3 className="mb-6">Package Journey</h3>
            <div className="relative">
              {getTrackingSteps(selectedOrder).map((step, index) => {
                const Icon = step.icon;
                const isLast = index === getTrackingSteps(selectedOrder).length - 1;
                
                return (
                  <div key={step.id} className="relative">
                    {!isLast && (
                      <div 
                        className={`absolute left-4 top-8 w-0.5 h-16 ${
                          step.completed ? 'bg-green-500' : 'bg-gray-200'
                        }`}
                      />
                    )}
                    
                    <div className="flex items-start space-x-4 pb-8">
                      <div 
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          step.completed 
                            ? 'bg-green-500 text-white' 
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`font-medium ${
                            step.completed ? 'text-gray-900' : 'text-gray-500'
                          }`}>
                            {step.title}
                          </h4>
                          {step.timestamp && (
                            <span className="text-sm text-gray-600">
                              {step.timestamp}
                            </span>
                          )}
                        </div>
                        <p className={`text-sm ${
                          step.completed ? 'text-gray-600' : 'text-gray-400'
                        }`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Order Items */}
          <Card className="p-6">
            <h3 className="mb-4">Items in this Order</h3>
            <div className="space-y-4">
              {selectedOrder.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₦{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Contact Support */}
          <Card className="p-6 bg-orange-50 border-orange-200">
            <h3 className="mb-4 text-orange-900">Need Help?</h3>
            <p className="text-orange-800 mb-4">
              If you have any questions about your delivery or need to make changes to your order, our support team is here to help.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                className="text-green-600 border-green-200 hover:bg-green-50"
                onClick={() => window.open('https://wa.me/2348000000000', '_blank')}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp Support
              </Button>
              <Button
                variant="outline"
                className="text-blue-600 border-blue-200 hover:bg-blue-50"
                onClick={() => window.open('tel:+2348000000000', '_self')}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Support
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}