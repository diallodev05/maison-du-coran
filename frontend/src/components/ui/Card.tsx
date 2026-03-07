import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'elevated';
}

export function Card({ children, onClick, className = '', variant = 'default' }: CardProps) {
  const isClickable = !!onClick;
  const base = 'rounded-card p-5 bg-white/80 backdrop-blur border border-sage/20';
  const elevated = variant === 'elevated' ? 'shadow-card' : 'shadow-soft';

  const content = (
    <div className={`${base} ${elevated} ${className}`}>
      {children}
    </div>
  );

  if (isClickable) {
    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="cursor-pointer touch-manipulation"
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
