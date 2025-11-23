import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ArrowRight, Store, ShoppingCart, X } from 'lucide-react';

export function ProfileOnboarding({ user, onComplete, onSkip }) {
  const [step, setStep] = useState(1);
  const [profileData, setProfileData] = useState({
    userType: '',
    permissions: [],
    phone: '',
    address: '',
    bio: ''
  });

  const handleRoleSelection = (role) => {
    if (role === 'buy') {
      setProfileData({
        ...profileData,
        userType: 'buyer',
        permissions: ['buy']
      });
    } else if (role === 'sell') {
      setProfileData({
        ...profileData,
        userType: 'vendor',
        permissions: ['sell']
      });
    }
  };

  const handleNext = () => {
    if (step === 1) {
      // First step must have a role selected
      if (!profileData.userType) {
        alert('Please select whether you want to buy or sell');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      // Complete onboarding with collected data
      onComplete({
        ...user,
        type: profileData.userType,
        permissions: profileData.permissions,
        phone: profileData.phone,
        address: profileData.address,
        bio: profileData.bio
      });
    }
  };

  const handleSkipProfile = () => {
    // Can only skip step 2 (additional details), not step 1 (role selection)
    if (step === 2) {
      onComplete({
        ...user,
        type: profileData.userType,
        permissions: profileData.permissions
      });
    }
  };

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-lg max-w-2xl w-full p-8 shadow-2xl border border-white/20">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Profile</h2>
          <p className="text-gray-600">Step {step} of 2</p>
        </div>

        {/* Step 1: Role Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-900 mb-4">
                What do you want to do on Marqet?
              </label>
              <p className="text-sm text-gray-600 mb-6">
                Choose your primary activity. You can change this later from your profile settings.
              </p>
              
              <div className="space-y-4">
                <div 
                  className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                    profileData.userType === 'buyer'
                      ? 'border-blue-500 bg-blue-50 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300 hover:shadow'
                  }`}
                  onClick={() => handleRoleSelection('buy')}
                >
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                      profileData.userType === 'buyer' ? 'bg-blue-500' : 'bg-gray-200'
                    }`}>
                      <ShoppingCart className={`h-6 w-6 ${
                        profileData.userType === 'buyer' ? 'text-white' : 'text-gray-500'
                      }`} />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-semibold text-gray-900">I want to buy</h3>
                      <p className="text-gray-600 mt-1">
                        Shop for products and services from verified local vendors across Northern Nigeria.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div 
                  className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                    profileData.userType === 'vendor'
                      ? 'border-green-500 bg-green-50 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300 hover:shadow'
                  }`}
                  onClick={() => handleRoleSelection('sell')}
                >
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                      profileData.userType === 'vendor' ? 'bg-green-500' : 'bg-gray-200'
                    }`}>
                      <Store className={`h-6 w-6 ${
                        profileData.userType === 'vendor' ? 'text-white' : 'text-gray-500'
                      }`} />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-semibold text-gray-900">I want to sell</h3>
                      <p className="text-gray-600 mt-1">
                        List and sell your products or services to customers in your area.
                      </p>
                      {profileData.userType === 'vendor' && (
                        <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                          <p className="text-sm text-amber-800">
                            <strong>Note:</strong> You'll need to complete vendor verification before you can start selling.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                onClick={handleNext}
                className="flex items-center space-x-2"
                disabled={!profileData.userType}
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Additional Details (Optional) */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <p className="text-gray-600 mb-6">
                Add some additional details to complete your profile. You can skip this and add them later.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+234 XXX XXX XXXX"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <Input
                    type="text"
                    value={profileData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter your address"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <Textarea
                    value={profileData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    placeholder="Tell us a bit about yourself..."
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button 
                variant="outline"
                onClick={handleSkipProfile}
              >
                Skip for now
              </Button>
              <Button 
                onClick={handleNext}
                className="flex items-center space-x-2"
              >
                <span>Complete Profile</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
