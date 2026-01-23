import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Bell, TrendingUp, Award, Heart } from 'lucide-react';

interface Banner {
  id: string;
  title: string;
  description: string;
  type: 'notification' | 'update' | 'achievement' | 'campaign';
  icon: React.ReactNode;
  gradient: string;
}

const banners: Banner[] = [
  {
    id: '1',
    title: '🎉 Welcome to AnnSetu!',
    description: 'Join thousands in fighting food waste. Every donation makes a difference!',
    type: 'notification',
    icon: <Heart className="h-8 w-8" />,
    gradient: 'from-pink-500 via-red-500 to-orange-500'
  },
  {
    id: '2',
    title: '📊 Platform Update',
    description: 'Track your donations in real-time! See where your food reaches and impact lives.',
    type: 'update',
    icon: <TrendingUp className="h-8 w-8" />,
    gradient: 'from-blue-500 via-purple-500 to-pink-500'
  },
  {
    id: '3',
    title: '🏆 Achievement Unlocked!',
    description: 'Earn certificates for every donation. Build your impact portfolio!',
    type: 'achievement',
    icon: <Award className="h-8 w-8" />,
    gradient: 'from-green-500 via-teal-500 to-blue-500'
  },
  {
    id: '4',
    title: '🔔 New Campaign Alert',
    description: 'Help us reach 10,000 meals this month. Your contribution counts!',
    type: 'campaign',
    icon: <Bell className="h-8 w-8" />,
    gradient: 'from-yellow-500 via-orange-500 to-red-500'
  }
];

export const BannerSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
    setIsAutoPlaying(false);
  };

  const currentBanner = banners[currentIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl">
      {/* Banner Content */}
      <div className={`relative bg-white p-8 md:p-12 transition-all duration-500 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg hover:-translate-y-1`}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent rounded-2xl"></div>
        
        <div className="relative z-10 flex items-center gap-6">
          {/* Icon */}
          <div className="hidden md:flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-md">
            <div className="h-10 w-10 text-white">
              {currentBanner.icon}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold mb-3 text-gray-900 animate-in slide-in-from-bottom-4 duration-500">
              {currentBanner.title}
            </h2>
            <p className="text-sm md:text-lg text-gray-600 animate-in slide-in-from-bottom-4 duration-700">
              {currentBanner.description}
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={goToPrevious}
              className="p-3 bg-gray-900 hover:bg-gray-800 rounded-full transition-all duration-200 hover:scale-110 shadow-md"
              aria-label="Previous banner"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>
            <button
              onClick={goToNext}
              className="p-3 bg-gray-900 hover:bg-gray-800 rounded-full transition-all duration-200 hover:scale-110 shadow-md"
              aria-label="Next banner"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-blue-600 shadow-md'
                  : 'w-2 bg-gray-400 hover:bg-gray-500'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden absolute top-1/2 left-2 right-2 transform -translate-y-1/2 flex justify-between z-10">
          <button
            onClick={goToPrevious}
            className="p-2 bg-gray-900 rounded-full shadow-md"
            aria-label="Previous banner"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          <button
            onClick={goToNext}
            className="p-2 bg-gray-900 rounded-full shadow-md"
            aria-label="Next banner"
          >
            <ChevronRight className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-50/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};
