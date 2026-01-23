import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, UtensilsCrossed, HandHeart, Truck, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface FloatingFabMenuProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export const FloatingFabMenu: React.FC<FloatingFabMenuProps> = ({ isOpen, onOpen, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const actions = [
    { icon: <UtensilsCrossed className="w-5 h-5" />, label: 'Donate Food', sub: 'Share surplus', color: { bg: 'bg-green-50', text: 'text-green-600' }, route: '/donor/dashboard' },
    { icon: <HandHeart className="w-5 h-5" />, label: 'Request Food', sub: 'Get assistance', color: { bg: 'bg-blue-50', text: 'text-blue-600' }, route: '/receiver/dashboard' },
    { icon: <Truck className="w-5 h-5" />, label: 'Join Volunteer', sub: 'Help deliver', color: { bg: 'bg-amber-50', text: 'text-amber-600' }, route: '/volunteer/dashboard' },
  ];

  const Action = ({ icon, label, sub, color, route }: any) => (
    <motion.button
      onClick={() => { navigate(route); onClose(); }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="w-56 p-3 rounded-2xl bg-white shadow-lg border border-gray-200 flex items-center gap-3 hover:shadow-xl transition-all"
    >
      <div className={`p-3 rounded-xl ${color.bg} ${color.text}`}>{icon}</div>
      <div className="text-left flex-1">
        <p className="text-sm font-semibold text-gray-900">{label}</p>
        <p className="text-xs text-gray-600">{sub}</p>
      </div>
      <div className="text-xs text-gray-400">→</div>
    </motion.button>
  );

  return (
    <>
      {/* FAB Button - more prominent, modern style */}
      <motion.button
        onClick={onOpen}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 via-yellow-400 to-blue-500 text-white shadow-2xl flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-pink-300/40 transition-all border-4 border-white"
        aria-label="Open actions menu"
      >
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <Menu className="w-8 h-8 drop-shadow-lg" />
        </motion.div>
      </motion.button>

      {/* Overlay & Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="fixed bottom-36 left-1/2 -translate-x-1/2 z-50"
            >
              <div className="flex flex-col items-center gap-3">
                {actions.map((action, i) => (
                  <Action 
                    key={i}
                    {...action}
                  />
                ))}
                <motion.button 
                  onClick={onClose}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="mt-2 text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors"
                >
                  <X className="w-3 h-3"/> Close
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
