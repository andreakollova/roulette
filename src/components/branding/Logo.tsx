import { motion } from 'framer-motion';

export function Logo({ size = 'large' }: { size?: 'small' | 'medium' | 'large' }) {
  const widths = {
    small: 120,
    medium: 200,
    large: 280,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center flex justify-center"
    >
      <img
        src="/images/logo.png"
        alt="Sexy Roulette"
        width={widths[size]}
        style={{ objectFit: 'contain' }}
      />
    </motion.div>
  );
}
