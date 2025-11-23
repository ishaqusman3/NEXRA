import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ArrowLeft, Star, Phone, MessageCircle, Facebook, Instagram, Twitter, MapPin, Shield, Send, Clock, Globe, Calendar, Truck, Award } from 'lucide-react';

export function VendorProfile({ vendor, products, onBackClick, onProductClick, isAuthenticated }) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const handleContactWhatsApp = () => {
    const message = encodeURIComponent(`Hello! I'm interested in your products on Marqet.`);
    window.open(`https://wa.me/${vendor?.whatsapp?.replace('+', '')}?text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${vendor?.phone}`, '_self');
  };

  const handleSocialLink = (platform, handle) => {
    const urls = {
      facebook: `https://facebook.com/${handle}`,
      instagram: `https://instagram.com/${handle}`,
      twitter: `https://twitter.com/${handle}`
    };
    window.open(urls[platform], '_blank');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please log in to leave a review');
      return;
    }
    // Here you would typically send the review to your backend
    console.log('New review:', newReview);
    setShowReviewForm(false);
    setNewReview({ rating: 5, comment: '' });
  };

  const mockReviews = [
    {
      id: 1,
      userName: 'Ahmad Ibrahim',
      rating: 5,
      comment: 'Excellent quality products and fast delivery. Highly recommended!',
      date: '2 days ago',
      avatar: 'A'
    },
    {
      id: 2,
      userName: 'Fatima Usman',
      rating: 4,
      comment: 'Good products, but delivery took a bit longer than expected. Overall satisfied.',
      date: '1 week ago',
      avatar: 'F'
    },
    {
      id: 3,
      userName: 'Ibrahim Musa',
      rating: 5,
      comment: 'Amazing customer service and authentic products. Will definitely order again!',
      date: '2 weeks ago',
      avatar: 'I'
    }
  ];

  if (!vendor) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Vendor not found</p>
        <Button onClick={onBackClick} className="mt-4">Back to Products</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <button
          onClick={onBackClick}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </button>
      </div>

      {/* Vendor Header */}
      <div className="bg-white rounded-lg shadow-sm border mb-8">
        <div className="p-8">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <img
              src={vendor.image}
              alt={vendor.name}
              className="w-32 h-32 object-cover rounded-lg shadow-md"
            />
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{vendor.name}</h1>
                {vendor.verified && (
                  <div className="flex items-center bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                    <Shield className="h-4 w-4 mr-1" />
                    Verified
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {vendor.category}
                </span>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  {vendor.location}
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 mr-1" />
                  <span className="font-semibold">{vendor.rating}</span>
                  <span className="text-gray-600 ml-1">({vendor.reviews} reviews)</span>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">{vendor.description}</p>
              
              {/* Contact Buttons */}
              <div className="flex flex-wrap gap-3 mb-6">
                <Button 
                  onClick={handleContactWhatsApp}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
                
                <Button 
                  onClick={handleCall}
                  variant="outline"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                
                {vendor.website && (
                  <Button 
                    onClick={() => window.open(`https://${vendor.website}`, '_blank')}
                    variant="outline"
                    className="text-blue-600"
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Website
                  </Button>
                )}
                
                {vendor.socialLinks?.facebook && (
                  <Button 
                    onClick={() => handleSocialLink('facebook', vendor.socialLinks.facebook)}
                    variant="outline"
                    className="text-blue-600"
                  >
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </Button>
                )}
                
                {vendor.socialLinks?.instagram && (
                  <Button 
                    onClick={() => handleSocialLink('instagram', vendor.socialLinks.instagram)}
                    variant="outline"
                    className="text-pink-600"
                  >
                    <Instagram className="h-4 w-4 mr-2" />
                    Instagram
                  </Button>
                )}
                
                {vendor.socialLinks?.twitter && (
                  <Button 
                    onClick={() => handleSocialLink('twitter', vendor.socialLinks.twitter)}
                    variant="outline"
                    className="text-blue-400"
                  >
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                )}
              </div>

              {/* Quick Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {vendor.yearEstablished && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center mb-2">
                      <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="font-medium text-blue-900">Established</span>
                    </div>
                    <p className="text-blue-800">{vendor.yearEstablished}</p>
                  </div>
                )}
                
                {vendor.businessHours && (
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center mb-2">
                      <Clock className="h-5 w-5 text-green-600 mr-2" />
                      <span className="font-medium text-green-900">Hours</span>
                    </div>
                    <p className="text-green-800 text-sm">{vendor.businessHours}</p>
                  </div>
                )}
                
                {vendor.deliveryAreas && (
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center mb-2">
                      <Truck className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="font-medium text-purple-900">Delivery</span>
                    </div>
                    <p className="text-purple-800 text-sm">{vendor.deliveryAreas.length} Areas</p>
                  </div>
                )}
                
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <div className="flex items-center mb-2">
                    <Award className="h-5 w-5 text-yellow-600 mr-2" />
                    <span className="font-medium text-yellow-900">Rating</span>
                  </div>
                  <p className="text-yellow-800">{vendor.rating}/5.0</p>
                </div>
              </div>
              
              {/* Specialties */}
              {vendor.specialties && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {vendor.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-sm">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Products */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Products & Services</h2>
            </div>
            
            <div className="p-6">
              {products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {products.map((product) => (
                    <div 
                      key={product.id} 
                      className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => onProductClick(product)}
                    >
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
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-green-600">₦{product.price.toLocaleString()}</span>
                          <div className="flex items-center text-sm text-gray-500">
                            <Star className="h-4 w-4 text-yellow-500 mr-1" />
                            {product.rating}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No products available yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Reviews</h2>
                {isAuthenticated && (
                  <Button 
                    size="sm" 
                    onClick={() => setShowReviewForm(true)}
                    disabled={showReviewForm}
                  >
                    Leave Review
                  </Button>
                )}
              </div>
            </div>
            
            <div className="p-6">
              {/* Review Form */}
              {showReviewForm && (
                <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                          className={`text-2xl ${star <= newReview.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                    <Textarea
                      value={newReview.comment}
                      onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                      placeholder="Share your experience with this vendor..."
                      rows={3}
                      required
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button type="submit" size="sm">
                      <Send className="h-4 w-4 mr-1" />
                      Submit
                    </Button>
                    <Button 
                      type="button" 
                      size="sm" 
                      variant="outline"
                      onClick={() => setShowReviewForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {mockReviews.map((review) => (
                  <div key={review.id} className="border-b pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-semibold">{review.avatar}</span>
                        </div>
                        <div className="ml-3">
                          <p className="font-medium text-gray-900">{review.userName}</p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Business Info */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Business Information</h2>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <p className="text-gray-900">{vendor.email}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700">Phone</label>
                <p className="text-gray-900">{vendor.phone}</p>
              </div>
              
              {vendor.website && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Website</label>
                  <p className="text-blue-600 hover:text-blue-800 cursor-pointer" 
                     onClick={() => window.open(`https://${vendor.website}`, '_blank')}>
                    {vendor.website}
                  </p>
                </div>
              )}
              
              <div>
                <label className="text-sm font-medium text-gray-700">Location</label>
                <p className="text-gray-900">{vendor.location}</p>
              </div>
              
              {vendor.businessAddress && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Address</label>
                  <p className="text-gray-900">{vendor.businessAddress}</p>
                </div>
              )}
              
              <div>
                <label className="text-sm font-medium text-gray-700">Category</label>
                <p className="text-gray-900">{vendor.category}</p>
              </div>
              
              {vendor.yearEstablished && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Year Established</label>
                  <p className="text-gray-900">{vendor.yearEstablished}</p>
                </div>
              )}
              
              {vendor.businessHours && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Business Hours</label>
                  <p className="text-gray-900">{vendor.businessHours}</p>
                </div>
              )}
              
              {vendor.deliveryAreas && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Delivery Areas</label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {vendor.deliveryAreas.map((area, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Social Media Links */}
              {(vendor.socialLinks?.facebook || vendor.socialLinks?.instagram || vendor.socialLinks?.twitter) && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Social Media</label>
                  <div className="flex gap-2 mt-2">
                    {vendor.socialLinks?.facebook && (
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={() => handleSocialLink('facebook', vendor.socialLinks.facebook)}
                        className="text-blue-600"
                      >
                        <Facebook className="h-4 w-4 mr-1" />
                        Facebook
                      </Button>
                    )}
                    {vendor.socialLinks?.instagram && (
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={() => handleSocialLink('instagram', vendor.socialLinks.instagram)}
                        className="text-pink-600"
                      >
                        <Instagram className="h-4 w-4 mr-1" />
                        Instagram
                      </Button>
                    )}
                    {vendor.socialLinks?.twitter && (
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={() => handleSocialLink('twitter', vendor.socialLinks.twitter)}
                        className="text-blue-400"
                      >
                        <Twitter className="h-4 w-4 mr-1" />
                        Twitter
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}