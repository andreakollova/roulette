import { motion } from 'framer-motion';
import { GameSession } from '../types/game';
import { ChristmasTrees } from '../components/branding/ChristmasTree';
import { Button } from '../components/ui/Button';

interface GameCompleteProps {
  session: GameSession;
  onPlayAgain: () => void;
  onContinue: () => void;
  onHome: () => void;
}

export function GameComplete({ session, onPlayAgain, onContinue, onHome }: GameCompleteProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-dvh flex flex-col items-center justify-center px-8"
      style={{ background: '#FEFDFB' }}
    >
      <div className="w-full max-w-[320px] flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <ChristmasTrees count={3} size={36} />
        </motion.div>

        <h2 className="font-serif text-[28px] font-semibold mt-6 mb-2" style={{ color: '#172B20' }}>
          Just us. Always.
        </h2>

        <p className="text-[13px] mb-2" style={{ color: '#999D96' }}>
          {session.completedChallenges} splnenych vyziev
        </p>

        <p className="font-serif text-[15px] italic leading-relaxed mt-4 mb-10" style={{ color: '#172B20' }}>
          &bdquo;Najkrajsie na tejto hre je, ze ju mozem hrat prave s tebou.&ldquo;
        </p>

        <div className="w-full flex flex-col gap-3">
          <Button variant="primary" onClick={onPlayAgain} className="w-full">
            Zahrat si znova
          </Button>
          <Button variant="secondary" onClick={onContinue} className="w-full">
            Pokracovat v hre
          </Button>
          <button onClick={onHome} className="text-[12px] mt-2 cursor-pointer" style={{ color: '#999D96' }}>
            Spat domov
          </button>
        </div>

        <p className="font-script text-[15px] mt-8" style={{ color: '#B51D28' }}>
          S laskou, tvoja skriatkyna &#9825;
        </p>
      </div>
    </motion.div>
  );
}
