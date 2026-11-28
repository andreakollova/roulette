import { motion } from 'framer-motion';
import { GameSession } from '../types/game';
import { Logo } from '../components/branding/Logo';
import { ChristmasTrees } from '../components/branding/ChristmasTree';
import { Signature } from '../components/branding/Signature';
import { DecorativeDivider } from '../components/branding/DecorativeDivider';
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
      className="min-h-dvh flex flex-col items-center justify-center px-6 py-12"
      style={{ background: '#FFFFFF' }}
    >
      <div className="w-full max-w-[400px] flex flex-col items-center text-center">
        <Logo size="medium" />

        <div className="my-6">
          <DecorativeDivider />
        </div>

        <h2
          className="font-serif text-[32px] font-semibold mb-4"
          style={{ color: '#172B20' }}
        >
          Just us. Always.
        </h2>

        <ChristmasTrees count={3} size={36} />

        <div className="my-6 space-y-2">
          <p className="text-[14px]" style={{ color: '#777D73' }}>
            Odohrane kola: {session.completedChallenges}
          </p>
        </div>

        <p
          className="font-serif text-[18px] italic leading-relaxed mb-8"
          style={{ color: '#172B20' }}
        >
          &bdquo;Najkrajsie na tejto hre je, ze ju mozem hrat prave s tebou.&ldquo;
        </p>

        <div className="w-full flex flex-col gap-3 mb-6">
          <Button variant="primary" onClick={onPlayAgain} className="w-full">
            Zahrat si znova
          </Button>
          <Button variant="secondary" onClick={onContinue} className="w-full">
            Pokracovat v hre
          </Button>
          <Button variant="text" onClick={onHome}>
            Spat domov
          </Button>
        </div>

        <Signature />
      </div>
    </motion.div>
  );
}
