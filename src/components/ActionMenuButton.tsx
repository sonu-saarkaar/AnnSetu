import React from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';

interface ActionMenuButtonProps {
  onClick: () => void;
}

/**
 * Floating action menu button
 * Positioned above profile section
 * Mobile-first design with premium animations
 */
export const ActionMenuButton: React.FC<ActionMenuButtonProps> = ({ onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className="fixed top-20 right-4 z-30 bg-gradient-to-br from-green-500 to-green-600 
        text-white p-3 rounded-full shadow-lg hover:shadow-xl 
        transition-all duration-200 focus:outline-none focus:ring-2 
        focus:ring-green-400 focus:ring-offset-2"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      aria-label="Open quick actions menu"
    >
      <Menu className="w-6 h-6" />
      
      {/* Pulse animation on first load */}
      <motion.span
        className="absolute inset-0 rounded-full bg-green-500"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />
    </motion.button>
  );
};
