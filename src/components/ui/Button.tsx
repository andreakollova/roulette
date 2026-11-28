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

const styles: Record<Variant, string> = {
  primary:
    'bg-[#123B28] text-white hover:bg-[#09291B] h-[52px] px-8 rounded-lg font-medium text-[15px]',
  secondary:
    'bg-transparent border border-[#123B28] text-[#123B28] hover:bg-[#123B28]/5 h-[52px] px-8 rounded-lg font-medium text-[15px]',
  romantic:
    'bg-[#B51D28] text-white hover:bg-[#8F1721] h-[52px] px-8 rounded-lg font-medium text-[15px]',
  text: 'bg-transparent text-[#777D73] hover:text-[#172B20] px-4 py-2 text-[14px]',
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
      transition={{ duration: 0.12 }}
      onClick={onClick}
      disabled={disabled}
      className={`font-sans inline-flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    >
      {icon}
      {children}
    </motion.button>
  );
}
