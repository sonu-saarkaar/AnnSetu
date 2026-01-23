import React, { useState, useEffect } from 'react';
import { Layout } from '../../../components/common/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Users, Package, Truck, TrendingUp, AlertCircle, Edit, Save, Image } from 'lucide-react';
import { api, Issue } from '../../../services/api';
import { Skeleton } from '../../../components/ui/skeleton';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../../../components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { PremiumBanner } from '../../../components/dashboard/PremiumBanner';
import { StatsSection } from '../../../components/dashboard/StatsSection';
import { FloatingFabMenu } from '../../../components/dashboard/FloatingFabMenu';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBanner, setEditingBanner] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);
  const [bannerData, setBannerData] = useState({
    title: 'Feed Hope, Share Love',
    subtitle: 'Join thousands of donors making a difference. Every meal shared is a life touched.',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop',
    primaryButtonText: 'Donate Food Now',
    secondaryButtonText: 'Request Food'
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsData, issuesData] = await Promise.all([
          api.getAdminStats(),
          api.getIssues(),
        ]);
        setStats(statsData);
        setIssues(issuesData);
      } catch (error) {
        // Admin data fetch failed - silently continue
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSaveBanner = () => {
    localStorage.setItem('heroBanner', JSON.stringify(bannerData));
    setEditingBanner(false);
  };

  const mockUsers = [
    { id: '1', name: 'John Doe', role: 'donor', phone: '+91 98765 43210', status: 'active' },
    { id: '2', name: 'Jane Smith', role: 'volunteer', phone: '+91 98765 43211', status: 'active' },
    { id: '3', name: 'Mike Johnson', role: 'receiver', phone: '+91 98765 43212', status: 'inactive' },
    { id: '4', name: 'Sarah Williams', role: 'warehouse', phone: '+91 98765 43213', status: 'active' },
  ];

  const chartData = [
    { label: 'Donations', value: Number(stats?.totalDonations || 0) },
    { label: 'Deliveries', value: Number(stats?.ongoingDeliveries || 0) },
    { label: 'Active Users', value: Number(stats?.activeUsers || 0) },
  ];

  return (
    <Layout showHero={false}>
      <div className="container mx-auto px-4 py-6 space-y-6">
        <PremiumBanner />
        <StatsSection
          totalDonations={Number(stats?.totalDonations || 0)}
          activeUsers={Number(stats?.activeUsers || 0)}
          livesImpacted={Number(stats?.livesImpacted || 0)}
        />
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 font-medium mt-2">
            Monitor platform activities and manage users
          </p>
        </div>

        {/* Impact Stats - Horizontal */}
        <Card className="mb-8 shadow-md bg-white border border-gray-200 p-6">
          <div className="flex items-center justify-between gap-6">
            {/* Total Food Saved Box */}
            <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                  <Package className="h-5 w-5" style={{ color: '#16A34A' }} />
                </div>
                <p className="text-sm font-semibold text-gray-800">Total Food Saved</p>
              </div>
              {loading ? (
                <Skeleton className="h-8 w-16 mb-2" />
              ) : (
                <div className="text-4xl font-bold" style={{ color: '#16A34A' }}>{stats?.totalFoodSaved}</div>
              )}
            </div>

            {/* Active Users Box */}
            <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#DBEAFE', borderColor: '#93C5FD' }}>
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                  <Users className="h-5 w-5" style={{ color: '#2563EB' }} />
                </div>
                <p className="text-sm font-semibold text-gray-800">Active Users</p>
              </div>
              {loading ? (
                <Skeleton className="h-8 w-12 mb-2" />
              ) : (
                <div className="text-4xl font-bold" style={{ color: '#2563EB' }}>{stats?.activeUsers}</div>
              )}
            </div>

            {/* Ongoing Deliveries Box */}
            <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#FEF3C7', borderColor: '#FCD34D' }}>
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                  <Truck className="h-5 w-5" style={{ color: '#D97706' }} />
                </div>
                <p className="text-sm font-semibold text-gray-800">Ongoing Deliveries</p>
              </div>
              {loading ? (
                <Skeleton className="h-8 w-12 mb-2" />
              ) : (
                <div className="text-4xl font-bold" style={{ color: '#D97706' }}>{stats?.ongoingDeliveries}</div>
              )}
            </div>

            {/* Total Donations Box */}
            <div className="flex-1 text-center p-6 rounded-xl border-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ backgroundColor: '#EDE9FE', borderColor: '#C4B5FD' }}>
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105" style={{ backgroundColor: '#FFFFFF' }}>
                  <TrendingUp className="h-5 w-5" style={{ color: '#7C3AED' }} />
                </div>
                <p className="text-sm font-semibold text-gray-800">Total Donations</p>
              </div>
              {loading ? (
                <Skeleton className="h-8 w-16 mb-2" />
              ) : (
                <div className="text-4xl font-bold" style={{ color: '#7C3AED' }}>{stats?.totalDonations}</div>
              )}
            </div>
          </div>
        </Card>

        {/* Banner Management */}
        <Card className="mb-8 shadow-lg bg-white border border-gray-200">
          <CardHeader className="border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-600 rounded-lg">
                  <Image className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-gray-900">Hero Banner Management</CardTitle>
                  <CardDescription>Edit homepage hero banner content and image</CardDescription>
                </div>
              </div>
              <Button
                onClick={() => editingBanner ? handleSaveBanner() : setEditingBanner(true)}
                className={editingBanner ? "bg-green-600 hover:bg-green-700" : "bg-gray-800 hover:bg-gray-900"}
              >
                {editingBanner ? (
                  <><Save className="h-4 w-4 mr-2" /> Save Banner</>
                ) : (
                  <><Edit className="h-4 w-4 mr-2" /> Edit Banner</>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {editingBanner ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Main Title</Label>
                    <Input
                      id="title"
                      value={bannerData.title}
                      onChange={(e) => setBannerData({...bannerData, title: e.target.value})}
                      className="font-semibold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input
                      id="imageUrl"
                      value={bannerData.imageUrl}
                      onChange={(e) => setBannerData({...bannerData, imageUrl: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Textarea
                    id="subtitle"
                    value={bannerData.subtitle}
                    onChange={(e) => setBannerData({...bannerData, subtitle: e.target.value})}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="primaryBtn">Primary Button Text</Label>
                    <Input
                      id="primaryBtn"
                      value={bannerData.primaryButtonText}
                      onChange={(e) => setBannerData({...bannerData, primaryButtonText: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondaryBtn">Secondary Button Text</Label>
                    <Input
                      id="secondaryBtn"
                      value={bannerData.secondaryButtonText}
                      onChange={(e) => setBannerData({...bannerData, secondaryButtonText: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Title</p>
                    <p className="text-lg font-bold text-gray-900">{bannerData.title}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Subtitle</p>
                    <p className="text-gray-700">{bannerData.subtitle}</p>
                  </div>
                  <div className="flex gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-600">Primary Button</p>
                      <Badge className="bg-green-600 text-white">{bannerData.primaryButtonText}</Badge>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-600">Secondary Button</p>
                      <Badge variant="outline">{bannerData.secondaryButtonText}</Badge>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border-2 border-gray-200 shadow-md">
                  <img 
                    src={bannerData.imageUrl} 
                    alt="Banner Preview" 
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analytics snapshot */}
        <Card className="mb-8 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">Platform Pulse</CardTitle>
            <CardDescription className="text-gray-600 font-medium">Live view of the most important signals</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <ChartContainer
                config={{ value: { label: 'Value', color: 'hsl(var(--primary))' } }}
                className="h-64"
              >
                <LineChart data={chartData} margin={{ left: 12, right: 12 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis allowDecimals={false} width={36} tickLine={false} axisLine={false} />
                  <Line type="monotone" dataKey="value" stroke="var(--color-value)" strokeWidth={2} dot />
                  <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
                </LineChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        {/* User Management */}
        <Card className="mb-8 bg-slate-900/50 backdrop-blur-md border border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-slate-100">User Management</CardTitle>
            <CardDescription className="text-slate-400">View and manage platform users</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>
                      <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Issues Management */}
        <Card className="bg-slate-900/50 backdrop-blur-md border border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-slate-100">Issue Management</CardTitle>
            <CardDescription className="text-slate-400">Recent issues reported by users</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : issues.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No issues reported</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issues.map((issue) => (
                    <TableRow key={issue.id}>
                      <TableCell>{issue.category}</TableCell>
                      <TableCell className="max-w-xs truncate">{issue.description}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            issue.status === 'resolved'
                              ? 'default'
                              : issue.status === 'in_progress'
                              ? 'secondary'
                              : 'outline'
                          }
                        >
                          {issue.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(issue.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          Resolve
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
      <FloatingFabMenu isOpen={fabOpen} onOpen={() => setFabOpen(true)} onClose={() => setFabOpen(false)} />
    </Layout>
  );
};


