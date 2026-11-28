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
      transition={{ duration: 0.5 }}
      className="min-h-dvh flex flex-col items-center justify-center px-5 py-10"
      style={{ background: '#FFFFFF' }}
    >
      <div className="w-full max-w-[380px] flex flex-col items-center">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="flex items-center justify-between w-full mb-5"
        >
          <span
            className="text-[10px] font-semibold tracking-label uppercase"
            style={{ color: '#777D73' }}
          >
            ADVENT '26
          </span>
          <span
            className="text-[10px] font-semibold tracking-label uppercase"
            style={{ color: '#777D73' }}
          >
            KUPON N&#186; 025
          </span>
        </motion.div>

        <DecorativeDivider />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="my-5"
        >
          <Logo size="large" />
        </motion.div>

        {/* Edition label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[10px] font-semibold tracking-label uppercase mb-6"
          style={{ color: '#C5A46D', letterSpacing: '3px' }}
        >
          CHRISTMAS EDITION
        </motion.p>

        {/* Kiss */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mb-5"
        >
          <img src="/images/kiss.png" alt="" className="w-14 h-auto opacity-75" />
        </motion.div>

        {/* Christmas trees */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-7"
        >
          <ChristmasTrees count={3} size={42} />
        </motion.div>

        {/* Personal message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center mb-8"
        >
          <p
            className="font-serif text-[17px] italic leading-relaxed mb-3"
            style={{ color: '#172B20' }}
          >
            &bdquo;Dnes nechame trochu rozhodovat nahodu.&ldquo;
          </p>
          <p className="text-[13px] leading-relaxed" style={{ color: '#777D73' }}>
            A little game.
            <br />
            Just for the two of us.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="w-full flex flex-col gap-3 mb-6"
        >
          <Button variant="primary" onClick={onStart} className="w-full">
            Podme sa hrat
          </Button>
          <Button variant="text" onClick={onHowToPlay}>
            Ako sa hra
          </Button>
        </motion.div>

        {/* Invite */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="w-full mb-4"
        >
          <button
            onClick={() => {
              const text = 'Ahoj lasko, mam na teba chut... Pripravila som pre nas malu hru plnu rozkosse. Termin si vyberas ty. \u2661';
              if (navigator.share) {
                navigator.share({ text }).catch(() => {});
              } else {
                navigator.clipboard?.writeText(text).then(() => {
                  alert('Sprava skopirnovana!');
                }).catch(() => {});
              }
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer transition-colors active:bg-[#FAF7F1]"
            style={{ borderColor: '#E5E0D7', background: '#FEFDFB' }}
          >
            <img src="/images/kiss.png" alt="" className="w-5 h-auto" />
            <span className="text-[13px] font-medium" style={{ color: '#B51D28' }}>
              Pozvi ju na hru
            </span>
          </button>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Signature />
        </motion.div>

        {/* Bottom fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="text-[9px] tracking-label uppercase mt-2"
          style={{ color: '#B5B0A8' }}
        >
          PLATNOST, KYM TRVA SKRIATKYNINA MISIA
        </motion.p>
      </div>
    </motion.div>
  );
}
