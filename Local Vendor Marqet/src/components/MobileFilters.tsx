import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Filter, MapPin, Tag, X } from 'lucide-react';

interface MobileFiltersProps {
  categories: string[];
  locations: string[];
  selectedCategory: string;
  selectedLocation: string;
  onCategoryChange: (category: string) => void;
  onLocationChange: (location: string) => void;
  isServices?: boolean;
}

export function MobileFilters({
  categories,
  locations,
  selectedCategory,
  selectedLocation,
  onCategoryChange,
  onLocationChange,
  isServices = false
}: MobileFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const clearFilters = () => {
    onCategoryChange('all');
    onLocationChange('all');
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedLocation !== 'all';

  const handleApplyFilter = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <div className="md:hidden fixed bottom-20 right-4 z-40">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow bg-blue-600 hover:bg-blue-700 flex items-center justify-center border-0 text-white font-medium relative">
          <Filter className="h-6 w-6" />
          {hasActiveFilters && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {(selectedCategory !== 'all' ? 1 : 0) + (selectedLocation !== 'all' ? 1 : 0)}
            </span>
          )}
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[80vh] rounded-t-3xl">
          <SheetHeader className="pb-4">
            <div className="flex items-center justify-between">
              <SheetTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </SheetTitle>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear All
                </Button>
              )}
            </div>
          </SheetHeader>

          <div className="space-y-6 overflow-y-auto">
            {/* Location Filter */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                Location
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={selectedLocation === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleApplyFilter(() => onLocationChange('all'))}
                  className="rounded-2xl"
                >
                  All Locations
                </Button>
                {locations.map((location) => (
                  <Button
                    key={location}
                    variant={selectedLocation === location ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleApplyFilter(() => onLocationChange(location))}
                    className="rounded-2xl"
                  >
                    {location}
                  </Button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <Tag className="h-4 w-4 mr-2 text-green-600" />
                Category
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={selectedCategory === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleApplyFilter(() => onCategoryChange('all'))}
                  className="rounded-2xl"
                >
                  All Categories
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleApplyFilter(() => onCategoryChange(category))}
                    className="rounded-2xl"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="border-t pt-6">
              <h4 className="font-medium text-gray-900 mb-3">Quick Actions</h4>
              <div className="grid grid-cols-1 gap-2">
                {isServices ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Plumbing');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      🔧 Plumbing Services
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Electrical');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      ⚡ Electrical Work
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Cleaning');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      🧹 Cleaning Services
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Beauty');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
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
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      🍲 Local Foods
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Fashion');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      👘 Traditional Fashion
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Tech');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      📱 Tech Services
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onCategoryChange('Beauty');
                        onLocationChange('all');
                        setIsOpen(false);
                      }}
                      className="justify-start rounded-2xl"
                    >
                      🧴 Natural Beauty
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}