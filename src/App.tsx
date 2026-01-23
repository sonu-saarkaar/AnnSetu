import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Skeleton } from './components/ui/skeleton';

// Lazy load all dashboard components
const AdminLogin = lazy(() => import('./pages/Login').then(m => ({ default: m.AdminLogin })));
const AdminDashboard = lazy(() => import('./pages/dashboards/AdminDashboard/Dashboard').then(m => ({ default: m.AdminDashboard })));
const UserDashboard = lazy(() => import('./pages/dashboards/UserDashboard').then(m => ({ default: m.UserDashboard })));
const DonorDashboard = lazy(() => import('./pages/dashboards/DonorDashboard/Dashboard').then(m => ({ default: m.DonorDashboard })));
const VolunteerDashboard = lazy(() => import('./pages/dashboards/VolunteerDashboard/Dashboard').then(m => ({ default: m.VolunteerDashboard })));
const WarehouseDashboard = lazy(() => import('./pages/dashboards/WarehouseDashboard/Dashboard').then(m => ({ default: m.WarehouseDashboard })));
const ReceiverDashboard = lazy(() => import('./pages/dashboards/ReceiverDashboard/Dashboard').then(m => ({ default: m.ReceiverDashboard })));

// Loading fallback component
const LoadingFallback = () => (
  <div className="w-full h-screen bg-white/50 flex items-center justify-center">
    <div className="space-y-4 w-full max-w-md px-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-8 w-1/2" />
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen" style={{backgroundColor: '#FAF7F2'}}>
      <AuthProvider>
        <Router>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
            {/* Admin Portal */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            {/* User Routes - Protected */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/donor"
              element={
                <ProtectedRoute>
                  <DonorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/donor/dashboard"
              element={
                <ProtectedRoute>
                  <DonorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/volunteer"
              element={
                <ProtectedRoute>
                  <VolunteerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/volunteer/dashboard"
              element={
                <ProtectedRoute>
                  <VolunteerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/warehouse"
              element={
                <ProtectedRoute>
                  <WarehouseDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/warehouse/dashboard"
              element={
                <ProtectedRoute>
                  <WarehouseDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/receiver"
              element={
                <ProtectedRoute>
                  <ReceiverDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/receiver/dashboard"
              element={
                <ProtectedRoute>
                  <ReceiverDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </div>
  );
};

export default App;
