import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'Share Food. Spread Hope.',
    subtitle: 'Join a community connecting surplus food to those in need.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Request Meals Nearby',
    subtitle: 'Find available food around you in real time.',
    image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Volunteer. Make Impact.',
    subtitle: 'Help deliver food and create lasting change.',
    image: 'https://images.unsplash.com/photo-1469571486292-846bc9b6f88d?q=80&w=1600&auto=format&fit=crop'
  }
];

export const PremiumBanner: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="w-[90%] mx-auto h-[300px] rounded-3xl overflow-hidden shadow-[0_25px_70px_-20px_rgba(0,0,0,0.3)] relative flex" style={{ perspective: 1000 }}>
      {/* Colorful Side Border */}
      <div className="h-full w-3 md:w-4 bg-gradient-to-b from-pink-500 via-yellow-400 to-blue-500 shadow-lg" />
      <div className="flex-1 relative">
        <div className="absolute inset-0">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={slides[index].id}
              src={slides[index].image}
              alt={slides[index].title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 h-full flex flex-col items-start justify-center px-8 md:px-12 text-white space-y-3">
          <motion.h2
            key={slides[index].title}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="text-3xl md:text-4xl font-extrabold leading-tight drop-shadow-lg"
          >
            {slides[index].title}
          </motion.h2>
          <motion.p
            key={slides[index].subtitle}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
            className="text-base md:text-lg text-white/95 max-w-2xl drop-shadow-md"
          >
            {slides[index].subtitle}
          </motion.p>
        </div>

        {/* Dots Pagination */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-white shadow-lg' : 'w-2 bg-white/60 hover:bg-white/80'}`}
              aria-label={`Go to slide ${i + 1}`}
            />)
          )}
        </div>
      </div>
    </div>
  );
};
