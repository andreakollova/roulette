import { motion } from 'framer-motion';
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
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-center justify-between px-6 pt-4"
      >
        <span className="text-[9px] font-medium uppercase" style={{ color: '#B5B0A8', letterSpacing: '2px' }}>
          Advent '26
        </span>
        <span className="text-[9px] font-medium uppercase" style={{ color: '#B5B0A8', letterSpacing: '2px' }}>
          N&#186; 025
        </span>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-3"
        >
          <img src="/images/logo.png" alt="Sexy Roulette" className="w-[240px]" style={{ objectFit: 'contain' }} />
        </motion.div>

        {/* Edition */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[9px] font-medium uppercase mb-8"
          style={{ color: '#C5A46D', letterSpacing: '4px' }}
        >
          Christmas Edition
        </motion.p>

        {/* Decorative roulette preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mb-8"
        >
          <MiniRoulette />
        </motion.div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="font-serif text-[16px] italic text-center leading-relaxed mb-1"
          style={{ color: '#172B20' }}
        >
          &bdquo;Dnes nechame trochu rozhodovat nahodu.&ldquo;
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-[12px] text-center mb-10"
          style={{ color: '#999D96' }}
        >
          A little game. Just for the two of us.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="w-full max-w-[280px] flex flex-col items-center gap-4"
        >
          <Button variant="primary" onClick={onStart} className="w-full">
            Podme sa hrat
          </Button>
          <button
            onClick={onHowToPlay}
            className="text-[12px] cursor-pointer"
            style={{ color: '#999D96' }}
          >
            Ako sa hra?
          </button>
        </motion.div>
      </div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="flex flex-col items-center pb-8 pt-4"
      >
        <ChristmasTrees count={3} size={28} />
        <p className="font-script text-[16px] mt-3" style={{ color: '#B51D28' }}>
          S laskou, tvoja skriatkyna &#9825;
        </p>
      </motion.div>
    </motion.div>
  );
}

/* Mini decorative roulette for homepage */
function MiniRoulette() {
  const SIZE = 160;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const R = SIZE / 2 - 6;
  const segments = 6;
  const anglePerSeg = 360 / segments;

  const colors = ['#B51D28', '#FAF7F1', '#B51D28', '#FAF7F1', '#B51D28', '#FAF7F1'];

  function segPath(i: number) {
    const s = ((i * anglePerSeg - 90) * Math.PI) / 180;
    const e = (((i + 1) * anglePerSeg - 90) * Math.PI) / 180;
    const x1 = CX + R * Math.cos(s);
    const y1 = CY + R * Math.sin(s);
    const x2 = CX + R * Math.cos(e);
    const y2 = CY + R * Math.sin(e);
    return `M ${CX} ${CY} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`;
  }

  return (
    <div className="relative">
      {/* Pointer */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
        <svg width="14" height="18" viewBox="0 0 14 18">
          <path d="M7 18L1 3C0.5 1.5 2 0 3.5 0H10.5C12 0 13.5 1.5 13 3L7 18Z" fill="#C5A46D" />
        </svg>
      </div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <circle cx={CX} cy={CY} r={R + 3} fill="none" stroke="#123B28" strokeWidth="2" />
          <circle cx={CX} cy={CY} r={R + 0.5} fill="none" stroke="#C5A46D" strokeWidth="0.5" opacity="0.4" />
          {colors.map((c, i) => (
            <g key={i}>
              <path d={segPath(i)} fill={c} stroke={i % 2 === 0 ? '#8F1721' : '#E5E0D7'} strokeWidth="0.3" />
              {/* Heart in segment */}
              {(() => {
                const mid = ((i * anglePerSeg + anglePerSeg / 2 - 90) * Math.PI) / 180;
                const hx = CX + R * 0.55 * Math.cos(mid);
                const hy = CY + R * 0.55 * Math.sin(mid);
                return (
                  <text x={hx} y={hy} textAnchor="middle" dominantBaseline="central" fontSize="10"
                    fill={i % 2 === 0 ? '#FAF7F1' : '#B51D28'} opacity="0.5">
                    &#9829;
                  </text>
                );
              })()}
            </g>
          ))}
          <circle cx={CX} cy={CY} r={22} fill="#FAF7F1" stroke="#C5A46D" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={18} fill="#FFFFFF" />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="central" fontSize="14" fill="#B51D28">&#9829;</text>
        </svg>
      </motion.div>
    </div>
  );
}
