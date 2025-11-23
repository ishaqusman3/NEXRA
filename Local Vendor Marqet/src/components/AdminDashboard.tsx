import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Calendar, 
  Clock, 
  Star, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Image as ImageIcon,
  BarChart3,
  Users,
  ShoppingBag,
  DollarSign,
  Activity,
  ArrowLeft,
  User,
  Shield
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AdminDashboard({ onBackClick, ads, setAds, sponsoredPosts, setSponsoredPosts, sponsorshipRequests, setSponsorshipRequests, profileUpdateRequests, setProfileUpdateRequests }) {
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Mock data for products/services that can be sponsored
  const [availablePosts] = useState([
    {
      id: '1',
      title: 'Traditional Kano Cap',
      type: 'product',
      vendor: 'Kano Traditional Crafts',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300',
      isSponsored: false,
      views: 1250,
      clicks: 89
    },
    {
      id: '2',
      title: 'Professional Plumbing Service',
      type: 'service',
      vendor: 'Ahmad Plumbing Services',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      isSponsored: true,
      views: 2340,
      clicks: 156
    },
    {
      id: '3',
      title: 'Fresh Suya Spice',
      type: 'product',
      vendor: 'Kaduna Food Hub',
      price: 800,
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
      isSponsored: false,
      views: 890,
      clicks: 67
    },
    {
      id: '4',
      title: 'Home Deep Cleaning Service',
      type: 'service',
      vendor: 'Clean & Fresh Services',
      price: 15000,
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300',
      isSponsored: true,
      views: 3120,
      clicks: 234
    }
  ]);

  // Direct calculation for stats to avoid complex effects
  const currentStats = {
    totalAds: ads?.length || 0,
    activeAds: ads?.filter(ad => ad.status === 'active').length || 0,
    expiredAds: ads?.filter(ad => new Date(ad.expiresAt) <= new Date()).length || 0,
    sponsoredPosts: sponsoredPosts?.length || 0,
    pendingRequests: sponsorshipRequests?.filter(req => req.status === 'pending').length || 0,
    pendingProfileRequests: profileUpdateRequests?.filter(req => req.status === 'pending').length || 0,
    impressions: 15420,
    clicks: 1240,
    revenue: 89500
  };

  const AdManagement = () => {
    const [showCreateAd, setShowCreateAd] = useState(false);
    const [editingAd, setEditingAd] = useState(null);
    const [newAd, setNewAd] = useState({
      title: '',
      description: '',
      image: '',
      link: '',
      category: 'general',
      priority: 'normal'
    });

    const createAd = async () => {
      if (!newAd.title || !newAd.description) {
        alert('Please fill in all required fields');
        return;
      }

      // Get image if not provided
      let imageUrl = newAd.image;
      if (!imageUrl) {
        const categoryImages = {
          fashion: 'https://images.unsplash.com/photo-1594736797933-d0b22d3b7974?w=400&h=300&fit=crop',
          food: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
          tech: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
          beauty: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop',
          services: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
          general: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'
        };
        imageUrl = categoryImages[newAd.category] || categoryImages.general;
      }

      const ad = {
        id: Date.now().toString(),
        ...newAd,
        image: imageUrl,
        status: 'active',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
        impressions: 0,
        clicks: 0
      };

      setAds && setAds(prev => [ad, ...prev]);
      setNewAd({
        title: '',
        description: '',
        image: '',
        link: '',
        category: 'general',
        priority: 'normal'
      });
      setShowCreateAd(false);
    };

    const deleteAd = (adId) => {
      if (confirm('Are you sure you want to delete this ad?')) {
        setAds && setAds(prev => prev.filter(ad => ad.id !== adId));
      }
    };

    const toggleAdStatus = (adId) => {
      setAds && setAds(prev => prev.map(ad => 
        ad.id === adId 
          ? { ...ad, status: ad.status === 'active' ? 'paused' : 'active' }
          : ad
      ));
    };

    const getTimeRemaining = (expiresAt) => {
      const now = new Date();
      const expires = new Date(expiresAt);
      const diff = expires - now;
      
      if (diff <= 0) return 'Expired';
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      return `${hours}h ${minutes}m remaining`;
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ad Management</h2>
            <p className="text-gray-600">Create and manage promotional ads for the homepage carousel</p>
          </div>
          <Button onClick={() => setShowCreateAd(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Ad
          </Button>
        </div>

        {/* Create/Edit Ad Form */}
        {(showCreateAd || editingAd) && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingAd ? 'Edit Ad' : 'Create New Ad'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <Input
                  value={newAd.title}
                  onChange={(e) => setNewAd(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter ad title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={newAd.category}
                  onChange={(e) => setNewAd(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="general">General</option>
                  <option value="fashion">Fashion</option>
                  <option value="food">Food</option>
                  <option value="tech">Technology</option>
                  <option value="beauty">Beauty</option>
                  <option value="services">Services</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Description *</label>
                <Textarea
                  value={newAd.description}
                  onChange={(e) => setNewAd(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter ad description"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
                <Input
                  value={newAd.image}
                  onChange={(e) => setNewAd(prev => ({ ...prev, image: e.target.value }))}
                  placeholder="Leave blank to auto-generate"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Link (optional)</label>
                <Input
                  value={newAd.link}
                  onChange={(e) => setNewAd(prev => ({ ...prev, link: e.target.value }))}
                  placeholder="Enter destination link"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <select
                  value={newAd.priority}
                  onChange={(e) => setNewAd(prev => ({ ...prev, priority: e.target.value }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <Button onClick={createAd}>
                {editingAd ? 'Update Ad' : 'Create Ad'}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowCreateAd(false);
                  setEditingAd(null);
                  setNewAd({
                    title: '',
                    description: '',
                    image: '',
                    link: '',
                    category: 'general',
                    priority: 'normal'
                  });
                }}
              >
                Cancel
              </Button>
            </div>
          </Card>
        )}

        {/* Ads List */}
        <div className="grid grid-cols-1 gap-4">
          {!ads || ads.length === 0 ? (
            <Card className="p-8 text-center">
              <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No ads created yet</h3>
              <p className="text-gray-600 mb-4">Create your first ad to start promoting content</p>
              <Button onClick={() => setShowCreateAd(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create First Ad
              </Button>
            </Card>
          ) : (
            ads && ads.map((ad) => (
              <Card key={ad.id} className="p-4">
                <div className="flex items-start space-x-4">
                  <ImageWithFallback
                    src={ad.image}
                    alt={ad.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{ad.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{ad.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            Created {new Date(ad.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {getTimeRemaining(ad.expiresAt)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          className={
                            ad.status === 'active' ? 'bg-green-100 text-green-800' :
                            ad.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }
                        >
                          {ad.status}
                        </Badge>
                        <Badge variant="outline">
                          {ad.priority}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{ad.impressions} impressions</span>
                        <span>{ad.clicks} clicks</span>
                        {ad.clicks > 0 && (
                          <span>{((ad.clicks / ad.impressions) * 100).toFixed(1)}% CTR</span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => toggleAdStatus(ad.id)}
                        >
                          {ad.status === 'active' ? (
                            <>
                              <EyeOff className="h-4 w-4 mr-1" />
                              Pause
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4 mr-1" />
                              Activate
                            </>
                          )}
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            setEditingAd(ad);
                            setNewAd(ad);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => deleteAd(ad.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    );
  };

  const ProfileUpdateRequests = () => {
    const approveProfileUpdate = (requestId) => {
      const request = profileUpdateRequests?.find(r => r.id === requestId);
      if (!request) return;

      if (confirm(`Are you sure you want to approve profile changes for ${request.userName}?`)) {
        // Update request status to approved
        setProfileUpdateRequests && setProfileUpdateRequests(prev => 
          prev.map(req => req.id === requestId ? { ...req, status: 'approved', approvedAt: new Date().toISOString() } : req)
        );
        
        alert(`Profile update for ${request.userName} has been approved. Changes will be applied to their account.`);
      }
    };

    const rejectProfileUpdate = (requestId) => {
      const request = profileUpdateRequests?.find(r => r.id === requestId);
      if (!request) return;

      if (confirm(`Are you sure you want to reject profile changes for ${request.userName}?`)) {
        setProfileUpdateRequests && setProfileUpdateRequests(prev => 
          prev.map(req => req.id === requestId ? { ...req, status: 'rejected', rejectedAt: new Date().toISOString() } : req)
        );
        
        alert(`Profile update request from ${request.userName} has been rejected.`);
      }
    };

    const pendingRequests = profileUpdateRequests?.filter(req => req.status === 'pending') || [];
    const approvedRequests = profileUpdateRequests?.filter(req => req.status === 'approved') || [];
    const rejectedRequests = profileUpdateRequests?.filter(req => req.status === 'rejected') || [];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Profile Update Requests</h2>
          <p className="text-gray-600">Review and approve vendor profile update requests</p>
        </div>

        {/* Pending Requests Alert */}
        {pendingRequests.length > 0 && (
          <Alert className="bg-yellow-50 border-yellow-200">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              You have {pendingRequests.length} pending profile update request{pendingRequests.length !== 1 ? 's' : ''} awaiting review.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="pending">
          <TabsList>
            <TabsTrigger value="pending">
              Pending
              {pendingRequests.length > 0 && (
                <Badge className="ml-2 bg-yellow-500 text-white">{pendingRequests.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="approved">Approved ({approvedRequests.length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({rejectedRequests.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            {pendingRequests.length === 0 ? (
              <Card className="p-8 text-center">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
                <p className="text-gray-600">All profile update requests have been reviewed</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {pendingRequests.map((request, index) => (
                  <Card key={request.id} className="p-6 border-yellow-300 bg-yellow-50">
                    <div className="flex items-start space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-500 text-white">
                        <span className="font-semibold">#{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <Shield className="h-5 w-5 text-gray-600" />
                              <h3 className="font-semibold text-gray-900">{request.userName}</h3>
                              <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>
                            </div>
                            <p className="text-sm text-gray-600">{request.userEmail}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Submitted {new Date(request.requestedAt).toLocaleDateString()} at {new Date(request.requestedAt).toLocaleTimeString()}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              onClick={() => approveProfileUpdate(request.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => rejectProfileUpdate(request.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>

                        {/* Changes Comparison */}
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <h4 className="font-medium text-gray-900 mb-3">Requested Changes</h4>
                          <div className="space-y-3">
                            {Object.keys(request.requestedChanges).map((field) => {
                              const currentValue = request.currentData?.[field] || 'Not set';
                              const newValue = request.requestedChanges[field] || 'Not set';
                              const hasChanged = currentValue !== newValue;

                              if (!hasChanged && !newValue) return null;

                              return (
                                <div key={field} className={`p-3 rounded-lg ${hasChanged ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'}`}>
                                  <p className="text-xs font-medium text-gray-500 uppercase mb-1">{field}</p>
                                  <div className="grid grid-cols-2 gap-3">
                                    <div>
                                      <p className="text-xs text-gray-500 mb-1">Current:</p>
                                      <p className="text-sm text-gray-700">{currentValue || 'Not set'}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-gray-500 mb-1">Requested:</p>
                                      <p className={`text-sm ${hasChanged ? 'text-yellow-900 font-medium' : 'text-gray-700'}`}>
                                        {newValue || 'Not set'}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="approved" className="space-y-4">
            {approvedRequests.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No approved requests</h3>
                <p className="text-gray-600">Approved profile updates will appear here</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {approvedRequests.map((request, index) => (
                  <Card key={request.id} className="p-6 border-green-300 bg-green-50">
                    <div className="flex items-start space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{request.userName}</h3>
                          <Badge className="bg-green-100 text-green-800">Approved</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{request.userEmail}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Approved {new Date(request.approvedAt).toLocaleDateString()} at {new Date(request.approvedAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="rejected" className="space-y-4">
            {rejectedRequests.length === 0 ? (
              <Card className="p-8 text-center">
                <XCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No rejected requests</h3>
                <p className="text-gray-600">Rejected profile updates will appear here</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {rejectedRequests.map((request, index) => (
                  <Card key={request.id} className="p-6 border-red-300 bg-red-50">
                    <div className="flex items-start space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-500 text-white">
                        <XCircle className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{request.userName}</h3>
                          <Badge className="bg-red-100 text-red-800">Rejected</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{request.userEmail}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Rejected {new Date(request.rejectedAt).toLocaleDateString()} at {new Date(request.rejectedAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  const SponsoredContent = () => {
    const approveRequest = (requestId) => {
      const request = sponsorshipRequests?.find(r => r.id === requestId);
      if (!request) return;

      // Update request status to approved
      setSponsorshipRequests && setSponsorshipRequests(prev => 
        prev.map(req => req.id === requestId ? { ...req, status: 'approved', approvedAt: new Date().toISOString() } : req)
      );

      // Add to sponsored posts
      const sponsoredPost = {
        id: Date.now().toString(),
        postId: request.postId,
        title: request.title,
        vendor: request.vendor,
        sponsoredAt: new Date().toISOString(),
        priority: request.priority || 'normal',
        budget: request.budget || 10000,
        impressions: 0,
        clicks: 0
      };
      setSponsoredPosts && setSponsoredPosts(prev => [sponsoredPost, ...prev]);
    };

    const rejectRequest = (requestId) => {
      if (confirm('Are you sure you want to reject this sponsorship request?')) {
        setSponsorshipRequests && setSponsorshipRequests(prev => 
          prev.map(req => req.id === requestId ? { ...req, status: 'rejected', rejectedAt: new Date().toISOString() } : req)
        );
      }
    };

    const toggleSponsored = (postId) => {
      const post = availablePosts.find(p => p.id === postId);
      if (!post) return;
      
      if (sponsoredPosts && sponsoredPosts.some(sp => sp.postId === postId)) {
        setSponsoredPosts && setSponsoredPosts(prev => prev.filter(sp => sp.postId !== postId));
      } else {
        const sponsoredPost = {
          id: Date.now().toString(),
          postId: postId,
          title: post.title,
          vendor: post.vendor,
          sponsoredAt: new Date().toISOString(),
          priority: 'normal',
          budget: 10000,
          impressions: Math.floor(Math.random() * 5000),
          clicks: Math.floor(Math.random() * 500)
        };
        setSponsoredPosts && setSponsoredPosts(prev => [sponsoredPost, ...prev]);
      }
    };

    const removeSponsoredPost = (sponsoredId) => {
      if (confirm('Remove sponsored status from this post?')) {
        setSponsoredPosts && setSponsoredPosts(prev => prev.filter(sp => sp.id !== sponsoredId));
      }
    };

    const pendingRequests = sponsorshipRequests?.filter(req => req.status === 'pending') || [];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Sponsored Content Management</h2>
          <p className="text-gray-600">Review sponsorship requests and manage sponsored products and services</p>
        </div>

        {/* Pending Requests Alert */}
        {pendingRequests.length > 0 && (
          <Alert className="bg-yellow-50 border-yellow-200">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              You have {pendingRequests.length} pending sponsorship request{pendingRequests.length !== 1 ? 's' : ''} awaiting review.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="requests">
          <TabsList>
            <TabsTrigger value="requests">
              Sponsorship Requests
              {pendingRequests.length > 0 && (
                <Badge className="ml-2 bg-yellow-500 text-white">{pendingRequests.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="sponsored">Active Sponsored ({sponsoredPosts?.length || 0})</TabsTrigger>
            <TabsTrigger value="available">Available Posts</TabsTrigger>
          </TabsList>

          <TabsContent value="requests" className="space-y-4">
            {!sponsorshipRequests || sponsorshipRequests.length === 0 ? (
              <Card className="p-8 text-center">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No sponsorship requests yet</h3>
                <p className="text-gray-600">Vendors can request sponsorship for their products and services</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {sponsorshipRequests.map((request, index) => {
                  const originalPost = availablePosts.find(p => p.id === request.postId);
                  return (
                    <Card key={request.id} className={`p-4 ${
                      request.status === 'pending' ? 'border-yellow-300 bg-yellow-50' :
                      request.status === 'approved' ? 'border-green-300 bg-green-50' :
                      'border-red-300 bg-red-50'
                    }`}>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-gray-300">
                          <span className="font-semibold text-gray-700">#{index + 1}</span>
                        </div>
                        <ImageWithFallback
                          src={originalPost?.image || request.image}
                          alt={request.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="font-semibold text-gray-900">{request.title}</h3>
                                <Badge className={
                                  request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                  request.status === 'approved' ? 'bg-green-100 text-green-800' :
                                  'bg-red-100 text-red-800'
                                }>
                                  {request.status === 'pending' ? 'Pending Review' :
                                   request.status === 'approved' ? 'Approved' : 'Rejected'}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{request.vendor}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500 mt-2">
                                <span>Budget: ₦{request.budget.toLocaleString()}</span>
                                <span>Priority: {request.priority}</span>
                                <span>Requested {new Date(request.requestedAt).toLocaleDateString()}</span>
                                <Badge variant="outline">{request.type}</Badge>
                              </div>
                              {request.message && (
                                <p className="text-sm text-gray-700 mt-2 italic">"{request.message}"</p>
                              )}
                            </div>
                            {request.status === 'pending' && (
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  onClick={() => approveRequest(request.id)}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => rejectRequest(request.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <XCircle className="h-4 w-4 mr-1" />
                                  Reject
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="sponsored" className="space-y-4">
            {!sponsoredPosts || sponsoredPosts.length === 0 ? (
              <Card className="p-8 text-center">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No active sponsored posts</h3>
                <p className="text-gray-600">Approve sponsorship requests or manually sponsor items</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {sponsoredPosts && sponsoredPosts.map((sponsored, index) => {
                  const originalPost = availablePosts.find(p => p.id === sponsored.postId);
                  return (
                    <Card key={sponsored.id} className="p-4 border-yellow-200 bg-yellow-50">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-500 text-white">
                          <span className="font-semibold">#{index + 1}</span>
                        </div>
                        <ImageWithFallback
                          src={originalPost?.image}
                          alt={sponsored.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="font-semibold text-gray-900">{sponsored.title}</h3>
                                <Badge className="bg-yellow-100 text-yellow-800">
                                  <Star className="h-3 w-3 mr-1 fill-current" />
                                  Active
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{sponsored.vendor}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500 mt-2">
                                <span>Budget: ₦{sponsored.budget.toLocaleString()}</span>
                                <span>{sponsored.impressions} impressions</span>
                                <span>{sponsored.clicks} clicks</span>
                                <span>Since {new Date(sponsored.sponsoredAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeSponsoredPost(sponsored.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="available" className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {availablePosts.map((post, index) => {
                const isSponsored = sponsoredPosts && sponsoredPosts.some(sp => sp.postId === post.id);
                return (
                  <Card key={post.id} className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 border-2 border-gray-300">
                        <span className="font-semibold text-gray-700">#{index + 1}</span>
                      </div>
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{post.title}</h3>
                            <p className="text-sm text-gray-600">{post.vendor}</p>
                            <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                              <span>₦{post.price.toLocaleString()}</span>
                              <span>{post.views} views</span>
                              <span>{post.clicks} clicks</span>
                              <Badge variant="outline">{post.type}</Badge>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant={isSponsored ? "default" : "outline"}
                            onClick={() => toggleSponsored(post.id)}
                          >
                            <Star className={`h-4 w-4 mr-1 ${isSponsored ? 'fill-current' : ''}`} />
                            {isSponsored ? 'Sponsored' : 'Sponsor'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  const Dashboard = () => {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Admin Dashboard</h2>
          <p className="text-gray-600">Overview of your Marqet advertising and promotions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Ads</p>
                <p className="text-2xl font-bold text-gray-900">{currentStats.totalAds}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Ads</p>
                <p className="text-2xl font-bold text-gray-900">{currentStats.activeAds}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Sponsored Posts</p>
                <p className="text-2xl font-bold text-gray-900">{currentStats.sponsoredPosts}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertCircle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Sponsorship Requests</p>
                <p className="text-2xl font-bold text-gray-900">{currentStats.pendingRequests}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <User className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Profile Requests</p>
                <p className="text-2xl font-bold text-gray-900">{currentStats.pendingProfileRequests}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ad Performance</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Impressions</span>
                <span className="font-semibold">{currentStats.impressions.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Clicks</span>
                <span className="font-semibold">{currentStats.clicks.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Average CTR</span>
                <span className="font-semibold">{((currentStats.clicks / currentStats.impressions) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium">New ad created</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium">Post sponsored</p>
                  <p className="text-xs text-gray-500">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <div>
                  <p className="text-sm font-medium">Ad expired</p>
                  <p className="text-xs text-gray-500">6 hours ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Alerts */}
        <div className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              You have {ads?.filter(ad => new Date(ad.expiresAt) - new Date() < 2 * 60 * 60 * 1000).length || 0} ads expiring within 2 hours.
            </AlertDescription>
          </Alert>

          {currentStats.activeAds === 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                No active ads running. Create new ads to promote content on the homepage.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBackClick}
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Marqet
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentPage === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('ads')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentPage === 'ads'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Ad Management
            </button>
            <button
              onClick={() => setCurrentPage('sponsored')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentPage === 'sponsored'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Sponsored Content
            </button>
            <button
              onClick={() => setCurrentPage('profileRequests')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentPage === 'profileRequests'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span>Profile Requests</span>
                {profileUpdateRequests?.filter(r => r.status === 'pending').length > 0 && (
                  <Badge className="bg-yellow-500 text-white text-xs">
                    {profileUpdateRequests.filter(r => r.status === 'pending').length}
                  </Badge>
                )}
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'ads' && <AdManagement />}
        {currentPage === 'sponsored' && <SponsoredContent />}
        {currentPage === 'profileRequests' && <ProfileUpdateRequests />}
      </main>
    </div>
  );
}