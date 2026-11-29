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
      transition={{ duration: 0.4 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Logo */}
        <img src="/images/logo.png" alt="Sexy Roulette" style={{ width: '220px', objectFit: 'contain', marginBottom: '16px' }} />

        {/* Edition */}
        <p style={{ fontSize: '9px', fontWeight: 500, textTransform: 'uppercase', color: '#C5A46D', letterSpacing: '4px', marginBottom: '32px' }}>
          Christmas Edition
        </p>

        {/* Roulette */}
        <div style={{ marginBottom: '40px' }}>
          <MiniRoulette />
        </div>

        {/* Quote */}
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '17px', fontStyle: 'italic', color: '#172B20', textAlign: 'center', lineHeight: 1.5, marginBottom: '6px' }}>
          &bdquo;Dnes necháme trochu rozhodovať náhodu.&ldquo;
        </p>

        {/* CTA */}
        <div style={{ width: '100%', maxWidth: '280px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginTop: '48px' }}>
          <Button variant="primary" onClick={onStart} className="w-full">
            Poďme sa hrať
          </Button>
          <button onClick={onHowToPlay} style={{ fontSize: '13px', cursor: 'pointer', color: '#999D96', background: 'none', border: 'none', fontFamily: "'DM Sans', sans-serif" }}>
            Ako sa hrá?
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div
        className="flex flex-col items-center"
        style={{ paddingBottom: 'max(32px, calc(env(safe-area-inset-bottom, 0px) + 72px))', paddingTop: '16px' }}
      >
        <ChristmasTrees count={3} size={26} />
        <p style={{ fontFamily: "'Pinyon Script', cursive", fontSize: '16px', color: '#B51D28', marginTop: '12px' }}>
          S láskou, tvoja škriatkyňa &#9825;
        </p>
      </div>
    </motion.div>
  );
}

function MiniRoulette() {
  const SIZE = 150;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const R = SIZE / 2 - 6;
  const segments = 6;
  const anglePerSeg = 360 / segments;
  const colors = ['#B51D28', '#FAF7F1', '#B51D28', '#FAF7F1', '#B51D28', '#FAF7F1'];

  function segPath(i: number) {
    const s = ((i * anglePerSeg - 90) * Math.PI) / 180;
    const e = (((i + 1) * anglePerSeg - 90) * Math.PI) / 180;
    return `M ${CX} ${CY} L ${CX + R * Math.cos(s)} ${CY + R * Math.sin(s)} A ${R} ${R} 0 0 1 ${CX + R * Math.cos(e)} ${CY + R * Math.sin(e)} Z`;
  }

  return (
    <div className="relative">
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
        <svg width="14" height="18" viewBox="0 0 14 18">
          <path d="M7 18L1 3C0.5 1.5 2 0 3.5 0H10.5C12 0 13.5 1.5 13 3L7 18Z" fill="#C5A46D" />
        </svg>
      </div>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <circle cx={CX} cy={CY} r={R + 3} fill="none" stroke="#123B28" strokeWidth="2" />
          <circle cx={CX} cy={CY} r={R + 0.5} fill="none" stroke="#C5A46D" strokeWidth="0.5" opacity="0.4" />
          {colors.map((c, i) => {
            const mid = ((i * anglePerSeg + anglePerSeg / 2 - 90) * Math.PI) / 180;
            const hx = CX + R * 0.55 * Math.cos(mid);
            const hy = CY + R * 0.55 * Math.sin(mid);
            return (
              <g key={i}>
                <path d={segPath(i)} fill={c} stroke={i % 2 === 0 ? '#8F1721' : '#E5E0D7'} strokeWidth="0.3" />
                <text x={hx} y={hy} textAnchor="middle" dominantBaseline="central" fontSize="10"
                  fill={i % 2 === 0 ? '#FAF7F1' : '#B51D28'} opacity="0.5">&#9829;</text>
              </g>
            );
          })}
          <circle cx={CX} cy={CY} r={20} fill="#FAF7F1" stroke="#C5A46D" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={16} fill="#FFFFFF" />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="central" fontSize="13" fill="#B51D28">&#9829;</text>
        </svg>
      </motion.div>
    </div>
  );
}
