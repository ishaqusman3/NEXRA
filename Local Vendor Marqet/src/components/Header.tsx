import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, ShoppingCart, User, Menu, X, Store, UserPlus, Package, LayoutDashboard, MessageCircle, Settings, Home, Grid3x3, Bookmark, Heart } from 'lucide-react';
import { ProfileOnboarding } from './ProfileOnboarding';

export function Header({ 
  cartItems, 
  isAuthenticated, 
  currentUser, 
  userType,
  currentPage,
  onAuthChange, 
  onUserChange, 
  onCartClick, 
  onProfileClick, 
  onHomeClick,
  onVendorRegistrationClick,
  onVendorDashboardClick,
  onOrderTrackingClick,
  onBookingTrackingClick,
  onPackageTrackingClick,
  onAdminDashboardClick,
  // onSponsoredListingsClick removed
  searchQuery,
  onSearchChange
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [authForm, setAuthForm] = useState({ email: '', password: '', confirmPassword: '', name: '' });
  const [showProfileOnboarding, setShowProfileOnboarding] = useState(false);
  const [tempUser, setTempUser] = useState(null);
  
  // Mock user database for demonstration
  const mockUsers = [
    { email: 'buyer@test.com', password: 'password', name: 'Ahmad Ibrahim', type: 'buyer', permissions: ['buy'], verified: true },
    { email: 'vendor@test.com', password: 'password', name: 'Kano Traditional Crafts', type: 'vendor', permissions: ['buy', 'sell'], verified: true },
    { email: 'both@test.com', password: 'password', name: 'Fatima Merchant', type: 'vendor', permissions: ['buy', 'sell'], verified: true },
    { email: 'admin@test.com', password: 'password', name: 'Admin User', type: 'buyer', permissions: ['buy'], verified: true }
  ];

  const handleInputChange = (field, value) => {
    setAuthForm(prev => ({ ...prev, [field]: value }));
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAuth = (e) => {
    e.preventDefault();
    
    if (authMode === 'login') {
      // For login, find existing user and use their stored role
      const existingUser = mockUsers.find(user => 
        user.email === authForm.email && user.password === authForm.password
      );
      
      if (existingUser) {
        const mockUser = {
          id: 1,
          name: existingUser.name,
          email: existingUser.email,
          type: existingUser.type, // Current active role
          permissions: existingUser.permissions || ['buy'], // Available permissions
          verified: existingUser.verified || false
        };
        
        onUserChange(mockUser);
        onAuthChange(true);
        setShowAuthModal(false);
        setAuthForm({ email: '', password: '', confirmPassword: '', name: '' });
      } else {
        alert('Invalid email or password');
        return;
      }
    } else {
      // For signup, validate passwords match
      if (authForm.password !== authForm.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      
      // For signup, create temporary user and show profile onboarding
      const newUser = {
        id: Date.now(), // Simple ID generation
        name: authForm.name,
        email: authForm.email,
        password: authForm.password, // Store password temporarily for saving later
        type: 'buyer', // Default, will be set in onboarding
        permissions: [], // Will be set in onboarding
        verified: false // New users need verification for selling
      };
      
      // Store temp user and show profile onboarding
      setTempUser(newUser);
      setShowAuthModal(false);
      setShowProfileOnboarding(true);
      setAuthForm({ email: '', password: '', confirmPassword: '', name: '' });
    }
  };

  const handleLogout = () => {
    onAuthChange(false);
    onUserChange(null);
    setIsMenuOpen(false);
  };

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-lg max-w-md w-full p-6 shadow-2xl border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {authMode === 'login' ? 'Login' : 'Sign Up'}
          </h2>
          <button
            onClick={() => setShowAuthModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {authMode === 'login' && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Demo Accounts:</strong><br />
                Buyer: buyer@test.com / password<br />
                Vendor: vendor@test.com / password<br />
                Both: both@test.com / password
              </p>
            </div>
          )}
          
          {authMode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input
                type="text"
                value={authForm.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your full name"
                required
                autoComplete="name"
                key="name-input"
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <Input
              type="email"
              value={authForm.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter your email"
              required
              autoComplete="email"
              key="email-input"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <Input
              type="password"
              value={authForm.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete={authMode === 'login' ? "current-password" : "new-password"}
              key="password-input"
            />
          </div>
          
          {authMode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <Input
                type="password"
                value={authForm.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                placeholder="Confirm your password"
                required
                autoComplete="new-password"
                key="confirm-password-input"
              />
            </div>
          )}
          


          <Button type="submit" className="w-full">
            {authMode === 'login' ? 'Login' : 'Create Account'}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            {authMode === 'login' 
              ? "Don't have an account? Sign up" 
              : "Already have an account? Login"
            }
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40 md:block hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <button 
                onClick={onHomeClick}
                className="flex items-center space-x-2"
              >
                <Store className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Marqet</span>
              </button>
            </div>

            {/* Search Bar - Desktop */}
            <div className="flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  type="text"
                  placeholder="Search products, services, or vendors..."
                  className="pl-10 pr-4 py-2 w-full"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="flex items-center space-x-2">
              {/* Role Switching - For authenticated users with multiple permissions */}
              {isAuthenticated && currentUser?.permissions?.length > 1 && (
                <button
                  onClick={() => {
                    const newType = userType === 'buyer' ? 'vendor' : 'buyer';
                    onUserChange({ ...currentUser, type: newType });
                    // Navigate based on the new role
                    if (newType === 'buyer') {
                      onHomeClick(); // Take them to Marqet to browse and buy
                    } else {
                      onVendorDashboardClick(); // Take them to dashboard to manage business
                    }
                  }}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    userType === 'vendor' 
                      ? 'text-green-600 bg-green-50 hover:bg-green-100 border border-green-200'
                      : 'text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200'
                  }`}
                  title={`Switch to ${userType === 'buyer' ? 'Vendor' : 'Buyer'} mode`}
                >
                  {userType === 'buyer' ? (
                    <>
                      <Store className="h-4 w-4" />
                      <span className="text-sm font-medium">Switch to Selling</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" />
                      <span className="text-sm font-medium">Switch to Buying</span>
                    </>
                  )}
                </button>
              )}

              {/* Order Tracking - For authenticated buyers only */}
              {isAuthenticated && userType === 'buyer' && (
                <button
                  onClick={onOrderTrackingClick}
                  className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="View your order history and tracking"
                >
                  <Package className="h-5 w-5" />
                  <span className="text-sm font-medium">Orders</span>
                </button>
              )}

              {/* Vendor Dashboard - For vendors only, hide when already on dashboard */}
              {isAuthenticated && userType === 'vendor' && currentPage !== 'vendor-dashboard' && (
                <button
                  onClick={() => {
                    if (!currentUser?.verified) {
                      // Redirect to verification instead
                      onVendorRegistrationClick();
                    } else {
                      onVendorDashboardClick();
                    }
                  }}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    currentUser?.verified 
                      ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      : 'text-amber-600 bg-amber-50 hover:bg-amber-100 border border-amber-200'
                  }`}
                  title={currentUser?.verified ? "Manage your products and business" : "Verify account to start selling"}
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span className="text-sm font-medium">
                    {currentUser?.verified ? 'Dashboard' : 'Verify Account'}
                  </span>
                  {!currentUser?.verified && (
                    <span className="ml-1 w-2 h-2 bg-amber-400 rounded-full"></span>
                  )}
                </button>
              )}

              {/* Admin Dashboard - Admin access */}
              {isAuthenticated && currentUser?.email === 'admin@test.com' && (
                <button
                  onClick={onAdminDashboardClick}
                  className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Admin dashboard and controls"
                >
                  <Settings className="h-5 w-5" />
                  <span className="text-sm font-medium">Admin</span>
                </button>
              )}

              {/* Cart - Only show for buyers */}
              {userType === 'buyer' && (
                <button
                  onClick={onCartClick}
                  className="relative flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="View your shopping cart"
                >
                  <div className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-medium">Cart</span>
                </button>
              )}

              {/* Authentication */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Account menu"
                    aria-label="User account menu"
                  >
                    <User className="h-5 w-5" />
                    <span className="text-sm font-medium">{currentUser?.name}</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border z-50">
                      <div className="py-1">
                        <button
                          onClick={() => {
                            onProfileClick();
                            setIsMenuOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Profile
                        </button>
                        {userType === 'buyer' && (
                          <button
                            onClick={() => {
                              onOrderTrackingClick();
                              setIsMenuOpen(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            My Orders
                          </button>
                        )}
                        <button
                          onClick={() => {
                            onBookingTrackingClick();
                            setIsMenuOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          My Bookings
                        </button>
                        {userType === 'buyer' && (
                          <button
                            onClick={() => {
                              onPackageTrackingClick();
                              setIsMenuOpen(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Track Package
                          </button>
                        )}
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setAuthMode('login');
                      setShowAuthModal(true);
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      setAuthMode('signup');
                      setShowAuthModal(true);
                    }}
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header - Android Style */}
      <header className="md:hidden bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="px-4">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <button 
              onClick={onHomeClick}
              className="flex items-center space-x-2"
            >
              <Store className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-gray-900 text-lg">Marqet</span>
            </button>

            {/* Mobile Actions */}
            <div className="flex items-center space-x-2">
              {/* Search Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                title="Search"
              >
                <Search className="h-5 w-5" />
              </button>
              
              {/* Cart - Only show for buyers */}
              {userType === 'buyer' && (
                <button
                  onClick={onCartClick}
                  className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                  title="Shopping cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              )}

              {/* Profile */}
              <button
                onClick={isAuthenticated ? onProfileClick : () => setShowAuthModal(true)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                title={isAuthenticated ? "Profile" : "Login"}
              >
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile Search Expandable */}
          {isMenuOpen && (
            <div className="pb-4 pt-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  type="text"
                  placeholder="Search products, services, or vendors..."
                  className="pl-10 pr-4 py-3 w-full rounded-full bg-gray-50 border-gray-200"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Android-Style Bottom Navigation - Mobile Only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className={`grid h-16 ${
          userType === 'buyer' 
            ? 'grid-cols-4' 
            : currentPage === 'vendor-dashboard' 
              ? 'grid-cols-2' // Only Home and More when on vendor dashboard
              : 'grid-cols-3' // Home, Dashboard/Sell, More when not on dashboard
        }`}>
          {/* Home */}
          <button
            onClick={() => {
              onHomeClick();
              setIsMenuOpen(false);
            }}
            className="flex flex-col items-center justify-center space-y-1 p-2 text-gray-600 hover:text-blue-600 transition-colors active:bg-gray-100"
          >
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </button>

          {/* Orders/Bookings - Only show for buyers */}
          {userType === 'buyer' && (
            <button
              onClick={() => {
                if (isAuthenticated) {
                  onOrderTrackingClick();
                } else {
                  setShowAuthModal(true);
                  setAuthMode('login');
                }
                setIsMenuOpen(false);
              }}
              className="flex flex-col items-center justify-center space-y-1 p-2 text-gray-600 hover:text-blue-600 transition-colors active:bg-gray-100"
            >
              <Package className="h-5 w-5" />
              <span className="text-xs">Orders</span>
            </button>
          )}

          {/* Dashboard/Become Vendor - Hide when already on dashboard */}
          {currentPage !== 'vendor-dashboard' && (
            <button
              onClick={() => {
                if (isAuthenticated) {
                  if (userType === 'vendor') {
                    if (!currentUser?.verified) {
                      onVendorRegistrationClick();
                    } else {
                      onVendorDashboardClick();
                    }
                  } else if (currentUser?.permissions?.includes('sell')) {
                    // User can switch to vendor mode
                    onUserChange({ ...currentUser, type: 'vendor' });
                    onVendorDashboardClick(); // Navigate to dashboard
                  } else {
                    // User needs to become a vendor
                    onVendorRegistrationClick();
                  }
                } else {
                  setShowAuthModal(true);
                  setAuthMode('signup');
                }
                setIsMenuOpen(false);
              }}
              className="flex flex-col items-center justify-center space-y-1 p-2 text-gray-600 hover:text-green-600 transition-colors active:bg-gray-100"
            >
              <Store className="h-5 w-5" />
              <span className="text-xs">
                {isAuthenticated && userType === 'vendor' ? 'Dashboard' : 'Sell'}
              </span>
            </button>
          )}

          {/* More Menu */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col items-center justify-center space-y-1 p-2 text-gray-600 hover:text-blue-600 transition-colors active:bg-gray-100"
          >
            <Menu className="h-5 w-5" />
            <span className="text-xs">More</span>
          </button>
        </div>
      </div>

      {/* Android-Style Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setIsMenuOpen(false)}>
          <div className="fixed bottom-16 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[70vh] overflow-y-auto">
            <div className="p-4">
              {/* Handle bar */}
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>
              
              <div className="space-y-1">
                {/* Role Switching - For authenticated users with multiple permissions */}
                {isAuthenticated && currentUser?.permissions?.length > 1 && (
                  <div className="mb-4">
                    <button
                      onClick={() => {
                        const newType = userType === 'buyer' ? 'vendor' : 'buyer';
                        onUserChange({ ...currentUser, type: newType });
                        setIsMenuOpen(false);
                      }}
                      className={`flex items-center space-x-3 w-full text-left p-4 rounded-2xl transition-colors ${
                        userType === 'vendor' 
                          ? 'text-green-600 bg-green-50 hover:bg-green-100'
                          : 'text-blue-600 bg-blue-50 hover:bg-blue-100'
                      }`}
                    >
                      {userType === 'buyer' ? (
                        <>
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Store className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <div className="font-medium">Switch to Selling</div>
                            <div className="text-sm opacity-70">Manage your store</div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <ShoppingCart className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium">Switch to Buying</div>
                            <div className="text-sm opacity-70">Shop products & services</div>
                          </div>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Shopping & Orders Section */}
                <div className="space-y-1">
                  {/* Bookings - For authenticated users */}
                  {isAuthenticated && (
                    <button
                      onClick={() => {
                        onBookingTrackingClick();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 w-full text-left p-4 text-gray-700 hover:bg-gray-50 rounded-2xl transition-colors"
                    >
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <MessageCircle className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-medium">My Bookings</div>
                        <div className="text-sm text-gray-500">Service appointments</div>
                      </div>
                    </button>
                  )}

                  {/* Package Tracking */}
                  {isAuthenticated && (
                    <button
                      onClick={() => {
                        onPackageTrackingClick();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 w-full text-left p-4 text-gray-700 hover:bg-gray-50 rounded-2xl transition-colors"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Package className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">Track Packages</div>
                        <div className="text-sm text-gray-500">Follow your deliveries</div>
                      </div>
                    </button>
                  )}
                </div>

                {/* Admin Section */}
                {isAuthenticated && currentUser?.email === 'admin@test.com' && (
                  <div className="border-t pt-4 mt-4">
                    <button
                      onClick={() => {
                        onAdminDashboardClick();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 w-full text-left p-4 text-gray-700 hover:bg-gray-50 rounded-2xl transition-colors"
                    >
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Settings className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-medium">Admin Dashboard</div>
                        <div className="text-sm text-gray-500">Platform management</div>
                      </div>
                    </button>
                  </div>
                )}

                {/* Account Section */}
                {isAuthenticated ? (
                  <div className="border-t pt-4 mt-4 space-y-1">
                    <div className="px-4 py-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          <User className="h-6 w-6 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{currentUser?.name}</div>
                          <div className="text-sm text-gray-500">{currentUser?.email}</div>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 w-full text-left p-4 text-red-600 hover:bg-red-50 rounded-2xl transition-colors"
                    >
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <X className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <div className="font-medium">Sign Out</div>
                        <div className="text-sm opacity-70">Leave your account</div>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="border-t pt-4 mt-4 space-y-3">
                    <div className="space-y-2">
                      <Button
                        onClick={() => {
                          setAuthMode('login');
                          setShowAuthModal(true);
                          setIsMenuOpen(false);
                        }}
                        className="w-full justify-start h-12 rounded-2xl"
                      >
                        <User className="h-5 w-5 mr-3" />
                        Login to Your Account
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setAuthMode('signup');
                          setShowAuthModal(true);
                          setIsMenuOpen(false);
                        }}
                        className="w-full justify-start h-12 rounded-2xl"
                      >
                        <UserPlus className="h-5 w-5 mr-3" />
                        Create New Account
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {showAuthModal && <AuthModal />}

      {/* Profile Onboarding - After Signup */}
      {showProfileOnboarding && tempUser && (
        <ProfileOnboarding
          user={tempUser}
          onComplete={(completedUser) => {
            // Save user with complete profile data
            mockUsers.push({
              email: completedUser.email,
              password: completedUser.password, // Use password from tempUser
              name: completedUser.name,
              type: completedUser.type,
              permissions: completedUser.permissions,
              verified: false
            });
            
            // Remove password before setting in state (security)
            const { password, ...userWithoutPassword } = completedUser;
            onUserChange(userWithoutPassword);
            onAuthChange(true);
            setShowProfileOnboarding(false);
            setTempUser(null);
          }}
          onSkip={(skippedUser) => {
            // Handle skip - same as complete but with minimal data
            const { password, ...userWithoutPassword } = skippedUser;
            onUserChange(userWithoutPassword);
            onAuthChange(true);
            setShowProfileOnboarding(false);
            setTempUser(null);
          }}
        />
      )}
    </>
  );
}