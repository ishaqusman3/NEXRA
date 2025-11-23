import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { User, Settings, ShoppingBag, Store, LogOut, Shield, Package, Heart, Clock, CheckCircle, Instagram, AlertCircle } from 'lucide-react';

export function Profile({ user, userType, onSwitchToDashboard, onLogout, profileUpdateRequests, onSubmitProfileUpdate, onUpdateUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    socialMedia: '',
    address: '',
    bio: ''
  });

  // Mock data for buyer history and seller performance
  const buyerStats = {
    totalOrders: 12,
    totalSpent: 85400,
    favoriteVendors: 5,
    recentActivity: [
      { id: 1, action: 'Purchased Traditional Kano Cap', date: '2 days ago', amount: 2500 },
      { id: 2, action: 'Booked Plumbing Service', date: '1 week ago', amount: 8000 },
      { id: 3, action: 'Ordered Shea Butter Products', date: '2 weeks ago', amount: 1500 }
    ]
  };

  const sellerStats = {
    totalSales: 45600,
    totalOrders: 28,
    averageRating: 4.8,
    verificationStatus: user?.verified ? 'verified' : 'pending',
    recentSales: [
      { id: 1, product: 'Traditional Craft Item', date: '1 day ago', amount: 3200 },
      { id: 2, product: 'Beauty Product', date: '3 days ago', amount: 1500 },
      { id: 3, product: 'Food Item', date: '5 days ago', amount: 800 }
    ]
  };

  const handleSave = () => {
    const canSell = user?.permissions?.includes('sell');
    
    // If user is a vendor (has sell permission), create a profile update request
    if (canSell) {
      const updateRequest = {
        id: `PROFILE-${Date.now()}`,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        requestedChanges: profileData,
        currentData: {
          name: user.name,
          email: user.email,
          phone: '',
          socialMedia: '',
          address: '',
          bio: ''
        },
        requestedAt: new Date().toISOString(),
        status: 'pending'
      };
      
      onSubmitProfileUpdate && onSubmitProfileUpdate(updateRequest);
      alert('Profile update request submitted! Changes will be applied after admin approval.');
      setIsEditing(false);
    } else {
      // For non-vendors (buyers only), apply changes directly
      onUpdateUser && onUpdateUser(profileData);
      console.log('Saving profile:', profileData);
      alert('Profile updated successfully!');
      setIsEditing(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const canSell = user?.permissions?.includes('sell');
  const canBuy = user?.permissions?.includes('buy');

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{user?.name || 'User Profile'}</h1>
                <p className="text-gray-600">{user?.email}</p>
                <div className="flex items-center mt-2 space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    userType === 'vendor' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    Current Mode: {userType === 'vendor' ? 'Seller' : 'Buyer'}
                  </span>
                  
                  {canSell && (
                    <div className="flex items-center">
                      <Shield className={`h-4 w-4 mr-1 ${
                        user?.verified ? 'text-green-500' : 'text-amber-500'
                      }`} />
                      <span className={`text-xs font-medium ${
                        user?.verified ? 'text-green-700' : 'text-amber-700'
                      }`}>
                        {user?.verified ? 'Verified Seller' : 'Verification Pending'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button 
                onClick={() => setIsEditing(!isEditing)}
                variant={isEditing ? "outline" : "default"}
              >
                <Settings className="h-4 w-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="p-6">
          <Tabs defaultValue={canSell ? "seller" : "settings"} className="w-full">
            <TabsList className={`grid w-full ${canSell ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {canSell && (
                <TabsTrigger value="seller" className="flex items-center space-x-2">
                  <Store className="h-4 w-4" />
                  <span>Seller Mode</span>
                </TabsTrigger>
              )}
              <TabsTrigger value="settings" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </TabsTrigger>
            </TabsList>

            {/* Buyer Mode Tab - Removed per requirements */}
            {false && canBuy && (
              <TabsContent value="buyer" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Stats Cards */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-800">Total Orders</p>
                        <p className="text-2xl font-bold text-blue-900">{buyerStats.totalOrders}</p>
                      </div>
                      <Package className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-800">Total Spent</p>
                        <p className="text-2xl font-bold text-green-900">₦{buyerStats.totalSpent.toLocaleString()}</p>
                      </div>
                      <ShoppingBag className="h-8 w-8 text-green-600" />
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-purple-800">Favorite Vendors</p>
                        <p className="text-2xl font-bold text-purple-900">{buyerStats.favoriteVendors}</p>
                      </div>
                      <Heart className="h-8 w-8 text-purple-600" />
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {buyerStats.recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                        <div className="flex items-center space-x-3">
                          <Clock className="h-5 w-5 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900">{activity.action}</p>
                            <p className="text-sm text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                        <span className="font-semibold text-green-600">₦{activity.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex space-x-4">
                  <Button variant="outline" className="flex-1">
                    <Heart className="h-4 w-4 mr-2" />
                    Saved Items
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Package className="h-4 w-4 mr-2" />
                    Order History
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Store className="h-4 w-4 mr-2" />
                    Contacted Vendors
                  </Button>
                </div>
              </TabsContent>
            )}

            {/* Seller Mode Tab */}
            {canSell && (
              <TabsContent value="seller" className="space-y-6">
                {/* Verification Status */}
                {!user?.verified && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <Shield className="h-5 w-5 text-amber-600 mt-0.5" />
                      <div className="flex-1">
                        <h3 className="font-medium text-amber-900">Account Verification Required</h3>
                        <p className="text-sm text-amber-800 mt-1">
                          Complete your account verification to start selling on Marqet.
                        </p>
                        <Button 
                          onClick={onSwitchToDashboard} 
                          size="sm" 
                          className="mt-3 bg-amber-600 hover:bg-amber-700"
                        >
                          Complete Verification
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Seller Stats Cards */}
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-800">Total Sales</p>
                        <p className="text-2xl font-bold text-green-900">₦{sellerStats.totalSales.toLocaleString()}</p>
                      </div>
                      <Store className="h-8 w-8 text-green-600" />
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-800">Orders Completed</p>
                        <p className="text-2xl font-bold text-blue-900">{sellerStats.totalOrders}</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-yellow-800">Average Rating</p>
                        <p className="text-2xl font-bold text-yellow-900">{sellerStats.averageRating}★</p>
                      </div>
                      <div className="text-yellow-600">
                        <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Sales */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Sales</h3>
                  <div className="space-y-4">
                    {sellerStats.recentSales.map((sale) => (
                      <div key={sale.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <div>
                            <p className="font-medium text-gray-900">{sale.product}</p>
                            <p className="text-sm text-gray-500">{sale.date}</p>
                          </div>
                        </div>
                        <span className="font-semibold text-green-600">₦{sale.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Seller Actions */}
                <div className="flex space-x-4">
                  <Button 
                    onClick={onSwitchToDashboard} 
                    className="flex-1"
                    disabled={!user?.verified}
                  >
                    <Store className="h-4 w-4 mr-2" />
                    {user?.verified ? 'Vendor Dashboard' : 'Complete Verification'}
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Package className="h-4 w-4 mr-2" />
                    Manage Products
                  </Button>
                </div>
              </TabsContent>
            )}

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              {/* Pending Profile Update Request Alert - For Vendors */}
              {canSell && profileUpdateRequests && profileUpdateRequests.length > 0 && profileUpdateRequests.some(req => req.userId === user?.id && req.status === 'pending') && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-medium text-yellow-900">Profile Update Request Pending</h3>
                      <p className="text-sm text-yellow-800 mt-1">
                        Your profile update request is awaiting admin approval. Changes will be applied once approved.
                      </p>
                      <div className="mt-3 space-y-2">
                        {profileUpdateRequests
                          .filter(req => req.userId === user?.id && req.status === 'pending')
                          .map(req => (
                            <div key={req.id} className="bg-white p-3 rounded border border-yellow-200">
                              <p className="text-sm text-gray-600">Submitted: {new Date(req.requestedAt).toLocaleDateString()}</p>
                            </div>
                          ))
                        }
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Rejected Profile Update Request Alert - For Vendors */}
              {canSell && profileUpdateRequests && profileUpdateRequests.length > 0 && profileUpdateRequests.some(req => req.userId === user?.id && req.status === 'rejected') && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-medium text-red-900">Profile Update Request Rejected</h3>
                      <p className="text-sm text-red-800 mt-1">
                        Your recent profile update request was not approved. You can submit a new request.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Approved Profile Update Request Alert - For Vendors */}
              {canSell && profileUpdateRequests && profileUpdateRequests.length > 0 && profileUpdateRequests.some(req => req.userId === user?.id && req.status === 'approved' && new Date(req.approvedAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)) && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-medium text-green-900">Profile Updated Successfully</h3>
                      <p className="text-sm text-green-800 mt-1">
                        Your profile update request was approved and changes have been applied.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Info Banner for Vendors */}
              {canSell && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-medium text-blue-900">Vendor Profile Updates</h3>
                      <p className="text-sm text-blue-800 mt-1">
                        As a vendor, all profile changes require admin approval to maintain marketplace quality and security.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Profile Form */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    {isEditing ? (
                      <Input
                        name="name"
                        value={profileData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <p className="py-2 text-gray-900">{profileData.name || 'Not provided'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    {isEditing ? (
                      <Input
                        type="email"
                        name="email"
                        value={profileData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="py-2 text-gray-900">{profileData.email || 'Not provided'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    {isEditing ? (
                      <Input
                        type="tel"
                        name="phone"
                        value={profileData.phone}
                        onChange={handleInputChange}
                        placeholder="+234 XXX XXX XXXX"
                      />
                    ) : (
                      <p className="py-2 text-gray-900">{profileData.phone || 'Not provided'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <Instagram className="h-4 w-4 mr-2" />
                      Social Media Handle
                    </label>
                    {isEditing ? (
                      <Input
                        type="text"
                        name="socialMedia"
                        value={profileData.socialMedia}
                        onChange={handleInputChange}
                        placeholder="@username or social media link"
                      />
                    ) : (
                      <p className="py-2 text-gray-900">{profileData.socialMedia || 'Not provided'}</p>
                    )}
                    {isEditing && (
                      <p className="text-xs text-gray-500 mt-1">
                        Enter your Instagram, Twitter, Facebook handle or any social media link
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  {isEditing ? (
                    <Textarea
                      name="address"
                      value={profileData.address}
                      onChange={handleInputChange}
                      placeholder="Enter your address"
                      rows={2}
                    />
                  ) : (
                    <p className="py-2 text-gray-900">{profileData.address || 'Not provided'}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  {isEditing ? (
                    <Textarea
                      name="bio"
                      value={profileData.bio}
                      onChange={handleInputChange}
                      placeholder="Tell us about yourself"
                      rows={3}
                    />
                  ) : (
                    <p className="py-2 text-gray-900">{profileData.bio || 'No bio provided'}</p>
                  )}
                </div>
                
                {isEditing && (
                  <div className="flex space-x-4">
                    <Button onClick={handleSave}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                  </div>
                )}
              </div>

              {/* Account Settings */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Email Notifications</h4>
                      <p className="text-sm text-gray-600">Receive email updates about your orders and account</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">SMS Notifications</h4>
                      <p className="text-sm text-gray-600">Receive SMS updates for important account activity</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  {/* Account Permissions */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Account Permissions</h4>
                    <div className="space-y-2">
                      {user?.permissions?.map(permission => (
                        <div key={permission} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-blue-600" />
                          <span className="text-sm text-blue-800 capitalize">
                            {permission === 'buy' ? 'Can purchase products and services' : 'Can sell products and services'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Logout Section */}
                  <div className="border-t pt-4 mt-6">
                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                      <div>
                        <h4 className="font-medium text-red-900">Sign Out</h4>
                        <p className="text-sm text-red-600">Sign out of your account on this device</p>
                      </div>
                      <Button 
                        onClick={onLogout}
                        variant="destructive"
                        className="flex items-center space-x-2"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}