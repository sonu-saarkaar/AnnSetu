import React, { useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { X, UtensilsCrossed, HandHeart, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BottomActionSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ActionButton {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color: string;
  bgColor: string;
  hoverBgColor: string;
  route: string;
}

/**
 * Modern bottom sheet action menu with swipe gestures
 * Mobile-first design with premium animations
 */
export const BottomActionSheet: React.FC<BottomActionSheetProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  // Lock scroll when bottom sheet is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle keyboard accessibility (ESC to close)
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Handle swipe down to close
  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.y > 100) {
      onClose();
    }
  };

  const actionButtons: ActionButton[] = [
    {
      icon: <UtensilsCrossed className="w-7 h-7" />,
      title: 'Donate Food',
      subtitle: 'Share surplus food',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      hoverBgColor: 'hover:bg-green-100',
      route: '/donor/dashboard',
    },
    {
      icon: <HandHeart className="w-7 h-7" />,
      title: 'Request Food',
      subtitle: 'Get food assistance',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      hoverBgColor: 'hover:bg-blue-100',
      route: '/receiver/dashboard',
    },
    {
      icon: <Truck className="w-7 h-7" />,
      title: 'Join as Volunteer',
      subtitle: 'Help deliver food',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      hoverBgColor: 'hover:bg-orange-100',
      route: '/volunteer/dashboard',
    },
  ];

  const handleActionClick = (route: string) => {
    navigate(route);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ 
              duration: 0.3, 
              ease: [0.32, 0.72, 0, 1] // Custom ease-in-out for premium feel
            }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={handleDragEnd}
            className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-2xl"
            style={{ 
              maxHeight: '60vh',
              minHeight: '40vh',
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bottom-sheet-title"
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-4 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" aria-hidden="true" />
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            {/* Content */}
            <div className="px-6 py-6 overflow-y-auto" style={{ maxHeight: 'calc(60vh - 80px)' }}>
              <h2 
                id="bottom-sheet-title" 
                className="text-2xl font-bold text-gray-900 mb-2"
              >
                Quick Actions
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Choose an action to get started
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                {actionButtons.map((action, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleActionClick(action.route)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl ${action.bgColor} ${action.hoverBgColor} 
                      transition-all duration-200 transform active:scale-[0.98] focus:outline-none focus:ring-2 
                      focus:ring-offset-2 focus:ring-${action.color.split('-')[1]}-400`}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {/* Icon */}
                    <div className={`${action.color} ${action.bgColor} p-3 rounded-xl`}>
                      {action.icon}
                    </div>

                    {/* Text */}
                    <div className="flex-1 text-left">
                      <h3 className="text-base font-semibold text-gray-900">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {action.subtitle}
                      </p>
                    </div>

                    {/* Arrow */}
                    <svg 
                      className="w-5 h-5 text-gray-400" 
                      fill="none" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth="2" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                ))}
              </div>

              {/* Footer hint */}
              <div className="mt-8 text-center">
                <p className="text-xs text-gray-500">
                  Swipe down or tap outside to close
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
