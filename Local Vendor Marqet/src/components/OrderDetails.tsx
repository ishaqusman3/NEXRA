import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, MapPin, Phone, MessageCircle, Download, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function OrderDetails({ order, onBackClick, vendors, onTrackPackage }) {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getVendorInfo = (vendorId) => {
    return vendors.find(v => v.id === vendorId) || { name: 'Unknown Vendor', phone: '', whatsapp: '' };
  };

  const handleContactVendor = (vendor, type) => {
    if (type === 'whatsapp' && vendor.whatsapp) {
      const message = encodeURIComponent(`Hi! I'm inquiring about my order #${order.id}`);
      window.open(`https://wa.me/${vendor.whatsapp.replace('+', '')}?text=${message}`, '_blank');
    } else if (type === 'call' && vendor.phone) {
      window.open(`tel:${vendor.phone}`, '_self');
    }
  };

  const trackingSteps = [
    { 
      status: 'Order Placed', 
      completed: true, 
      date: order.date, 
      icon: CheckCircle,
      description: 'Your order has been received and is being processed'
    },
    { 
      status: 'Processing', 
      completed: order.status !== 'Processing' || order.status === 'Processing', 
      date: order.status === 'Processing' ? 'In Progress' : order.processingDate || '',
      icon: Package,
      description: 'Vendor is preparing your order for shipment'
    },
    { 
      status: 'Shipped', 
      completed: order.status === 'Shipped' || order.status === 'Delivered', 
      date: order.shippedDate || '',
      icon: Truck,
      description: 'Your order is on its way to you'
    },
    { 
      status: 'Delivered', 
      completed: order.status === 'Delivered', 
      date: order.deliveredDate || '',
      icon: CheckCircle,
      description: 'Order has been delivered successfully'
    }
  ];

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Order not found</p>
        <Button onClick={onBackClick} className="mt-4">Back to Orders</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBackClick}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
            <p className="text-gray-600">Order #{order.id}</p>
          </div>
          <Badge className={getStatusColor(order.status)} size="lg">
            {order.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Tracking */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Order Tracking</h2>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <step.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                          {step.status}
                        </h3>
                        <span className="text-sm text-gray-500">{step.date}</span>
                      </div>
                      <p className={`text-sm ${step.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Order Items</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {order.items.map((item) => {
                  const vendor = getVendorInfo(item.vendorId);
                  return (
                    <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">Vendor: {vendor.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        <div className="flex items-center mt-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm text-gray-600 ml-1">{item.rating || 'Not rated yet'}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</p>
                        <p className="text-sm text-gray-600">₦{item.price.toLocaleString()} each</p>
                      </div>
                      <div className="flex space-x-2">
                        {vendor.whatsapp && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleContactVendor(vendor, 'whatsapp')}
                          >
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                        )}
                        {vendor.phone && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleContactVendor(vendor, 'call')}
                          >
                            <Phone className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Shipping Information</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Delivery Address</h3>
                  <div className="text-gray-600">
                    <p>{order.shippingInfo?.fullName}</p>
                    <p>{order.shippingAddress}</p>
                    <p>{order.shippingInfo?.phone}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Delivery Information</h3>
                  <div className="text-gray-600">
                    <p>Estimated Delivery: {order.estimatedDelivery}</p>
                    <p>Shipping Method: Standard Delivery</p>
                    {order.trackingNumber && (
                      <p>Tracking Number: {order.trackingNumber}</p>
                    )}
                  </div>
                </div>
              </div>
              {order.shippingInfo?.notes && (
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                  <h4 className="font-medium text-yellow-900">Delivery Notes</h4>
                  <p className="text-yellow-800 text-sm">{order.shippingInfo.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">₦{order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">₦{order.shipping.toLocaleString()}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-lg font-bold text-green-600">₦{order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Order Actions</h3>
              <div className="space-y-3">
                {(order.status.toLowerCase() === 'shipped' || order.status.toLowerCase() === 'delivered') && (
                  <Button 
                    onClick={() => onTrackPackage && onTrackPackage(order)}
                    className="w-full"
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    Track Package
                  </Button>
                )}
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Invoice
                </Button>
                {order.status.toLowerCase() === 'delivered' && (
                  <Button variant="outline" className="w-full">
                    <Star className="h-4 w-4 mr-2" />
                    Rate Products
                  </Button>
                )}
                {order.status.toLowerCase() !== 'delivered' && order.status.toLowerCase() !== 'cancelled' && (
                  <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
                    Cancel Order
                  </Button>
                )}
                <Button variant="outline" className="w-full">
                  Order Again
                </Button>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
            <h3 className="font-medium text-blue-900 mb-2">Need Help?</h3>
            <p className="text-blue-800 text-sm mb-4">
              Contact our support team if you have any questions about your order.
            </p>
            <div className="space-y-2">
              <Button size="sm" variant="outline" className="w-full text-blue-600">
                <MessageCircle className="h-4 w-4 mr-2" />
                Live Chat
              </Button>
              <Button size="sm" variant="outline" className="w-full text-blue-600">
                <Phone className="h-4 w-4 mr-2" />
                Call Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}