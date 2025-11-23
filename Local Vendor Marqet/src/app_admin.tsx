import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Alert, AlertDescription } from './components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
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
  Image as ImageIcon,
  BarChart3,
  Users,
  ShoppingBag,
  DollarSign,
  Activity
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
// Note: unsplash_tool would be available in the actual environment

export default function AdminApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [ads, setAds] = useState([]);
  const [sponsoredPosts, setSponsoredPosts] = useState([]);
  const [stats, setStats] = useState({
    totalAds: 0,
    activeAds: 0,
    expiredAds: 0,
    sponsoredPosts: 0,
    impressions: 15420,
    clicks: 1240,
    revenue: 89500
  });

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

  // Auto-delete expired ads every minute
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setAds(prev => prev.filter(ad => new Date(ad.expiresAt) > now));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Update stats when ads change
  useEffect(() => {
    setStats(prev => ({
      ...prev,
      totalAds: ads.length,
      activeAds: ads.filter(ad => ad.status === 'active').length,
      expiredAds: ads.filter(ad => new Date(ad.expiresAt) <= new Date()).length,
      sponsoredPosts: sponsoredPosts.length
    }));
  }, [ads, sponsoredPosts]);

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
        // In a real environment, this would use the unsplash_tool
        // For now, use a default image based on category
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

      setAds(prev => [ad, ...prev]);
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
        setAds(prev => prev.filter(ad => ad.id !== adId));
      }
    };

    const toggleAdStatus = (adId) => {
      setAds(prev => prev.map(ad => 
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
          {ads.length === 0 ? (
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
            ads.map((ad) => (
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

  const SponsoredContent = () => {
    const toggleSponsored = (postId) => {
      const post = availablePosts.find(p => p.id === postId);
      if (post.isSponsored) {
        setSponsoredPosts(prev => prev.filter(sp => sp.postId !== postId));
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
        setSponsoredPosts(prev => [sponsoredPost, ...prev]);
      }
    };

    const removeSponsoredPost = (sponsoredId) => {
      if (confirm('Remove sponsored status from this post?')) {
        setSponsoredPosts(prev => prev.filter(sp => sp.id !== sponsoredId));
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Sponsored Content</h2>
          <p className="text-gray-600">Manage sponsored products and services for priority placement</p>
        </div>

        <Tabs defaultValue="available">
          <TabsList>
            <TabsTrigger value="available">Available Posts</TabsTrigger>
            <TabsTrigger value="sponsored">Sponsored Posts ({sponsoredPosts.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {availablePosts.map((post) => {
                const isSponsored = sponsoredPosts.some(sp => sp.postId === post.id);
                return (
                  <Card key={post.id} className="p-4">
                    <div className="flex items-center space-x-4">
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

          <TabsContent value="sponsored" className="space-y-4">
            {sponsoredPosts.length === 0 ? (
              <Card className="p-8 text-center">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No sponsored posts yet</h3>
                <p className="text-gray-600">Select posts from the Available Posts tab to sponsor them</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {sponsoredPosts.map((sponsored) => {
                  const originalPost = availablePosts.find(p => p.id === sponsored.postId);
                  return (
                    <Card key={sponsored.id} className="p-4 border-yellow-200 bg-yellow-50">
                      <div className="flex items-center space-x-4">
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
                                  Sponsored
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{sponsored.vendor}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500 mt-2">
                                <span>Budget: ₦{sponsored.budget.toLocaleString()}</span>
                                <span>{sponsored.impressions} impressions</span>
                                <span>{sponsored.clicks} clicks</span>
                                <span>Sponsored {new Date(sponsored.sponsoredAt).toLocaleDateString()}</span>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Ads</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAds}</p>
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
                <p className="text-2xl font-bold text-gray-900">{stats.activeAds}</p>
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
                <p className="text-2xl font-bold text-gray-900">{stats.sponsoredPosts}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Revenue</p>
                <p className="text-2xl font-bold text-gray-900">₦{stats.revenue.toLocaleString()}</p>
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
                <span className="font-semibold">{stats.impressions.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Clicks</span>
                <span className="font-semibold">{stats.clicks.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Average CTR</span>
                <span className="font-semibold">{((stats.clicks / stats.impressions) * 100).toFixed(1)}%</span>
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
              You have {ads.filter(ad => new Date(ad.expiresAt) - new Date() < 2 * 60 * 60 * 1000).length} ads expiring within 2 hours.
            </AlertDescription>
          </Alert>

          {stats.activeAds === 0 && (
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
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-800">Admin</Badge>
              <Button variant="outline" onClick={() => window.location.href = '/'}>
                View Site
              </Button>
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
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentPage === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('ads')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentPage === 'ads'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Ad Management
            </button>
            <button
              onClick={() => setCurrentPage('sponsored')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentPage === 'sponsored'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Sponsored Content
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'ads' && <AdManagement />}
        {currentPage === 'sponsored' && <SponsoredContent />}
      </main>
    </div>
  );
}