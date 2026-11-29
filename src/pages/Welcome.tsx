import { motion } from 'framer-motion';
import { ChristmasTrees } from '../components/branding/ChristmasTree';
import { Button } from '../components/ui/Button';

interface WelcomeProps {
  onStart: () => void;
}

export function Welcome({ onStart }: WelcomeProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: '0 24px' }}>
        {/* Logo */}
        <img src="/images/logo.png" alt="Sexy Roulette" style={{ width: '200px', objectFit: 'contain', marginBottom: '10px' }} />

        {/* Edition */}
        <p style={{ fontSize: '9px', fontWeight: 500, textTransform: 'uppercase', color: '#C5A46D', letterSpacing: '4px', marginBottom: '24px' }}>
          Christmas Edition
        </p>

        {/* Roulette - bigger */}
        <div style={{ marginBottom: '28px' }}>
          <MiniRoulette />
        </div>

        {/* Quote */}
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '17px', fontStyle: 'italic', color: '#172B20', textAlign: 'center', lineHeight: 1.5, marginBottom: '24px' }}>
          &bdquo;Dnes necháme trochu rozhodovať náhodu.&ldquo;
        </p>

        {/* CTA */}
        <div style={{ width: '100%', maxWidth: '280px' }}>
          <Button variant="primary" onClick={onStart} className="w-full">
            Poďme sa hrať
          </Button>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 'max(24px, calc(env(safe-area-inset-bottom, 0px) + 64px))', paddingTop: '12px' }}>
        <ChristmasTrees count={3} size={24} />
        <p style={{ fontFamily: "'Pinyon Script', cursive", fontSize: '15px', color: '#B51D28', marginTop: '10px' }}>
          S láskou, tvoja škriatkyňa &#9825;
        </p>
      </div>
    </motion.div>
  );
}

function MiniRoulette() {
  const SIZE = 180;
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
        <svg width="16" height="20" viewBox="0 0 16 20">
          <path d="M8 20L1.5 3.5C1 2 2.5 0.5 4 0.5H12C13.5 0.5 15 2 14.5 3.5L8 20Z" fill="#C5A46D" />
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
                <text x={hx} y={hy} textAnchor="middle" dominantBaseline="central" fontSize="12"
                  fill={i % 2 === 0 ? '#FAF7F1' : '#B51D28'} opacity="0.5">&#9829;</text>
              </g>
            );
          })}
          <circle cx={CX} cy={CY} r={24} fill="#FAF7F1" stroke="#C5A46D" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={20} fill="#FFFFFF" />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="central" fontSize="15" fill="#B51D28">&#9829;</text>
        </svg>
      </motion.div>
    </div>
  );
}
