import React, { useState, useEffect } from 'react';
import { Layout } from '../../../components/common/Layout';
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Badge } from '../../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Plus, Package, Clock, MapPin, Loader2, AlertCircle, CheckCircle2, Award, TrendingUp, ArrowLeft } from 'lucide-react';
import { api, Donation } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { useToast, ToastContainer } from '../../../components/common/Toast';
import { IssueForm } from '../../../components/forms/IssueForm';
import { DonationTracking } from '../../../components/DonationTracking';
import { CertificateCard } from '../../../components/CertificateCard';
import { ProfileSection } from '../../../components/panels/ProfileSection';
import { PremiumBanner } from '../../../components/dashboard/PremiumBanner';
import { StatsSection } from '../../../components/dashboard/StatsSection';
import { FloatingFabMenu } from '../../../components/dashboard/FloatingFabMenu';
import { getSocket } from '../../../services/socket';

export const DonorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);
  const [selectedTab, setSelectedTab] = useState('donations');
  const [showTrackingModal, setShowTrackingModal] = useState(false);
  const [trackingDonation, setTrackingDonation] = useState<Donation | null>(null);

  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    expiryTime: '',
    pickupLocation: '',
  });

  useEffect(() => {
    fetchDonations();
    const socket = getSocket();
    socket.on('donation:assigned', fetchDonations);
    return () => {
      socket.off('donation:assigned', fetchDonations);
    };
  }, []);

  const fetchDonations = async () => {
    setLoading(true);
    try {
      const data = await api.getDonations(user?.id);
      setDonations(data);
    } catch (error) {
      addToast('Failed to fetch donations', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const newDonation = await api.createDonation(formData);
      setDonations([newDonation, ...donations]);
      setShowDonationForm(false);
      setFormData({ foodType: '', quantity: '', expiryTime: '', pickupLocation: '' });
      addToast('Donation created successfully!', 'success');
    } catch (error) {
      addToast('Failed to create donation. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status: Donation['status']) => {
    const colors = {
      pending: 'bg-yellow-500/20 text-yellow-400',
      assigned: 'bg-blue-500/20 text-blue-400',
      picked_up: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-500/20 text-green-400',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status];
  };

  const handleViewTracking = (donation: Donation) => {
    setTrackingDonation(donation);
    setShowTrackingModal(true);
  };

  const completedDonations = donations.filter(d => d.status === 'delivered');
  const activeDonations = donations.filter(d => d.status !== 'delivered' && d.status !== 'cancelled');

  const profileData = {
    name: user?.name || 'Donor',
    phone: user?.phone || '',
    email: 'donor@annsetu.com',
    location: 'India',
    role: 'donor'
  };

  const [fabOpen, setFabOpen] = useState(false);

  return (
    <>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <Layout showHero={false}>
        <div className="container mx-auto px-4 py-6 space-y-6">
          {/* Premium Banner */}
          <PremiumBanner />

          {/* Stats Section */}
          <StatsSection
            totalDonations={donations.length}
            activeUsers={donations.filter(d=>d.status!=='cancelled').length}
            livesImpacted={donations.filter(d=>d.status==='delivered').length * 10}
          />

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold">Donor Dashboard</h1>
              <p className="text-slate-400 mt-2">
                Track your donations, earn rewards, and make an impact
              </p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Button onClick={() => setShowIssueForm(true)} variant="outline">
                <AlertCircle className="h-4 w-4 mr-2" />
                Raise Issue
              </Button>
              <Button onClick={() => setShowDonationForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Donate Food
              </Button>
            </div>
          </div>

          {/* Impact Stats - Horizontal */}
          <Card className="shadow-md bg-white border border-gray-200 p-6">
            <div className="flex items-center justify-between gap-6">
              {/* Total Donations Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <Package className="h-5 w-5" style={{ color: '#16A34A' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Total Donations</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#16A34A' }}>{donations.length}</div>
              </div>

              {/* Completed Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <CheckCircle2 className="h-5 w-5" style={{ color: '#16A34A' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Completed</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#16A34A' }}>{completedDonations.length}</div>
              </div>

              {/* Impact Score Box */}
              <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#EDE9FE', borderColor: '#C4B5FD' }}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                    <TrendingUp className="h-5 w-5" style={{ color: '#7C3AED' }} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Impact Score</p>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#7C3AED' }}>{completedDonations.length * 15}</div>
              </div>
            </div>
          </Card>

          {/* Tabs for different views */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4 bg-white p-4 rounded-lg border border-gray-200 shadow-md">
            <TabsList className="grid w-full grid-cols-3 bg-gray-200 border-2 border-gray-300">
              <TabsTrigger value="donations" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-900 font-medium">Active Donations</TabsTrigger>
              <TabsTrigger value="certificates" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-900 font-medium">Certificates</TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-900 font-medium">Profile & Rewards</TabsTrigger>
            </TabsList>

            {/* Active Donations Tab */}
            <TabsContent value="donations" className="space-y-4 bg-white p-4 rounded-lg border border-gray-200">
              {loading ? (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardContent className="py-12 text-center">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-3 text-gray-600" />
                    <p className="text-gray-700 font-medium">Loading donations...</p>
                  </CardContent>
                </Card>
              ) : activeDonations.length === 0 ? (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardContent className="py-12 text-center">
                    <Package className="h-12 w-12 mx-auto mb-3 text-gray-500 opacity-70" />
                    <h3 className="text-lg font-semibold text-gray-900">No active donations</h3>
                    <p className="text-gray-600 font-medium mt-2">
                      Click "Donate Food" to create your first donation
                    </p>
                  </CardContent>
                </Card>
              ) : (
                activeDonations.map((donation) => (
                  <Card key={donation.id} className="hover:shadow-lg transition-shadow bg-white border border-gray-200 shadow-md">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Package className="h-6 w-6 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg text-gray-900 mb-1">{donation.foodType}</h3>
                              <p className="text-sm text-gray-600 font-medium">
                                Quantity: {donation.quantity}
                              </p>
                            </div>
                            <Badge className={getStatusColor(donation.status)}>
                              {donation.status.replace('_', ' ')}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-2 text-gray-700 font-medium">
                              <Clock className="h-4 w-4 text-orange-600" />
                              Expires in: {donation.expiryTime}
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 font-medium">
                              <MapPin className="h-4 w-4 text-orange-600" />
                              {donation.pickupLocation}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => handleViewTracking(donation)}
                          >
                            <TrendingUp className="h-4 w-4 mr-2" />
                            Live Tracking
                          </Button>
                          {(donation.status === 'pending' || donation.status === 'assigned') && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedDonation(donation)}
                            >
                              View Pickup OTP
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            {/* Certificates Tab */}
            <TabsContent value="certificates" className="space-y-4 bg-white p-4 rounded-lg border border-gray-200">
              {completedDonations.length === 0 ? (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardContent className="py-12 text-center">
                    <Award className="h-12 w-12 mx-auto mb-3 text-gray-500 opacity-70" />
                    <h3 className="text-lg font-semibold text-gray-900">No certificates yet</h3>
                    <p className="text-gray-600 font-medium mt-2">
                      Complete donations to earn certificates
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {completedDonations.map((donation) => (
                    <CertificateCard
                      key={donation.id}
                      donation={donation}
                      donorName={user?.name || 'Donor'}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Profile & Rewards Tab */}
            <TabsContent value="profile">
              <button 
                onClick={() => setSelectedTab('donations')}
                className="flex items-center gap-2 mb-6 px-4 py-2 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="font-medium">Back</span>
              </button>
              <ProfileSection
                user={profileData}
                totalDonations={donations.length}
                totalRequests={0}
                impactScore={completedDonations.length * 15}
                onUpdateProfile={() => addToast('Profile updated', 'success')}
              />
            </TabsContent>
          </Tabs>

          {/* Live Tracking Modal */}
          <Dialog open={showTrackingModal} onOpenChange={setShowTrackingModal}>
            <DialogContent className="max-w-3xl bg-white border border-gray-200 shadow-xl">
              <DialogHeader>
                <DialogTitle className="text-gray-900">Live Donation Tracking</DialogTitle>
                <DialogDescription className="text-gray-600">
                  Follow your donation's journey in real-time
                </DialogDescription>
              </DialogHeader>
              {trackingDonation && (
                <DonationTracking donation={trackingDonation} />
              )}
            </DialogContent>
          </Dialog>

          {/* Donation Form Dialog */}
          <Dialog open={showDonationForm} onOpenChange={setShowDonationForm}>
            <DialogContent className="max-w-2xl bg-white border border-gray-200 shadow-xl">
              <DialogHeader>
                <DialogTitle className="text-gray-900">Donate Food</DialogTitle>
                <DialogDescription className="text-gray-600">
                  Fill in the details about the food you want to donate
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmitDonation} className="space-y-4 bg-white p-4 rounded-lg border-2 border-gray-200">
                <div className="space-y-2">
                  <Label htmlFor="foodType" className="text-gray-900 font-medium">Food Type</Label>
                  <Input
                    id="foodType"
                    placeholder="e.g., Rice & Curry, Sandwiches, Fresh Vegetables"
                    value={formData.foodType}
                    onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    placeholder="e.g., 50 plates, 20 kg"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiryTime">Expiry Time</Label>
                  <Input
                    id="expiryTime"
                    placeholder="e.g., 6 hours, 2 days"
                    value={formData.expiryTime}
                    onChange={(e) => setFormData({ ...formData, expiryTime: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pickupLocation">Pickup Location</Label>
                  <Textarea
                    id="pickupLocation"
                    placeholder="Enter complete pickup address"
                    value={formData.pickupLocation}
                    onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    required
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" disabled={submitting} className="flex-1">
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      'Create Donation'
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowDonationForm(false)}
                    disabled={submitting}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* Pickup OTP Dialog */}
          <Dialog open={!!selectedDonation} onOpenChange={() => setSelectedDonation(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Pickup OTP</DialogTitle>
                <DialogDescription>
                  Share this OTP with the volunteer during pickup
                </DialogDescription>
              </DialogHeader>
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 hover:bg-blue-500/10 rounded-full mb-4">
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <p className="text-sm text-slate-400 mb-4">Pickup OTP</p>
                <div className="text-4xl font-mono tracking-widest bg-secondary py-4 px-6 rounded-lg inline-block">
                  {selectedDonation?.pickupOTP}
                </div>
                <p className="text-xs text-slate-400 mt-4">
                  The volunteer will need this OTP to confirm pickup
                </p>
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
        <FloatingFabMenu isOpen={fabOpen} onOpen={() => setFabOpen(true)} onClose={() => setFabOpen(false)} />
      </Layout>
    </>
  );
};


