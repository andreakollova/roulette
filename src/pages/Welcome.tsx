import { motion } from 'framer-motion';
import { Logo } from '../components/branding/Logo';
import { DecorativeDivider } from '../components/branding/DecorativeDivider';
import { Signature } from '../components/branding/Signature';
import { ChristmasTrees } from '../components/branding/ChristmasTree';
import { Button } from '../components/ui/Button';

interface WelcomeProps {
  onStart: () => void;
  onHowToPlay: () => void;
}

export function Welcome({ onStart, onHowToPlay }: WelcomeProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-dvh flex flex-col items-center justify-center px-6 py-12"
      style={{ background: '#FFFFFF' }}
    >
      <div className="w-full max-w-[400px] flex flex-col items-center">
        {/* Top label */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[11px] font-semibold tracking-label uppercase mb-4"
          style={{ color: '#777D73' }}
        >
          ADVENT '26 - N&#186; 025
        </motion.p>

        <DecorativeDivider />

        {/* Logo */}
        <div className="my-6">
          <Logo size="large" />
        </div>

        {/* Edition label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[11px] font-semibold tracking-label uppercase mb-8"
          style={{ color: '#C5A46D' }}
        >
          CHRISTMAS EDITION
        </motion.p>

        {/* Kiss image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mb-6"
        >
          <img
            src="/images/kiss.png"
            alt=""
            className="w-16 h-auto opacity-80"
          />
        </motion.div>

        {/* Christmas trees */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <ChristmasTrees count={3} size={40} />
        </motion.div>

        {/* Personal message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center mb-8"
        >
          <p
            className="font-serif text-[18px] italic mb-3"
            style={{ color: '#172B20' }}
          >
            &bdquo;Dnes nechame trochu rozhodovat nahodu.&ldquo;
          </p>
          <p className="text-[14px] leading-relaxed" style={{ color: '#777D73' }}>
            A little game.
            <br />
            Just for the two of us.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="w-full flex flex-col gap-3 mb-8"
        >
          <Button variant="primary" onClick={onStart} className="w-full">
            Podme sa hrat
          </Button>
          <Button variant="text" onClick={onHowToPlay}>
            Ako sa hra
          </Button>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <Signature />
        </motion.div>
      </div>
    </motion.div>
  );
}
