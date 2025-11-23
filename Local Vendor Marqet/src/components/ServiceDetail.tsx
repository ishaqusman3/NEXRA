import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ArrowLeft, Star, MapPin, Clock, Calendar, Phone, MessageCircle, Shield, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ServiceDetail({ service, vendor, onBackClick, onVendorClick, isAuthenticated }) {
  if (!service) return null;

  return (
    <div className="max-w-6xl mx-auto">
      <Button
        variant="ghost"
        onClick={onBackClick}
        className="mb-6 flex items-center"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Services
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Service Images */}
        <div className="space-y-4">
          <div className="relative">
            <ImageWithFallback
              src={service.image}
              alt={service.name}
              className="w-full h-96 object-cover rounded-lg"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-blue-600 text-white">
                {service.category}
              </Badge>
            </div>
            {service.available && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-green-600 text-white">
                  Available Now
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* Service Details */}
        <div className="space-y-6">
          <div>
            <h1 className="mb-4">{service.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="ml-1 font-medium">{service.rating}</span>
                <span className="text-gray-500 ml-1">({service.reviews} reviews)</span>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{service.location}</span>
              </div>
            </div>

            <div className="flex items-baseline space-x-2 mb-6">
              <span className="text-3xl font-bold text-blue-600">₦{service.price.toLocaleString()}</span>
              <span className="text-gray-500">per {service.priceUnit}</span>
            </div>

            <p className="text-gray-700 mb-6">{service.description}</p>

            {/* Service Features */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Duration</p>
                  <p className="text-sm text-gray-600">{service.duration}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Availability</p>
                  <p className="text-sm text-gray-600">Mon-Sat</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Warranty</p>
                  <p className="text-sm text-gray-600">{service.warranty || '30 days'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Experience</p>
                  <p className="text-sm text-gray-600">{service.experience || '5+ years'}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => window.open(`https://wa.me/${vendor?.whatsapp?.replace('+', '')}?text=Hi, I'm interested in ${service.name} service`, '_blank')}
                disabled={!service.available}
                className="w-full"
                size="lg"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Now
              </Button>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => window.open(`https://wa.me/${vendor?.whatsapp?.replace('+', '')}?text=Hi, I'm interested in ${service.name} service`, '_blank')}
                  className="flex-1"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.open(`tel:${vendor?.phone}`, '_self')}
                  className="flex-1"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>

          {/* Vendor Info */}
          {vendor && (
            <Card className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <ImageWithFallback
                  src={vendor.avatar}
                  alt={vendor.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{vendor.name}</h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span>{vendor.rating} • {vendor.reviews} reviews</span>
                  </div>
                </div>
                {vendor.verified && (
                  <Badge className="bg-blue-100 text-blue-800">
                    Verified
                  </Badge>
                )}
              </div>
              <Button
                variant="outline"
                onClick={() => onVendorClick(vendor)}
                className="w-full"
              >
                View Vendor Profile
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
