import { motion } from 'framer-motion';
import { Gift, Star, Heart, Repeat, Ticket, Copy, Sparkles, Flower } from 'lucide-react';
import { SpecialCard } from '../../types/game';
import { Button } from '../ui/Button';

const iconMap: Record<string, typeof Gift> = {
  gift: Gift, star: Star, heart: Heart, repeat: Repeat,
  ticket: Ticket, copy: Copy, sparkles: Sparkles, flower: Flower,
};

interface SpecialCardDisplayProps {
  card: SpecialCard;
  onAccept: () => void;
  onSkip: () => void;
}

export function SpecialCardDisplay({ card, onAccept, onSkip }: SpecialCardDisplayProps) {
  const Icon = iconMap[card.icon] || Star;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center"
    >
      {/* Label */}
      <span style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2.5px', color: '#C5A46D', marginBottom: '16px', textAlign: 'center' }}>
        Špeciálna karta
      </span>

      {/* Icon */}
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FAF7F1',
          border: '1.5px solid #E5E0D7',
          marginBottom: '24px',
        }}
      >
        <Icon size={22} strokeWidth={1.5} color="#C5A46D" />
      </div>

      {/* Title */}
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', fontWeight: 600, color: '#172B20', textAlign: 'center', marginBottom: '8px' }}>
        {card.name}
      </h2>

      {/* Description */}
      <p style={{ fontSize: '14px', color: '#999D96', textAlign: 'center', lineHeight: 1.5, marginBottom: '0' }}>
        {card.description}
      </p>

      {/* Actions */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '40px' }}>
        <Button variant="primary" onClick={onAccept} className="w-full">
          Prijať &#9825;
        </Button>
        <button onClick={onSkip} style={{ fontSize: '13px', color: '#B5B0A8', cursor: 'pointer', background: 'none', border: 'none', padding: '12px', fontFamily: "'DM Sans', sans-serif" }}>
          Preskočiť
        </button>
      </div>
    </motion.div>
  );
}
