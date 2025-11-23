import React from 'react';
import { Button } from './ui/button';
import { Package, Wrench } from 'lucide-react';

export function ContentToggle({ activeTab, onTabChange }) {
  return (
    <div className="bg-white border-b sticky top-14 md:top-16 z-30">
      <div className="max-w-7xl mx-auto px-2 md:px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center py-3 md:py-4">
          <div className="flex bg-gray-100 rounded-2xl md:rounded-lg p-1 w-full max-w-sm md:max-w-none md:w-auto">
            <Button
              variant={activeTab === 'products' ? 'default' : 'ghost'}
              onClick={() => onTabChange('products')}
              className="flex items-center justify-center space-x-2 px-4 md:px-6 py-2 md:py-2 rounded-xl md:rounded-md transition-all flex-1 md:flex-none"
            >
              <Package className="h-4 w-4" />
              <span>Products</span>
            </Button>
            <Button
              variant={activeTab === 'services' ? 'default' : 'ghost'}
              onClick={() => onTabChange('services')}
              className="flex items-center justify-center space-x-2 px-4 md:px-6 py-2 md:py-2 rounded-xl md:rounded-md transition-all flex-1 md:flex-none"
            >
              <Wrench className="h-4 w-4" />
              <span>Services</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}