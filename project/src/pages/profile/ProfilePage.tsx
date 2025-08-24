import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Globe, Camera, Crown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    website: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    updateUser({ name: formData.name });
    setIsEditing(false);
    setIsLoading(false);
  };

  const handleUpgradeSubscription = () => {
    // TODO: Implement subscription upgrade
    console.log('Upgrading subscription...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
        <p className="text-gray-600 mt-2">
          Manage your account information and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Personal Information
              </h2>
              {!isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Image */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  {isEditing && (
                    <button
                      type="button"
                      className="absolute -bottom-2 -right-2 bg-purple-600 text-white p-2 rounded-full hover:bg-purple-700 transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Profile Picture
                  </h3>
                  <p className="text-sm text-gray-600">
                    Upload a professional photo
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                  leftIcon={<User />}
                />
                
                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                  leftIcon={<Mail />}
                />
                
                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!isEditing}
                  leftIcon={<Phone />}
                  placeholder="(555) 123-4567"
                />
                
                <Input
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  disabled={!isEditing}
                  leftIcon={<MapPin />}
                  placeholder="City, State"
                />
                
                <div className="md:col-span-2">
                  <Input
                    label="Website"
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    disabled={!isEditing}
                    leftIcon={<Globe />}
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex space-x-4 pt-4">
                  <Button
                    type="submit"
                    loading={isLoading}
                    className="flex-1 md:flex-none"
                  >
                    Save Changes
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </form>
          </Card>
        </div>

        {/* Subscription & Stats */}
        <div className="space-y-6">
          {/* Subscription Card */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Subscription
            </h2>
            
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                user?.subscription === 'premium' 
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500' 
                  : 'bg-gray-100'
              }`}>
                <Crown className={`w-8 h-8 ${
                  user?.subscription === 'premium' ? 'text-white' : 'text-gray-400'
                }`} />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 capitalize mb-2">
                {user?.subscription} Plan
              </h3>
              
              {user?.subscription === 'free' ? (
                <>
                  <p className="text-gray-600 text-sm mb-4">
                    5 templates • 3 resumes • Basic features
                  </p>
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={handleUpgradeSubscription}
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Premium
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-gray-600 text-sm mb-4">
                    15 templates • Unlimited resumes • All features
                  </p>
                  <p className="text-green-600 text-sm font-medium">
                    ✓ Premium Active
                  </p>
                </>
              )}
            </div>
          </Card>

          {/* Account Stats */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Account Stats
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Member since</span>
                <span className="font-medium text-gray-900">
                  {user?.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Resumes created</span>
                <span className="font-medium text-gray-900">3</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Templates used</span>
                <span className="font-medium text-gray-900">5</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">AI requests</span>
                <span className="font-medium text-gray-900">
                  {user?.subscription === 'premium' ? '45/100' : '8/10'}
                </span>
              </div>
            </div>
          </Card>

          {/* Account Settings */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Account Settings
            </h2>
            
            <div className="space-y-3">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
              >
                Change Password
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
              >
                Email Preferences
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
              >
                Privacy Settings
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;