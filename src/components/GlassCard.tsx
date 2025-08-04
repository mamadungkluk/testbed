import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hover = true, 
  onClick 
}) => {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      onClick={onClick}
      className={`
        backdrop-blur-md bg-white/10 dark:bg-black/20 
        rounded-2xl border border-white/20 dark:border-gray-700/30
        shadow-lg hover:shadow-xl dark:shadow-gray-900/20
        transition-all duration-300 ease-in-out
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;