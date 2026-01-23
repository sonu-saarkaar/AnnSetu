import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Edit2, Save, Award, Gift, Star, TrendingUp, ArrowLeft, Package, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Progress } from '../ui/progress';

interface ProfileData {
  name: string;
  phone: string;
  email: string;
  location: string;
  role: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  total: number;
  unlocked: boolean;
}

interface ProfileSectionProps {
  user: ProfileData;
  totalDonations?: number;
  totalRequests?: number;
  impactScore?: number;
  onUpdateProfile?: (data: ProfileData) => void;
  onBack?: () => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  user,
  totalDonations = 0,
  totalRequests = 0,
  impactScore = 0,
  onBack,
  onUpdateProfile
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Step',
      description: 'Complete your first donation',
      icon: <Award className="h-5 w-5" />,
      progress: totalDonations,
      total: 1,
      unlocked: totalDonations >= 1
    },
    {
      id: '2',
      title: 'Generous Heart',
      description: 'Make 10 donations',
      icon: <Gift className="h-5 w-5" />,
      progress: totalDonations,
      total: 10,
      unlocked: totalDonations >= 10
    },
    {
      id: '3',
      title: 'Community Hero',
      description: 'Donate 50 meals',
      icon: <Star className="h-5 w-5" />,
      progress: totalDonations,
      total: 50,
      unlocked: totalDonations >= 50
    },
    {
      id: '4',
      title: 'Impact Maker',
      description: 'Reach 1000 impact points',
      icon: <TrendingUp className="h-5 w-5" />,
      progress: impactScore,
      total: 1000,
      unlocked: impactScore >= 1000
    }
  ];

  const handleSave = () => {
    if (onUpdateProfile) {
      onUpdateProfile(formData);
    }
    setIsEditing(false);
  };

  const rewardPoints = Math.floor(impactScore / 10);
  const nextRewardAt = Math.ceil((impactScore + 1) / 100) * 100;
  const progressToNextReward = ((impactScore % 100) / 100) * 100;

  return (
    <div>
      {/* Back Button */}
      {onBack && (
        <button 
          onClick={onBack}
          className="flex items-center gap-2 mb-6 px-4 py-2 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back</span>
        </button>
      )}
      
      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Sidebar - Profile Card */}
        <div className="lg:col-span-1">
          <Card className="shadow-md bg-white border border-gray-200 sticky top-6">
            <CardContent className="p-6 space-y-7">
              {/* Profile Photo */}
              <div className="flex flex-col items-center">
                <Avatar className="h-32 w-32 border-4 border-gray-200 shadow-lg mb-4">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-4xl font-bold">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold text-gray-900 text-center">{user.name}</h2>
                <Badge className="mt-2 capitalize bg-green-100 text-green-800 border-green-300 border font-semibold px-4 py-1">
                  <Gift className="h-3 w-3 mr-1" />
                  {user.role}
                </Badge>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 pt-5 border-t border-gray-200">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#DCFCE7' }}>
                    <Phone className="h-4 w-4" style={{ color: '#16A34A' }} />
                  </div>
                  <span className="text-sm font-medium">{user.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#DBEAFE' }}>
                    <Mail className="h-4 w-4" style={{ color: '#2563EB' }} />
                  </div>
                  <span className="text-sm font-medium">{user.email || 'Not set'}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
                    <MapPin className="h-4 w-4" style={{ color: '#D97706' }} />
                  </div>
                  <span className="text-sm font-medium">{user.location || 'Not set'}</span>
                </div>
              </div>

              {/* Edit Profile Button */}
              <Button
                className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 shadow-md"
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              >
                <Edit2 className="h-4 w-4 mr-2" />
                {isEditing ? 'Save Profile' : 'Edit Profile'}
              </Button>

              {/* Impact Stats Mini */}
              <div className="pt-5 border-t border-gray-200">
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Impact Stats
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#DCFCE7' }}>
                        <Package className="h-3 w-3" style={{ color: '#16A34A' }} />
                      </div>
                      <span className="text-xs text-gray-600 font-medium">Reward Points</span>
                    </div>
                    <span className="text-lg font-bold" style={{ color: '#16A34A' }}>{rewardPoints}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>&lt; 52% points to next reward</span>
                    </div>
                    <Progress value={progressToNextReward} className="h-2" style={{ backgroundColor: '#E5E7EB' }} />
                  </div>
                </div>
              </div>

              {/* Available Rewards Mini - Horizontal */}
              <div className="pt-5 border-t border-gray-200">
                <h3 className="text-sm font-bold text-gray-900 mb-3">Quick Rewards</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-yellow-50 border border-yellow-200 hover:shadow-md transition-all">
                    <span className="text-2xl mb-1">🎟️</span>
                    <span className="text-xs font-bold text-gray-900">10</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-blue-50 border border-blue-200 hover:shadow-md transition-all">
                    <span className="text-2xl mb-1">👥</span>
                    <span className="text-xs font-bold text-gray-900">25</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-orange-50 border border-orange-200 hover:shadow-md transition-all">
                    <span className="text-2xl mb-1">🏆</span>
                    <span className="text-xs font-bold text-gray-900">50</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Content - Main Profile Content */}
        <div className="lg:col-span-4 space-y-8">
          {/* Edit Form (if editing) */}
          {isEditing && (
            <Card className="shadow-md bg-white border border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Edit Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Impact Stats Card - Compact Horizontal */}
          <Card className="shadow-lg bg-white border border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Impact Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-3">
                {/* Requests Box */}
                <div className="flex-1 text-center p-4 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DBEAFE', borderColor: '#93C5FD' }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                      <Heart className="h-4 w-4" style={{ color: '#2563EB' }} />
                    </div>
                    <p className="text-xs font-bold text-gray-800">Requests</p>
                  </div>
                  <p className="text-3xl font-bold" style={{ color: '#2563EB' }}>{totalRequests}</p>
                </div>
                
                {/* Donations Box */}
                <div className="flex-1 text-center p-4 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                      <Package className="h-4 w-4" style={{ color: '#16A34A' }} />
                    </div>
                    <p className="text-xs font-bold text-gray-800">Donations</p>
                  </div>
                  <p className="text-3xl font-bold" style={{ color: '#16A34A' }}>{totalDonations}</p>
                </div>
                
                {/* Impact Score Box */}
                <div className="flex-1 text-center p-4 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#EDE9FE', borderColor: '#C4B5FD' }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                      <TrendingUp className="h-4 w-4" style={{ color: '#7C3AED' }} />
                    </div>
                    <p className="text-xs font-bold text-gray-800">Impact Score</p>
                  </div>
                  <p className="text-3xl font-bold" style={{ color: '#7C3AED' }}>{impactScore}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rewards & Achievements - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Rewards & Benefits Card */}
            <Card className="shadow-lg bg-white border border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Gift className="h-5 w-5" />
                  Rewards & Benefits
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                {/* Large Reward Points Display */}
                <div className="text-center mb-4 p-4 rounded-xl border-2 shadow-sm" style={{ backgroundColor: '#EDE9FE', borderColor: '#C4B5FD' }}>
                  <div className="text-4xl font-bold mb-2" style={{ color: '#7C3AED' }}>{rewardPoints}</div>
                  <p className="text-base text-gray-900 font-bold">Reward Points</p>
                  <div className="mt-3 space-y-1">
                    <div className="flex justify-between text-xs text-gray-700">
                      <span>Next reward</span>
                      <span className="font-bold">{Math.floor(progressToNextReward)}%</span>
                    </div>
                    <Progress value={progressToNextReward} className="h-2" style={{ backgroundColor: '#E5E7EB' }} />
                    <p className="text-xs text-gray-600">{nextRewardAt - impactScore} pts left</p>
                  </div>
                </div>

                {/* Rewards List */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-gray-900 mb-2">Available Rewards:</p>
                  <div className="space-y-2">
                    {/* 10 pts Discount */}
                    <div className={`flex items-center justify-between p-3 rounded-lg border-2 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 ${rewardPoints >= 10 ? 'bg-green-50 border-green-300' : 'bg-gray-50 border-gray-300'}`}>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🎟️</span>
                        <div>
                          <p className="font-bold text-sm text-gray-900">Discount Coupons</p>
                          <p className="text-xs text-gray-600">10% off restaurants</p>
                        </div>
                      </div>
                      <Badge variant={rewardPoints >= 10 ? "default" : "secondary"} className={`text-xs ${rewardPoints >= 10 ? "bg-green-600" : ""}`}>
                        {rewardPoints >= 10 ? "✓" : "10"}
                      </Badge>
                    </div>

                    {/* 25 pts Priority */}
                    <div className={`flex items-center justify-between p-3 rounded-lg border-2 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 ${rewardPoints >= 25 ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-300'}`}>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">👥</span>
                        <div>
                          <p className="font-bold text-sm text-gray-900">Priority Pickup</p>
                          <p className="text-xs text-gray-600">Fast processing</p>
                        </div>
                      </div>
                      <Badge variant={rewardPoints >= 25 ? "default" : "secondary"} className={`text-xs ${rewardPoints >= 25 ? "bg-blue-600" : ""}`}>
                        {rewardPoints >= 25 ? "✓" : "25"}
                      </Badge>
                    </div>

                    {/* 50 pts Monthly Award */}
                    <div className={`flex items-center justify-between p-3 rounded-lg border-2 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 ${rewardPoints >= 50 ? 'bg-yellow-50 border-yellow-300' : 'bg-gray-50 border-gray-300'}`}>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🏆</span>
                        <div>
                          <p className="font-bold text-sm text-gray-900">Monthly Award</p>
                          <p className="text-xs text-gray-600">Certificate & badge</p>
                        </div>
                      </div>
                      <Badge variant={rewardPoints >= 50 ? "default" : "secondary"} className={`text-xs ${rewardPoints >= 50 ? "bg-yellow-600" : ""}`}>
                        {rewardPoints >= 50 ? "✓" : "50"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements Card */}
            <Card className="shadow-lg bg-white border border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-1 gap-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className="p-3 rounded-lg border-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      style={{
                        borderColor: achievement.unlocked ? '#FCD34D' : '#D1D5DB',
                        backgroundColor: achievement.unlocked ? '#FFFBEB' : '#F9FAFB'
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 text-lg"
                          style={{
                            backgroundColor: achievement.unlocked ? '#F59E0B' : '#9CA3AF',
                            color: '#FFFFFF'
                          }}
                        >
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-gray-900">{achievement.title}</h4>
                          {achievement.unlocked && (
                            <Badge variant="outline" className="text-xs border-yellow-400 text-yellow-700 bg-yellow-100 font-medium">
                              ✓
                            </Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-gray-700 mb-2 font-medium">
                        {achievement.description}
                      </p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-gray-800">
                          <span>Progress</span>
                          <span>{achievement.progress} / {achievement.total}</span>
                        </div>
                        <Progress
                          value={(achievement.progress / achievement.total) * 100}
                          className="h-2"
                          style={{ backgroundColor: '#E5E7EB' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

