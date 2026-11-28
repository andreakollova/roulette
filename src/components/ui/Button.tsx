import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'romantic' | 'text';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: Variant;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
}

const baseStyles = 'font-sans inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed select-none';

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[#123B28] text-white active:bg-[#09291B] h-[54px] px-8 rounded-[10px] font-medium text-[15px] tracking-wide shadow-sm',
  secondary:
    'bg-transparent border border-[#123B28] text-[#123B28] active:bg-[#123B28]/5 h-[54px] px-8 rounded-[10px] font-medium text-[15px]',
  romantic:
    'bg-[#B51D28] text-white active:bg-[#8F1721] h-[54px] px-8 rounded-[10px] font-medium text-[15px] shadow-sm',
  text:
    'bg-transparent text-[#777D73] active:text-[#172B20] px-4 py-2.5 text-[14px]',
};

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = '',
  icon,
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.1 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {icon}
      {children}
    </motion.button>
  );
}
