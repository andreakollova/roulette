import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  bg?: string;
  onClick?: () => void;
  selected?: boolean;
}

export function Card({ children, className = '', bg = '#FFFFFF', onClick, selected }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`rounded-[10px] border p-5 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        background: bg,
        borderColor: selected ? '#123B28' : '#E5E0D7',
        borderWidth: selected ? '2px' : '1px',
      }}
    >
      {children}
    </motion.div>
  );
}
