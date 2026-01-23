import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import { Avatar } from '../ui/avatar';

interface LayoutProps {
  children: React.ReactNode;
  onProfileClick?: () => void;
  showHero?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, onProfileClick, showHero = true }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col" style={{backgroundColor: '#FAF7F2'}}>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white backdrop-blur-sm border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white text-lg">🍚</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AnnSetu</h1>
              <p className="text-xs text-gray-600">Fighting food waste, feeding communities</p>
            </div>
          </div>

          {/* Right side - Profile Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onProfileClick || (() => navigate('/'))}
              className="focus:outline-none group"
              aria-label="Profile"
            >
              <Avatar className="w-10 h-10 border-2 border-pink-400/80 shadow-lg group-hover:scale-105 transition-transform">
                <img
                  src="https://api.dicebear.com/7.x/adventurer/svg?seed=AnnSetuUser"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </Avatar>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner with 3D frame (hidden on dashboards if showHero=false) */}
      {showHero && (
      <section className="relative w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.55)] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=80"
          alt="Community kitchen"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-900/70 to-slate-900/80" />
        <div className="container mx-auto px-4">
          <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md shadow-[0_22px_70px_-30px_rgba(0,0,0,0.65)] ring-1 ring-white/10 overflow-hidden">
            <div className="grid md:grid-cols-[2fr,0.95fr] gap-6 items-center px-6 py-6 md:px-10 md:py-8">
              <div className="space-y-3 text-white drop-shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-blue-200/80">Community Impact</p>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">Share surplus food, fulfill requests, and power volunteers in one place.</h2>
                <p className="text-sm md:text-base text-blue-100/90 max-w-2xl">Bridge donors, receivers, and volunteers instantly. Transparent tracking with secure delivery coordination.</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    onClick={() => navigate('/receiver/dashboard')}
                    className="h-11 px-5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-[0_15px_30px_-14px_rgba(59,130,246,0.7)] hover:shadow-[0_18px_36px_-14px_rgba(59,130,246,0.8)] hover:-translate-y-0.5 transition-all duration-200"
                    type="button"
                  >
                    <span className="flex items-center gap-2">
                      Request Food
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Button>
                  <Button
                    onClick={() => navigate('/donor/dashboard')}
                    variant="outline"
                    className="h-11 px-5 rounded-xl border-white/40 text-white hover:text-slate-900 hover:bg-white hover:border-white shadow-[0_15px_30px_-14px_rgba(255,255,255,0.35)] transition-all duration-200"
                    type="button"
                  >
                    <span className="flex items-center gap-2">
                      Donate Food
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-end">
                <div className="relative w-full max-w-[260px] min-h-[180px] rounded-2xl bg-gradient-to-br from-blue-500/25 via-emerald-400/20 to-amber-400/25 border-2 border-white/60 shadow-[0_25px_60px_-28px_rgba(0,0,0,0.65)] ring-2 ring-white/30 overflow-hidden transform perspective-[1200px] rotateY(-4deg) rotateX(2deg)">
                  <img
                    src="https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=900&q=80"
                    alt="Food sharing"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/30 to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.18),transparent_40%),radial-gradient(circle_at_40%_80%,rgba(255,255,255,0.12),transparent_35%)]" />
                  <div className="absolute bottom-4 left-4 rounded-full px-4 py-2 bg-white/95 text-slate-900 text-sm font-semibold shadow-lg border border-white/80">3D Frame</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer (clean, centered) */}
      <footer className="border-t bg-white border-gray-200 mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © 2026 AnnSetu. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900 transition-colors">About</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
