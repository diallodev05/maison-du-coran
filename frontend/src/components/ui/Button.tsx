import { motion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
  fullWidth?: boolean;
  icon?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth,
  icon,
  className = '',
  ...props
}: ButtonProps) {
  const base = 'rounded-card font-body font-medium transition-all active:scale-[0.98] min-h-[44px] flex items-center justify-center gap-2';
  const variants = {
    primary: 'bg-primary text-cream shadow-soft hover:bg-primary/90',
    secondary: 'bg-sage/30 text-primary border border-sage/50',
    ghost: 'bg-transparent text-primary hover:bg-sage/20',
    gold: 'bg-gold text-charcoal shadow-soft hover:bg-gold/90',
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.span whileTap={{ scale: 0.98 }} className={fullWidth ? 'block w-full' : 'inline-block'}>
      <button
        type="button"
        className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {icon}
        {children}
      </button>
    </motion.span>
  );
}
