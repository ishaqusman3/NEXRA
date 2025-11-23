import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageUpload } from './ImageUpload';
import { Plus, Edit2, Trash2, Star, MessageCircle, Package, TrendingUp, Eye, DollarSign, Truck, Box, Wrench, Clock, MapPin, Calendar, CheckCircle, XCircle, ClipboardList } from 'lucide-react';

export function VendorDashboard({ vendor, products, onStockToggle, bookings, onUpdateBookingStatus, onRequestSponsorship }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddService, setShowAddService] = useState(false);
  const [showRequestSponsorship, setShowRequestSponsorship] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // Track product being edited
  const [editingService, setEditingService] = useState(null); // Track service being edited
  const [sponsorshipRequest, setSponsorshipRequest] = useState({
    itemId: '',
    priority: 'normal',
    budget: '',
    message: ''
  });
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    priceUnit: 'fixed',
    category: '',
    images: [],
    weight: '',
    dimensions: '',
    tags: '',
    brand: ''
  });
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: '',
    priceUnit: 'service',
    category: '',
    images: [],
    duration: '',
    location: '',
    experience: '',
    availability: true,
    workingHours: '',
    serviceAreas: '',
    requirements: '',
    tools: ''
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'orderTracking', label: 'Order Tracking', icon: ClipboardList },
    { id: 'sponsorship', label: 'Sponsorship', icon: Star },
    { id: 'reviews', label: 'Reviews', icon: MessageCircle },
    { id: 'profile', label: 'Profile', icon: Edit2 }
  ];

  // Mock services data for the vendor
  const vendorServices = [
    {
      id: 'VS1',
      name: 'Professional Plumbing Repair',
      price: 8000,
      priceUnit: 'visit',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      category: 'Plumbing',
      description: 'Complete plumbing services including pipe repairs, installation, and maintenance.',
      rating: 4.7,
      reviews: 89,
      duration: '2-4 hours',
      experience: '8+ years'
    },
    {
      id: 'VS2',
      name: 'Electrical Installation',
      price: 12000,
      priceUnit: 'job',
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300',
      category: 'Electrical',
      description: 'Licensed electrician providing wiring, lighting installation, and electrical repairs.',
      rating: 4.9,
      reviews: 156,
      duration: '3-6 hours',
      experience: '10+ years'
    }
  ];

  const stats = [
    { label: 'Total Products', value: products.length, change: '+12%' },
    { label: 'Total Services', value: vendorServices.length, change: '+5%' },
    { label: 'Total Reviews', value: vendor?.reviews || 0, change: '+8%' },
    { label: 'Average Rating', value: vendor?.rating || 0, change: '+0.2' }
  ];

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      priceUnit: product.priceUnit || 'fixed',
      category: product.category || '',
      images: product.image ? [product.image] : [],
      weight: product.weight || '',
      dimensions: product.dimensions || '',
      tags: product.tags || '',
      brand: product.brand || ''
    });
    setShowAddProduct(true);
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setNewService({
      name: service.name || '',
      description: service.description || '',
      price: service.price?.toString() || '',
      priceUnit: service.priceUnit || 'service',
      category: service.category || '',
      images: service.image ? [service.image] : [],
      duration: service.duration || '',
      location: service.location || '',
      experience: service.experience || '',
      availability: service.available !== false,
      workingHours: service.workingHours || '',
      serviceAreas: service.serviceAreas || '',
      requirements: service.requirements || '',
      tools: service.tools || ''
    });
    setShowAddService(true);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    
    // Validate that at least one image is uploaded
    if (!newProduct.images || newProduct.images.length === 0) {
      alert('Please upload at least one product image');
      return;
    }
    
    // Here you would typically send the product data to your backend
    if (editingProduct) {
      console.log('Updating product:', newProduct);
    } else {
      console.log('Adding product:', newProduct);
    }
    
    setShowAddProduct(false);
    setEditingProduct(null);
    setNewProduct({ 
      name: '', 
      description: '', 
      price: '', 
      priceUnit: 'fixed',
      category: '', 
      images: [],
      weight: '',
      dimensions: '',
      tags: '',
      brand: ''
    });
  };

  const handleAddService = (e) => {
    e.preventDefault();
    
    // Validate that at least one image is uploaded
    if (!newService.images || newService.images.length === 0) {
      alert('Please upload at least one service image');
      return;
    }
    
    // Here you would typically send the service data to your backend
    if (editingService) {
      console.log('Updating service:', newService);
    } else {
      console.log('Adding service:', newService);
    }
    
    setShowAddService(false);
    setEditingService(null);
    setNewService({
      name: '',
      description: '',
      price: '',
      priceUnit: 'service',
      category: '',
      images: [],
      duration: '',
      location: '',
      experience: '',
      availability: true,
      workingHours: '',
      serviceAreas: '',
      requirements: '',
      tools: ''
    });
  };

  const handleCancelProduct = () => {
    setShowAddProduct(false);
    setEditingProduct(null);
    setNewProduct({ 
      name: '', 
      description: '', 
      price: '', 
      priceUnit: 'fixed',
      category: '', 
      images: [],
      weight: '',
      dimensions: '',
      tags: '',
      brand: ''
    });
  };

  const handleCancelService = () => {
    setShowAddService(false);
    setEditingService(null);
    setNewService({
      name: '',
      description: '',
      price: '',
      priceUnit: 'service',
      category: '',
      images: [],
      duration: '',
      location: '',
      experience: '',
      availability: true,
      workingHours: '',
      serviceAreas: '',
      requirements: '',
      tools: ''
    });
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="text-green-600">
                <span className="text-sm font-medium">{stat.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Products</h2>
        <Button onClick={() => setShowAddProduct(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {showAddProduct && (
        <Card className="p-6">
          <h3 className="mb-6 flex items-center">
            <Package className="h-5 w-5 mr-2" />
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h3>
          <form onSubmit={handleAddProduct} className="space-y-6">
            {/* Basic Information */}
            <div className="border-b pb-6">
              <h4 className="mb-4">Basic Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                  <Input
                    placeholder="Enter product name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Tech">Tech</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Home">Home</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <Textarea
                  placeholder="Provide a detailed description of your product"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  required
                />
              </div>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Brand (Optional)</label>
                  <Input
                    placeholder="Product brand"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, brand: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
                  <Input
                    placeholder="e.g., traditional, handmade, premium"
                    value={newProduct.tags}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, tags: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="border-b pb-6">
              <h4 className="mb-4 flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                Pricing
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pricing Unit *</label>
                  <select
                    value={newProduct.priceUnit}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, priceUnit: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="fixed">Fixed Price</option>
                    <option value="per-unit">Per Unit</option>
                    <option value="per-kg">Per Kilogram</option>
                    <option value="per-meter">Per Meter</option>
                    <option value="per-piece">Per Piece</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₦) *</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="border-b pb-6">
              <h4 className="mb-4 flex items-center">
                <Box className="h-4 w-4 mr-2" />
                Product Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    value={newProduct.weight}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, weight: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dimensions (L x W x H cm)</label>
                  <Input
                    placeholder="e.g., 20 x 15 x 10"
                    value={newProduct.dimensions}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, dimensions: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Media */}
            <div className="pb-6">
              <h4 className="mb-4">Product Images</h4>
              <ImageUpload
                label="Upload Product Images"
                required={true}
                maxFiles={5}
                value={newProduct.images}
                onChange={(files) => setNewProduct(prev => ({ ...prev, images: files }))}
                helpText="Upload up to 5 product images. First image will be the primary image."
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button type="submit" className="flex items-center">
                {editingProduct ? (
                  <>
                    <Edit2 className="h-4 w-4 mr-2" />
                    Update Product
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={handleCancelProduct}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2">
                <Badge 
                  variant={product.inStock ? "default" : "secondary"}
                  className={product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </Badge>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{product.description}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-green-600">₦{product.price.toLocaleString()}</span>
                <div className="flex items-center text-sm text-gray-500">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  {product.rating} ({product.reviews})
                </div>
              </div>
              
              {/* Stock Toggle Button */}
              <div className="mb-3">
                <Button
                  size="sm"
                  variant={product.inStock ? "outline" : "default"}
                  onClick={() => onStockToggle && onStockToggle(product.id, !product.inStock)}
                  className={`w-full ${
                    product.inStock 
                      ? "text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200" 
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  {product.inStock ? (
                    <>
                      <XCircle className="h-4 w-4 mr-1" />
                      Mark Out of Stock
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Mark In Stock
                    </>
                  )}
                </Button>
              </div>

              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleEditProduct(product)}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Services</h2>
        <Button onClick={() => setShowAddService(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Service
        </Button>
      </div>

      {showAddService && (
        <Card className="p-6">
          <h3 className="mb-6 flex items-center">
            <Wrench className="h-5 w-5 mr-2" />
            {editingService ? 'Edit Service' : 'Add New Service'}
          </h3>
          <form onSubmit={handleAddService} className="space-y-6">
            {/* Basic Information */}
            <div className="border-b pb-6">
              <h4 className="mb-4">Service Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Name *</label>
                  <Input
                    placeholder="Enter service name"
                    value={newService.name}
                    onChange={(e) => setNewService(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={newService.category}
                    onChange={(e) => setNewService(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Repair">Repair</option>
                    <option value="Construction">Construction</option>
                    <option value="Beauty">Beauty & Wellness</option>
                    <option value="Automotive">Automotive</option>
                    <option value="Tech">Tech Support</option>
                    <option value="Garden">Gardening</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Description *</label>
                <Textarea
                  placeholder="Provide a detailed description of your service"
                  value={newService.description}
                  onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  required
                />
              </div>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level *</label>
                  <Input
                    placeholder="e.g., 5+ years"
                    value={newService.experience}
                    onChange={(e) => setNewService(prev => ({ ...prev, experience: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Duration</label>
                  <Input
                    placeholder="e.g., 2-4 hours"
                    value={newService.duration}
                    onChange={(e) => setNewService(prev => ({ ...prev, duration: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Pricing & Availability */}
            <div className="border-b pb-6">
              <h4 className="mb-4 flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                Pricing & Availability
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pricing Unit *</label>
                  <select
                    value={newService.priceUnit}
                    onChange={(e) => setNewService(prev => ({ ...prev, priceUnit: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="service">Per Service</option>
                    <option value="hour">Per Hour</option>
                    <option value="day">Per Day</option>
                    <option value="visit">Per Visit</option>
                    <option value="job">Per Job</option>
                    <option value="project">Per Project</option>
                    <option value="sqm">Per Square Meter</option>
                    <option value="room">Per Room</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Fee (₦) *</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={newService.price}
                    onChange={(e) => setNewService(prev => ({ ...prev, price: e.target.value }))}
                    required
                  />
                </div>
              </div>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Working Hours</label>
                  <Input
                    placeholder="e.g., Mon-Fri: 9AM-6PM"
                    value={newService.workingHours}
                    onChange={(e) => setNewService(prev => ({ ...prev, workingHours: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Areas</label>
                  <Input
                    placeholder="e.g., Kano, Kaduna, Abuja"
                    value={newService.serviceAreas}
                    onChange={(e) => setNewService(prev => ({ ...prev, serviceAreas: e.target.value }))}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="availability"
                  checked={newService.availability}
                  onChange={(e) => setNewService(prev => ({ ...prev, availability: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label htmlFor="availability" className="text-sm font-medium text-gray-700">
                  Currently Available
                </label>
              </div>
            </div>

            {/* Service Details */}
            <div className="border-b pb-6">
              <h4 className="mb-4 flex items-center">
                <Wrench className="h-4 w-4 mr-2" />
                Service Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Required Tools/Equipment</label>
                  <Input
                    placeholder="e.g., Professional tools provided"
                    value={newService.tools}
                    onChange={(e) => setNewService(prev => ({ ...prev, tools: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <Input
                    placeholder="Service location"
                    value={newService.location}
                    onChange={(e) => setNewService(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Customer Requirements</label>
                <Textarea
                  placeholder="What customers need to prepare or provide"
                  value={newService.requirements}
                  onChange={(e) => setNewService(prev => ({ ...prev, requirements: e.target.value }))}
                  rows={3}
                />
              </div>
            </div>

            {/* Media */}
            <div className="pb-6">
              <h4 className="mb-4">Service Images</h4>
              <ImageUpload
                label="Upload Service Images"
                required={true}
                maxFiles={5}
                value={newService.images}
                onChange={(files) => setNewService(prev => ({ ...prev, images: files }))}
                helpText="Upload images showing your work or service in action (up to 5 images)"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button type="submit" className="flex items-center">
                {editingService ? (
                  <>
                    <Edit2 className="h-4 w-4 mr-2" />
                    Update Service
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Service
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={handleCancelService}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendorServices.map((service) => (
          <div key={service.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <img 
              src={service.image} 
              alt={service.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{service.description}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-green-600">₦{service.price.toLocaleString()}</span>
                <div className="flex items-center text-sm text-gray-500">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  {service.rating} ({service.reviews})
                </div>
              </div>
              <div className="space-y-2 mb-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{service.experience}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleEditService(service)}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
      
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Overall Rating</h3>
              <div className="flex items-center mt-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-xl font-bold text-gray-900">{vendor?.rating || 0}</span>
                <span className="ml-1 text-gray-600">({vendor?.reviews || 0} reviews)</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          {/* Mock reviews */}
          <div className="border-b pb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">A</span>
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">Ahmad Ibrahim</p>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <span className="text-sm text-gray-500">2 days ago</span>
            </div>
            <p className="text-gray-700">Excellent quality traditional cap! Fast delivery and great customer service.</p>
          </div>
          
          <div className="border-b pb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">F</span>
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">Fatima Usman</p>
                  <div className="flex items-center">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                    <Star className="h-4 w-4 text-gray-300" />
                  </div>
                </div>
              </div>
              <span className="text-sm text-gray-500">1 week ago</span>
            </div>
            <p className="text-gray-700">Good product, but delivery took longer than expected. Overall satisfied.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOrderTracking = () => {
    const getStatusColor = (status) => {
      switch (status) {
        case 'Pending':
          return 'bg-yellow-100 text-yellow-800';
        case 'Confirmed':
          return 'bg-blue-100 text-blue-800';
        case 'In Progress':
          return 'bg-purple-100 text-purple-800';
        case 'Completed':
          return 'bg-green-100 text-green-800';
        case 'Cancelled':
          return 'bg-red-100 text-red-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    };

    const vendorBookings = bookings || [];

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Order Tracking</h2>
          <Badge className="bg-blue-100 text-blue-800">
            {vendorBookings.length} Total Orders
          </Badge>
        </div>

        {vendorBookings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
            <ClipboardList className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-600">Service orders will appear here when customers book your services.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {vendorBookings.map((booking) => (
              <Card key={booking.id} className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{booking.serviceName}</h3>
                        <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Date</p>
                          <p className="text-sm text-gray-600">{new Date(booking.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Time</p>
                          <p className="text-sm text-gray-600">{booking.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Location</p>
                          <p className="text-sm text-gray-600">{booking.customerInfo?.address?.substring(0, 30)}...</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Customer Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-600">Name: </span>
                          <span className="font-medium">{booking.customerInfo?.name}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Phone: </span>
                          <span className="font-medium">{booking.customerInfo?.phone}</span>
                        </div>
                      </div>
                      {booking.notes && (
                        <div className="mt-3">
                          <span className="text-gray-600">Notes: </span>
                          <span className="text-gray-900">{booking.notes}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-blue-600">₦{booking.price.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 lg:ml-6 lg:min-w-[200px]">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Update Status</label>
                      <select
                        value={booking.status}
                        onChange={(e) => onUpdateBookingStatus && onUpdateBookingStatus(booking.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`tel:${booking.customerInfo?.phone}`, '_self')}
                      className="w-full"
                    >
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Contact Customer
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderSponsorship = () => {
    const handleSubmitSponsorshipRequest = (e) => {
      e.preventDefault();
      
      if (!sponsorshipRequest.itemId || !sponsorshipRequest.budget) {
        alert('Please select an item and enter a budget');
        return;
      }

      // Find the selected item
      const item = [...products, ...vendorServices].find(i => i.id === sponsorshipRequest.itemId);
      if (!item) return;

      const request = {
        id: `REQ${Date.now()}`,
        postId: sponsorshipRequest.itemId,
        title: item.name,
        vendor: vendor?.name || 'Your Business',
        type: products.find(p => p.id === sponsorshipRequest.itemId) ? 'product' : 'service',
        priority: sponsorshipRequest.priority,
        budget: parseInt(sponsorshipRequest.budget),
        message: sponsorshipRequest.message,
        requestedAt: new Date().toISOString(),
        status: 'pending',
        image: item.image
      };

      // Call the callback to add the request
      onRequestSponsorship && onRequestSponsorship(request);

      // Reset form and close
      setSponsorshipRequest({
        itemId: '',
        priority: 'normal',
        budget: '',
        message: ''
      });
      setShowRequestSponsorship(false);
      alert('Sponsorship request submitted successfully! Admin will review your request.');
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Sponsorship Requests</h2>
            <p className="text-gray-600">Promote your products and services with sponsored listings</p>
          </div>
          <Button onClick={() => setShowRequestSponsorship(true)}>
            <Star className="h-4 w-4 mr-2" />
            Request Sponsorship
          </Button>
        </div>

        {/* Request Sponsorship Form */}
        {showRequestSponsorship && (
          <Card className="p-6 border-yellow-200 bg-yellow-50">
            <h3 className="mb-6 flex items-center">
              <Star className="h-5 w-5 mr-2 text-yellow-600" />
              Request Sponsorship for Your Item
            </h3>
            <form onSubmit={handleSubmitSponsorshipRequest} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Item to Sponsor *</label>
                <select
                  value={sponsorshipRequest.itemId}
                  onChange={(e) => setSponsorshipRequest(prev => ({ ...prev, itemId: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Choose a product or service...</option>
                  <optgroup label="Products">
                    {products.map(product => (
                      <option key={product.id} value={product.id}>{product.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Services">
                    {vendorServices.map(service => (
                      <option key={service.id} value={service.id}>{service.name}</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level *</label>
                  <select
                    value={sponsorshipRequest.priority}
                    onChange={(e) => setSponsorshipRequest(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="low">Low (₦5,000 - ₦10,000)</option>
                    <option value="normal">Normal (₦10,000 - ₦20,000)</option>
                    <option value="high">High (₦20,000 - ₦35,000)</option>
                    <option value="urgent">Urgent (₦35,000+)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget (₦) *</label>
                  <Input
                    type="number"
                    placeholder="Enter your budget"
                    value={sponsorshipRequest.budget}
                    onChange={(e) => setSponsorshipRequest(prev => ({ ...prev, budget: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message to Admin (Optional)</label>
                <Textarea
                  placeholder="Tell us why you want to sponsor this item..."
                  value={sponsorshipRequest.message}
                  onChange={(e) => setSponsorshipRequest(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">How Sponsorship Works:</h4>
                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                  <li>Your item will be displayed prominently in search results</li>
                  <li>Sponsored items appear at the top of the marketplace</li>
                  <li>Requests are reviewed by admin within 24-48 hours</li>
                  <li>Payment is only required after admin approval</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button type="submit">
                  <Star className="h-4 w-4 mr-2" />
                  Submit Request
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowRequestSponsorship(false);
                    setSponsorshipRequest({
                      itemId: '',
                      priority: 'normal',
                      budget: '',
                      message: ''
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Information about sponsorship */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Boost Your Visibility</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="h-6 w-6 text-yellow-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Increased Visibility</h4>
              <p className="text-sm text-gray-600">Your items appear at the top of search results</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">More Sales</h4>
              <p className="text-sm text-gray-600">Reach more customers and increase revenue</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Premium Placement</h4>
              <p className="text-sm text-gray-600">Stand out with special badges and positioning</p>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  const renderProfile = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Profile Settings</h2>
      
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <img 
              src={vendor?.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop'}
              alt="Vendor Logo"
              className="w-20 h-20 object-cover rounded-full"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{vendor?.name}</h3>
              <p className="text-gray-600">{vendor?.category} • {vendor?.location}</p>
              <Button size="sm" variant="outline" className="mt-2">
                Change Logo
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
              <Input defaultValue={vendor?.name || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone</label>
              <Input defaultValue={vendor?.phone || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <Input defaultValue={vendor?.email || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
              <Input defaultValue={vendor?.whatsapp || ''} />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Business Description</label>
            <Textarea defaultValue={vendor?.description || ''} rows={4} />
          </div>
          
          <div className="flex gap-4">
            <Button>Save Changes</Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Dashboard</h1>
          <p className="text-gray-600">Manage your products, reviews, and business profile</p>
        </div>
        
        <div className="border-b">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="mb-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'services' && renderServices()}
        {activeTab === 'orderTracking' && renderOrderTracking()}
        {activeTab === 'sponsorship' && renderSponsorship()}
        {activeTab === 'reviews' && renderReviews()}
        {activeTab === 'profile' && renderProfile()}
      </div>
    </div>
  );
}