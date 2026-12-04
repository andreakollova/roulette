import { motion } from 'framer-motion';
import { RefreshCw, SkipForward, Clock } from 'lucide-react';
import { Challenge, Category } from '../../types/game';

interface ChallengeCardProps {
  challenge: Challenge;
  category: Category | undefined;
  onComplete: () => void;
  onSkip: () => void;
  onReplace: () => void;
  onToggleFavourite: () => void;
  isFavourite: boolean;
  onStartTimer?: () => void;
  playerColor?: string;
}

export function ChallengeCard({
  challenge,
  category,
  onComplete,
  onSkip,
  onReplace,
  playerColor = '#B51D28',
}: ChallengeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center"
    >
      {/* Category */}
      <span style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '3px', color: playerColor, marginBottom: '20px', textAlign: 'center' }}>
        {category?.name || ''}
      </span>

      {/* Image */}
      {challenge.image && (
        <img src={challenge.image} alt="" style={{ width: '220px', height: 'auto', objectFit: 'contain', marginBottom: '24px' }} />
      )}

      {/* Title */}
      {challenge.title && (
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '24px',
          fontWeight: 700,
          color: '#FFFFFF',
          textAlign: 'center',
          lineHeight: 1.35,
          marginBottom: '8px',
        }}>
          {challenge.title}
        </h2>
      )}

      {/* Description */}
      {challenge.description && (
        <p style={{ fontSize: '14px', color: '#888', textAlign: 'center', lineHeight: 1.5, marginBottom: '8px', whiteSpace: 'pre-line' }}>
          {challenge.description}
        </p>
      )}

      {/* Actions */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '40px' }}>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onComplete}
          style={{
            width: '100%', height: '56px', borderRadius: '28px', border: 'none',
            background: playerColor, color: '#FFFFFF', fontSize: '16px', fontWeight: 700,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Splnené
        </motion.button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={onReplace}
            style={{ flex: 1, padding: '14px', borderRadius: '28px', border: '1px solid #222', background: 'none', fontSize: '13px', color: '#888', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: "'DM Sans', sans-serif" }}
          >
            <RefreshCw size={14} strokeWidth={1.5} />
            Ďalšia
          </button>
          <button
            onClick={onSkip}
            style={{ flex: 1, padding: '14px', borderRadius: '28px', border: 'none', background: 'none', fontSize: '13px', color: '#555', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: "'DM Sans', sans-serif" }}
          >
            <SkipForward size={14} strokeWidth={1.5} />
            Preskočiť
          </button>
        </div>
      </div>
    </motion.div>
  );
}
