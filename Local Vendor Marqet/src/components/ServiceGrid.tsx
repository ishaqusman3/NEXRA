import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Star, Clock, MapPin, Calendar, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ServiceGrid({ services, onViewService, onBookService }) {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-500 text-white text-xs">Featured</Badge>;
      case 'high':
        return <Badge className="bg-blue-500 text-white text-xs">Priority</Badge>;
      default:
        return null;
    }
  };

  if (services.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">
          <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No services found matching your criteria.</p>
        </div>
      </div>
    );
  }

  const sponsoredCount = services.filter(s => s.isSponsored).length;

  return (
    <div className="space-y-4">
      {sponsoredCount > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <div className="flex items-center space-x-2 text-sm text-yellow-800">
            <Star className="h-4 w-4 fill-current" />
            <span>
              {sponsoredCount} sponsored service{sponsoredCount > 1 ? 's' : ''} shown first
            </span>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
        <div key={service.id} className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden ${
          service.isSponsored ? 'border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' : ''
        }`}>
          <div className="relative">
            <ImageWithFallback
              src={service.image}
              alt={service.name}
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-2 left-2 space-y-1">
              <Badge className="bg-blue-600 text-white">
                {service.category}
              </Badge>
              {service.isSponsored && (
                <Badge className="bg-yellow-500 text-white text-xs">
                  <Star className="h-3 w-3 mr-1 fill-current" />
                  Sponsored
                </Badge>
              )}
            </div>
            <div className="absolute top-2 right-2 space-y-1">
              {service.available && (
                <Badge className="bg-green-600 text-white">
                  Available Now
                </Badge>
              )}
              {service.isSponsored && getPriorityBadge(service.sponsoredPriority)}
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 text-lg">{service.name}</h3>
              <div className="text-right">
                <p className="font-bold text-blue-600">₦{service.price.toLocaleString()}</p>
                <p className="text-xs text-gray-500">per {service.priceUnit}</p>
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{service.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                <span>{service.location}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2 text-gray-400" />
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Star className="h-4 w-4 mr-2 text-yellow-400 fill-current" />
                <span>{service.rating} ({service.reviews} reviews)</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <ImageWithFallback
                  src={service.vendor?.avatar}
                  alt={service.vendor?.name}
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm text-gray-600">{service.vendor?.name}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewService(service.id)}
                className="flex-1"
              >
                View Details
              </Button>
              <Button
                size="sm"
                onClick={() => onBookService(service)}
                disabled={!service.available}
                className="flex-1"
              >
                <MessageCircle className="h-3 w-3 mr-1" />
                Contact Now
              </Button>
            </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}