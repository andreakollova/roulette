import { motion } from 'framer-motion';
import { GameSession } from '../types/game';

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
      className="min-h-dvh flex flex-col items-center justify-center"
      style={{ background: '#0A0A0A', padding: '0 32px', paddingBottom: '80px' }}
    >
      <div style={{ width: '100%', maxWidth: '320px', textAlign: 'center' }}>
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }} style={{ fontSize: '48px', marginBottom: '24px' }}>
          &#9825;
        </motion.div>

        <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
          Just us. Always.
        </h2>

        <p style={{ fontSize: '14px', color: '#555', marginBottom: '40px' }}>
          {session.completedChallenges} splnených výziev
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <motion.button whileTap={{ scale: 0.96 }} onClick={onPlayAgain} style={{ width: '100%', height: '56px', borderRadius: '28px', border: 'none', background: '#B51D28', color: '#FFFFFF', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans'" }}>
            Zahrať si znova
          </motion.button>
          <motion.button whileTap={{ scale: 0.96 }} onClick={onContinue} style={{ width: '100%', height: '56px', borderRadius: '28px', border: '1px solid #222', background: 'none', color: '#888', fontSize: '16px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans'" }}>
            Pokračovať v hre
          </motion.button>
          <button onClick={onHome} style={{ fontSize: '13px', color: '#444', cursor: 'pointer', background: 'none', border: 'none', padding: '12px', fontFamily: "'DM Sans'" }}>
            Späť domov
          </button>
        </div>
      </div>
    </motion.div>
  );
}
