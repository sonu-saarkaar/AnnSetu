import React from 'react';
import { motion } from 'framer-motion';
import { Users, Package, HeartPulse } from 'lucide-react';

interface Stat {
  label: string;
  value: number | string;
  color: string;
  bg: string;
  icon: React.ReactNode;
}

interface StatsSectionProps {
  totalDonations: number;
  activeUsers: number;
  livesImpacted: number;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ totalDonations, activeUsers, livesImpacted }) => {
  const stats: Stat[] = [
    { label: 'Total Donations', value: totalDonations, color: 'text-green-700', bg: 'bg-green-50', icon: <Package className="w-6 h-6 text-green-600" /> },
    { label: 'Active Users', value: activeUsers, color: 'text-blue-700', bg: 'bg-blue-50', icon: <Users className="w-6 h-6 text-blue-600" /> },
    { label: 'Lives Impacted', value: livesImpacted, color: 'text-amber-700', bg: 'bg-amber-50', icon: <HeartPulse className="w-6 h-6 text-amber-600" /> },
  ];

  return (
    <div className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          whileHover={{ y: -4 }}
          className={`rounded-2xl ${s.bg} p-5 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 cursor-default`}
        >
          <div className="flex items-center gap-3">
            <motion.div 
              className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {s.icon}
            </motion.div>
            <div>
              <p className="text-sm text-gray-600">{s.label}</p>
              <motion.p 
                className={`text-2xl font-bold ${s.color}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.1 }}
              >
                {s.value}
              </motion.p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
