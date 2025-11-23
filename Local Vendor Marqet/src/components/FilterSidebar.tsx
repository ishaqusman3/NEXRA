import React from 'react';
import { Button } from './ui/button';
import { MapPin, Tag, Filter, X } from 'lucide-react';

export function FilterSidebar({ 
  categories, 
  locations, 
  selectedCategory, 
  selectedLocation, 
  onCategoryChange, 
  onLocationChange,
  isServices = false
}) {
  const clearFilters = () => {
    onCategoryChange('all');
    onLocationChange('all');
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedLocation !== 'all';

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Filter className="h-5 w-5 mr-2" />
          Filters
        </h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-red-600 hover:text-red-700"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Location Filter */}
      <div className="mb-8">
        <h4 className="font-medium text-gray-900 mb-3 flex items-center">
          <MapPin className="h-4 w-4 mr-2 text-blue-600" />
          Location
        </h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="location"
              value="all"
              checked={selectedLocation === 'all'}
              onChange={(e) => onLocationChange(e.target.value)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
            />
            <span className="ml-3 text-sm text-gray-700">All Locations</span>
          </label>
          {locations.map((location) => (
            <label key={location} className="flex items-center">
              <input
                type="radio"
                name="location"
                value={location}
                checked={selectedLocation === location}
                onChange={(e) => onLocationChange(e.target.value)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="ml-3 text-sm text-gray-700">{location}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <h4 className="font-medium text-gray-900 mb-3 flex items-center">
          <Tag className="h-4 w-4 mr-2 text-green-600" />
          Category
        </h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === 'all'}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
            />
            <span className="ml-3 text-sm text-gray-700">All Categories</span>
          </label>
          {categories.map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="ml-3 text-sm text-gray-700">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border-t pt-6">
        <h4 className="font-medium text-gray-900 mb-3">Quick Actions</h4>
        <div className="space-y-2">
          {isServices ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Plumbing');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                🔧 Plumbing Services
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Electrical');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                ⚡ Electrical Work
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Cleaning');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                🧹 Cleaning Services
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Beauty');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                💄 Beauty Services
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Food');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                🍲 Local Foods
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Fashion');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                👘 Traditional Fashion
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Tech');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                📱 Tech Services
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onCategoryChange('Beauty');
                  onLocationChange('all');
                }}
                className="w-full justify-start"
              >
                🧴 Natural Beauty
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Information */}
      <div className="border-t pt-6 mt-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h5 className="font-medium text-blue-900 mb-2">About Marqet</h5>
          <p className="text-sm text-blue-800">
            Connecting buyers with authentic local vendors across Northern Nigeria. 
            Supporting local businesses in Kano, Katsina, Kaduna, and Abuja.
          </p>
        </div>
      </div>
    </div>
  );
}