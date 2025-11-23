import React from 'react';
import { Store, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Store className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Marqet</span>
            </div>
            <p className="text-gray-300">
              Connecting buyers with authentic local vendors across Northern Nigeria. 
              Supporting local businesses and promoting regional commerce.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">Vendor Registration</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">Contact Support</a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">🍲 Local Foods</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">👘 Traditional Fashion</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">📱 Tech Services</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">🧴 Beauty Products</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">🏠 Home & Garden</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">Kano</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">+234 800 MARKET</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">support@marqet.ng</span>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-medium mb-2">Stay Updated</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h3 className="text-lg font-semibold mb-4 text-center">We Serve These Locations</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-gray-800 rounded-lg border-2 border-blue-500">
              <h4 className="font-semibold text-blue-400">Kano</h4>
              <p className="text-sm text-gray-300">Traditional crafts, local foods</p>
              <span className="inline-block mt-2 px-2 py-1 bg-green-500 text-white text-xs rounded">Active</span>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg opacity-60">
              <h4 className="font-semibold text-gray-400">Katsina</h4>
              <p className="text-sm text-gray-500">Tech services, repairs</p>
              <span className="inline-block mt-2 px-2 py-1 bg-amber-500 text-white text-xs rounded">Coming Soon</span>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg opacity-60">
              <h4 className="font-semibold text-gray-400">Kaduna</h4>
              <p className="text-sm text-gray-500">Fresh produce, spices</p>
              <span className="inline-block mt-2 px-2 py-1 bg-amber-500 text-white text-xs rounded">Coming Soon</span>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg opacity-60">
              <h4 className="font-semibold text-gray-400">Abuja</h4>
              <p className="text-sm text-gray-500">Fashion, modern goods</p>
              <span className="inline-block mt-2 px-2 py-1 bg-amber-500 text-white text-xs rounded">Coming Soon</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2024 Marqet. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}