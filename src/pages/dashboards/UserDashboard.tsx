import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Layout } from '../../components/common/Layout';
import { ProfileSection } from '../../components/panels/ProfileSection';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { UtensilsCrossed, HandHeart, TrendingUp, Users, Award, Gift } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export const UserDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('home');

  const profileData = {
    name: user?.name || 'User',
    phone: user?.phone || '',
    email: 'user@annsetu.com',
    location: 'India',
    role: user?.role || 'user'
  };

  const handleUpdateProfile = (data: any) => {
    // Profile updated successfully
  };

  return (
    <Layout onProfileClick={() => setActiveTab('profile')}>
      {/* Main Content */}
      <div className="w-full">
        {activeTab === 'home' ? (
          <div className="space-y-6">
          {/* Platform Stats - Horizontal */}
          <Card className="shadow-md bg-white border border-gray-200 p-6">
            <div className="flex items-center justify-between gap-6">
              {/* Total Donations Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <TrendingUp className="h-5 w-5" style={{ color: '#16A34A' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Total Donations</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#16A34A' }}>12,547</div>
              </div>

              {/* Active Users Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DBEAFE', borderColor: '#93C5FD' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Users className="h-5 w-5" style={{ color: '#2563EB' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Active Users</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#2563EB' }}>3,421</div>
              </div>

              {/* Lives Impacted Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#FEF3C7', borderColor: '#FCD34D' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <HandHeart className="h-5 w-5" style={{ color: '#D97706' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Lives Impacted</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#D97706' }}>8,932</div>
              </div>
            </div>
          </Card>
          </div>
        ) : (
          <ProfileSection
            user={profileData}
            totalDonations={15}
            totalRequests={5}
            impactScore={245}
            onUpdateProfile={handleUpdateProfile}
            onBack={() => setActiveTab('home')}
          />
        )}
      </div>
    </Layout>
  );
};
