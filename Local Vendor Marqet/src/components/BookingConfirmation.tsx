import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, CheckCircle, Calendar, Clock, MapPin, Phone, MessageCircle } from 'lucide-react';

export function BookingConfirmation({ 
  isOpen, 
  onClose, 
  bookingDetails,
  onViewBookings
}) {
  if (!isOpen || !bookingDetails) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-black/20 flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-xl border border-white/20 max-w-lg w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h2>
              <p className="text-gray-600">Your service has been booked successfully</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Booking Details */}
        <div className="p-6 space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-blue-900">Booking ID</span>
              <span className="text-blue-800 font-mono">{bookingDetails.id}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-blue-900">Service</span>
              <span className="text-blue-800 font-medium">{bookingDetails.serviceName}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-blue-900">Total Cost</span>
              <span className="text-blue-800 font-bold">₦{bookingDetails.price.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-blue-900">Status</span>
              <Badge className="bg-yellow-100 text-yellow-800">Pending Confirmation</Badge>
            </div>
          </div>

          {/* Schedule Details */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Scheduled Details</h3>
            
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Date</p>
                <p className="text-sm text-gray-600">{new Date(bookingDetails.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Time</p>
                <p className="text-sm text-gray-600">{bookingDetails.time}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <MapPin className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Service Address</p>
                <p className="text-sm text-gray-600">{bookingDetails.customerInfo.address}</p>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• The service provider will confirm your booking within 24 hours</p>
              <p>• You'll receive SMS/Email updates about your booking status</p>
              <p>• The vendor will contact you before the scheduled time</p>
            </div>
          </div>

          {/* Contact Vendor */}
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <h4 className="font-medium text-amber-900 mb-2">Need to contact the vendor?</h4>
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(`https://wa.me/${bookingDetails.vendorPhone?.replace('+', '')}`, '_blank')}
                className="flex-1 text-green-600 border-green-200 hover:bg-green-50"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(`tel:${bookingDetails.vendorPhone}`, '_self')}
                className="flex-1 text-blue-600 border-blue-200 hover:bg-blue-50"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button onClick={onViewBookings} className="flex-1">
              <Calendar className="h-4 w-4 mr-2" />
              View My Bookings
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Continue Browsing
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}