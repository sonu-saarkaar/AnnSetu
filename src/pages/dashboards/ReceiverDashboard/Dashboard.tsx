import React, { useState, useEffect } from 'react';
import { Layout } from '../../../components/common/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { Package, MapPin, Clock, Loader2, AlertCircle, CheckCircle2, Star, Heart, ArrowLeft, TrendingUp } from 'lucide-react';
import { api, Donation } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { useToast, ToastContainer } from '../../../components/common/Toast';
import { IssueForm } from '../../../components/forms/IssueForm';
import { ReviewModal } from '../../../components/ReviewModal';
import { ProfileSection } from '../../../components/panels/ProfileSection';
import { PremiumBanner } from '../../../components/dashboard/PremiumBanner';
import { StatsSection } from '../../../components/dashboard/StatsSection';
import { AvailableFoodSection } from '../../../components/dashboard/AvailableFoodSection';
import { FloatingFabMenu } from '../../../components/dashboard/FloatingFabMenu';
import { getSocket } from '../../../services/socket';

export const ReceiverDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  const [availableFood, setAvailableFood] = useState<Donation[]>([]);
  const [myRequests, setMyRequests] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(false);
  const [requesting, setRequesting] = useState<string | null>(null);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [dropOTP, setDropOTP] = useState<string | null>(null);
  const [selectedFood, setSelectedFood] = useState<Donation | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewDonation, setReviewDonation] = useState<Donation | null>(null);
  const [selectedTab, setSelectedTab] = useState('available');
  
  useEffect(() => {
    fetchMyRequests();
    fetchAvailableFood();
    const socket = getSocket();
    socket.on('donation:created', () => {
      fetchAvailableFood();
    });
    socket.on('donation:assigned', () => {
      fetchMyRequests();
    });
    return () => {
      socket.off('donation:created');
      socket.off('donation:assigned');
    };
  }, [user?.id]);

  const fetchMyRequests = async () => {
    try {
      const data = await api.getDonations(user?.id);
      setMyRequests(data);
    } catch (error) {
      // Fetch failed - silently continue
    }
  };

  const fetchAvailableFood = async () => {
    setLoading(true);
    try {
      const data = await api.getAvailableFood();
      setAvailableFood(data);
    } catch (error) {
      // Fetch failed - silently continue
    } finally {
      setLoading(false);
    }
  };

  const handleRequestFood = async (donationId: string) => {
    setRequesting(donationId);
    try {
      const result = await api.requestFood(donationId, user?.id || '');
      setDropOTP(result.dropOTP);
      const food = availableFood.find((f) => f.id === donationId);
      setSelectedFood(food || null);
      addToast('Food requested successfully!', 'success');
      fetchMyRequests();
    } catch (error) {
      addToast('Request failed. Please try again.', 'error');
    } finally {
      setRequesting(null);
    }
  };

  const handleSubmitReview = async () => {
    addToast('Thank you for your feedback!', 'success');
  };

  const handleOpenReview = (donation: Donation) => {
    setReviewDonation(donation);
    setShowReviewModal(true);
  };

  const profileData = {
    name: user?.name || 'Receiver',
    phone: user?.phone || '',
    email: 'receiver@annsetu.com',
    location: 'India',
    role: 'receiver'
  };

  const deliveredRequests = myRequests.filter(r => r.status === 'delivered');

  const livesImpacted = myRequests.filter(r => r.status === 'delivered').length * 10;

  const [fabOpen, setFabOpen] = useState(false);

  return (
    <>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <Layout showHero={false}>
        <div className="container mx-auto px-4 py-6 space-y-6">
          {/* Premium Banner (90% width) */}
          <PremiumBanner />

          {/* Stats Section */}
          <StatsSection
            totalDonations={availableFood.length}
            activeUsers={myRequests.length}
            livesImpacted={livesImpacted}
          />

          {/* Available Food Section */}
          <AvailableFoodSection
            items={availableFood}
            loading={loading}
            onRequest={handleRequestFood}
          />

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Receiver Dashboard</h1>
              <p className="text-gray-600 font-medium mt-2">
                Browse available food, request meals, and share your experience
              </p>
            </div>
            <Button onClick={() => setShowIssueForm(true)} variant="outline">
              <AlertCircle className="h-4 w-4 mr-2" />
              Report Food Quality Issue
            </Button>
          </div>

          {/* Impact Stats - Horizontal */}
          <Card className="shadow-md bg-white border border-gray-200 p-6">
            <div className="flex items-center justify-between gap-6">
              {/* Request Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DBEAFE', borderColor: '#93C5FD' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Heart className="h-5 w-5" style={{ color: '#2563EB' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Requests</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#2563EB' }}>{myRequests.length}</div>
              </div>

              {/* Donations Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Package className="h-5 w-5" style={{ color: '#16A34A' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Donations</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#16A34A' }}>{availableFood.length}</div>
              </div>

              {/* Impact Score Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#EDE9FE', borderColor: '#C4B5FD' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <TrendingUp className="h-5 w-5" style={{ color: '#7C3AED' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Impact Score</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#7C3AED' }}>{deliveredRequests.length * 10}</div>
              </div>
            </div>
          </Card>

          {/* Navigation Tabs - Horizontal */}
          <Card className="shadow-md bg-white border border-gray-200 p-6">
            <div className="flex items-center justify-between gap-6">
              {/* Available Food Box */}
              <button
                onClick={() => setSelectedTab('available')}
                className={`flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${
                  selectedTab === 'available' ? 'border-blue-400' : 'border-gray-300'
                }`}
                style={{ backgroundColor: selectedTab === 'available' ? '#DBEAFE' : '#F9FAFB' }}
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Package className="h-5 w-5" style={{ color: selectedTab === 'available' ? '#2563EB' : '#6B7280' }} />
                  </div>
                  <p className={`text-sm font-semibold ${selectedTab === 'available' ? 'text-blue-900' : 'text-gray-700'}`}>Available Food</p>
                </div>
              </button>

              {/* My Requests Box */}
              <button
                onClick={() => setSelectedTab('requests')}
                className={`flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${
                  selectedTab === 'requests' ? 'border-purple-400' : 'border-gray-300'
                }`}
                style={{ backgroundColor: selectedTab === 'requests' ? '#EDE9FE' : '#F9FAFB' }}
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Heart className="h-5 w-5" style={{ color: selectedTab === 'requests' ? '#7C3AED' : '#6B7280' }} />
                  </div>
                  <p className={`text-sm font-semibold ${selectedTab === 'requests' ? 'text-purple-900' : 'text-gray-700'}`}>My Requests</p>
                </div>
              </button>

              {/* Profile Box */}
              <button
                onClick={() => setSelectedTab('profile')}
                className={`flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${
                  selectedTab === 'profile' ? 'border-green-400' : 'border-gray-300'
                }`}
                style={{ backgroundColor: selectedTab === 'profile' ? '#DCFCE7' : '#F9FAFB' }}
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Star className="h-5 w-5" style={{ color: selectedTab === 'profile' ? '#16A34A' : '#6B7280' }} />
                  </div>
                  <p className={`text-sm font-semibold ${selectedTab === 'profile' ? 'text-green-900' : 'text-gray-700'}`}>Profile & Reviews</p>
                </div>
              </button>
            </div>
          </Card>

          {/* Tab Content */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-md">
            {/* Available Food Content */}
            {selectedTab === 'available' && (
              <div>
              <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Food</h2>
                <p className="text-gray-600">Get food assistance from generous donors</p>
              </div>

              {loading ? (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardContent className="py-12 text-center">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-3 text-blue-600" />
                    <p className="text-gray-600">Loading available food...</p>
                  </CardContent>
                </Card>
              ) : availableFood.length === 0 ? (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardContent className="py-12 text-center">
                    <Package className="h-12 w-12 mx-auto mb-3 text-gray-400 opacity-50" />
                    <h3 className="text-lg font-semibold text-gray-900">No food available</h3>
                    <p className="text-gray-600 mt-2">
                      Check back later for new food donations
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {availableFood.map((food) => (
                    <Card key={food.id} className="bg-white border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
                      <CardHeader className="border-b border-gray-100 pb-4">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-3">
                            <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#DCFCE7' }}>
                              <Package className="h-7 w-7" style={{ color: '#16A34A' }} />
                            </div>
                            <div>
                              <CardTitle className="text-xl text-gray-900 font-bold">{food.foodType}</CardTitle>
                              <CardDescription className="text-gray-600 text-sm mt-1">
                                Available now
                              </CardDescription>
                            </div>
                          </div>
                          <Badge 
                            variant={food.status === 'pending' ? 'default' : 'secondary'}
                            className={food.status === 'pending' 
                              ? 'bg-green-100 text-green-800 border-green-300 border font-medium' 
                              : 'bg-gray-100 text-gray-800 border-gray-300 border font-medium'
                            }
                          >
                            {food.status === 'pending' ? '✓ Available' : 'Assigned'}
                          </Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4 pt-4">
                        {/* Serves Info */}
                        <div className="rounded-lg p-4 border" style={{ backgroundColor: '#FEF3C7', borderColor: '#FCD34D' }}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                                <span className="text-xl">👥</span>
                              </div>
                              <span className="text-sm font-semibold text-gray-800">Serves</span>
                            </div>
                            <span className="text-2xl font-bold" style={{ color: '#D97706' }}>{food.quantity} People</span>
                          </div>
                        </div>

                        {/* Items Available */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#DCFCE7' }}>
                              <span className="text-lg">🍱</span>
                            </div>
                            Items Available
                          </h4>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                            <p className="text-gray-800 font-medium">{food.foodType}</p>
                          </div>
                        </div>

                        {/* Location & Time */}
                        <div className="grid grid-cols-2 gap-3 text-sm pt-2">
                          <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FEE2E2' }}>
                              <Clock className="h-4 w-4" style={{ color: '#DC2626' }} />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Expires</p>
                              <p className="text-xs text-gray-600">{food.expiryTime}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#DBEAFE' }}>
                              <MapPin className="h-4 w-4" style={{ color: '#2563EB' }} />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Location</p>
                              <p className="text-xs text-gray-600">{food.pickupLocation.substring(0, 25)}...</p>
                            </div>
                          </div>
                        </div>

                        {/* Want Button */}
                        <Button
                          className="w-full text-white font-semibold py-6 text-base shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
                          style={{ 
                            backgroundColor: food.status === 'pending' ? '#2563EB' : '#9CA3AF',
                          }}
                          onClick={() => handleRequestFood(food.id)}
                          disabled={requesting === food.id || food.status !== 'pending'}
                        >
                          {requesting === food.id ? (
                            <div className="flex items-center justify-center gap-2">
                              <Loader2 className="h-5 w-5 animate-spin" />
                              <span>Requesting...</span>
                            </div>
                          ) : food.status !== 'pending' ? (
                            'Already Assigned'
                          ) : (
                            <div className="flex items-center justify-center gap-2">
                              <Heart className="h-5 w-5 fill-current" />
                              <span>I Want This</span>
                            </div>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
              </div>
            )}

            {/* My Requests Content */}
            {selectedTab === 'requests' && (
              <div className="space-y-4">
              {myRequests.length === 0 ? (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardContent className="py-12 text-center">
                    <Heart className="h-12 w-12 mx-auto mb-3 text-gray-400 opacity-50" />
                    <h3 className="text-lg font-semibold text-gray-900">No requests yet</h3>
                    <p className="text-gray-600 mt-2">
                      Browse available food to make your first request
                    </p>
                  </CardContent>
                </Card>
              ) : (
                myRequests.map((request) => (
                  <Card key={request.id} className="hover:shadow-lg transition-shadow bg-slate-900/50 backdrop-blur-md border border-slate-700/50">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-12 h-12 bg-blue-600 hover:bg-blue-500/10 rounded-lg flex items-center justify-center">
                              <Package className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-1 text-slate-100">{request.foodType}</h3>
                              <p className="text-sm text-slate-400">
                                Quantity: {request.quantity}
                              </p>
                            </div>
                            <Badge
                              variant={
                                request.status === 'delivered'
                                  ? 'default'
                                  : 'secondary'
                              }
                            >
                              {request.status.replace('_', ' ')}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-2 text-slate-400">
                              <Clock className="h-4 w-4" />
                              {new Date(request.createdAt).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2 text-slate-400">
                              <MapPin className="h-4 w-4" />
                              {request.pickupLocation}
                            </div>
                          </div>
                        </div>
                        {request.status === 'delivered' && (
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => handleOpenReview(request)}
                          >
                            <Star className="h-4 w-4 mr-2" />
                            Rate Donor
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
              </div>
            )}

            {/* Profile Content */}
            {selectedTab === 'profile' && (
              <div>
              <button
                onClick={() => setSelectedTab('available')}
                className="flex items-center gap-2 mb-6 px-4 py-2 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="font-medium">Back</span>
              </button>
              <ProfileSection
                user={profileData}
                totalDonations={0}
                totalRequests={myRequests.length}
                impactScore={myRequests.length * 5}
                onUpdateProfile={() => { /* Profile updated */ }}
              />
              </div>
            )}
          </div>

          {/* Review Modal */}
          <ReviewModal
            open={showReviewModal}
            onClose={() => setShowReviewModal(false)}
            donationId={reviewDonation?.id || ''}
            donorName="Anonymous Donor"
            onSubmit={handleSubmitReview}
          />

          {/* Old UI - Hidden for compatibility */}
          <div className="hidden space-y-4">
            {loading ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-3 text-slate-400" />
                  <p className="text-slate-400">Loading available food...</p>
                </CardContent>
              </Card>
            ) : availableFood.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Package className="h-12 w-12 mx-auto mb-3 text-slate-400 opacity-50" />
                  <h3>No food available</h3>
                  <p className="text-slate-400 mt-2">
                    Check back later for new food donations
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableFood.map((food) => (
                  <Card key={food.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-blue-600 hover:bg-blue-500/10 rounded-lg flex items-center justify-center">
                            <Package className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{food.foodType}</CardTitle>
                            <CardDescription>Quantity: {food.quantity}</CardDescription>
                          </div>
                        </div>
                        <Badge
                          variant={food.status === 'pending' ? 'default' : 'secondary'}
                        >
                          {food.status === 'pending' ? 'Available' : 'Assigned'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 bg-slate-900/30 p-4 rounded-lg backdrop-blur-sm bg-slate-900/30 p-4 rounded-lg backdrop-blur-sm">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <Clock className="h-4 w-4" />
                          Expires in: {food.expiryTime}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <MapPin className="h-4 w-4" />
                          {food.pickupLocation}
                        </div>
                      </div>

                      <Button
                        onClick={() => handleRequestFood(food.id)}
                        disabled={requesting === food.id || food.status !== 'pending'}
                        className="w-full"
                      >
                        {requesting === food.id ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Requesting...
                          </>
                        ) : food.status === 'pending' ? (
                          'Request Food'
                        ) : (
                          'Already Assigned'
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Drop OTP Dialog */}
          <Dialog open={!!dropOTP} onOpenChange={() => setDropOTP(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Your Drop OTP</DialogTitle>
                <DialogDescription>
                  Share this OTP with the volunteer during delivery
                </DialogDescription>
              </DialogHeader>
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 hover:bg-blue-500/10 rounded-full mb-4">
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <h3 className="mb-2">Request Confirmed!</h3>
                <p className="text-sm text-slate-400 mb-4">
                  Food: {selectedFood?.foodType}
                </p>
                <p className="text-sm text-slate-400 mb-4">Drop OTP</p>
                <div className="text-4xl font-mono tracking-widest bg-secondary py-4 px-6 rounded-lg inline-block">
                  {dropOTP}
                </div>
                <p className="text-xs text-slate-400 mt-4">
                  The volunteer will need this OTP to confirm delivery
                </p>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm">
                    📱 A volunteer will be assigned shortly to deliver your food
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Issue Form Dialog */}
          <Dialog open={showIssueForm} onOpenChange={setShowIssueForm}>
            <DialogContent className="max-w-2xl">
              <IssueForm
                onSuccess={() => {
                  setShowIssueForm(false);
                  addToast('Issue reported successfully!', 'success');
                }}
                onCancel={() => setShowIssueForm(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
        {/* Floating Action Button */}
        <FloatingFabMenu isOpen={fabOpen} onOpen={() => setFabOpen(true)} onClose={() => setFabOpen(false)} />
      </Layout>
    </>
  );
};


