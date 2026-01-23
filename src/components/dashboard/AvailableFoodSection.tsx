import React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { MapPin, Package, Clock } from 'lucide-react';
import { Donation } from '../../services/api';
import { motion } from 'framer-motion';

interface Props {
  items: Donation[];
  loading?: boolean;
  onRequest?: (id: string) => void;
}

export const AvailableFoodSection: React.FC<Props> = ({ items, loading, onRequest }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.32, 0.72, 0, 1] } }
  };

  return (
    <section className="w-[90%] mx-auto mt-8">
      <h3 className="text-xl font-bold text-gray-900 mb-3">Available Food Near You</h3>

      {loading ? (
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div 
              key={i} 
              className="h-40 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 animate-pulse border border-gray-200"
              variants={item}
            />
          ))}
        </motion.div>
      ) : items.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600"
        >
          <p className="text-gray-600">No nearby food available right now. Please check back later.</p>
        </motion.div>
      ) : (
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {items.map((it) => (
            <motion.div key={it.id} variants={item}>
              <Card className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                <div className="h-36 bg-gray-100 overflow-hidden relative">
                  <img 
                    src={it.imageUrl || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop'} 
                    alt={it.foodType} 
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-900">{it.foodType}</p>
                    <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-lg flex items-center gap-1"><Package className="w-3 h-3" />{it.quantity}</span>
                  </div>
                  <div className="text-sm text-gray-600 flex items-center gap-2">
                    <MapPin className="w-4 h-4 flex-shrink-0" /> {it.pickupLocation}
                  </div>
                  <div className="text-sm text-gray-600 flex items-center gap-2">
                    <Clock className="w-4 h-4 flex-shrink-0" /> {it.expiryTime}
                  </div>
                  {onRequest && (
                    <Button 
                      className="w-full mt-3 bg-slate-900 hover:bg-slate-800 shadow-sm" 
                      onClick={() => onRequest(it.id)}
                    >
                      Request This Food
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
};
