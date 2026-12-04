import { motion } from 'framer-motion';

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
      style={{ background: '#0A0A0A', position: 'relative', overflow: 'hidden' }}
    >
      {/* Animated gradient orbs */}
      <motion.div
        animate={{ x: [0, 60, -40, 20, 0], y: [0, -40, 50, -20, 0], scale: [1, 1.4, 0.7, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '5%', left: '-20%', width: '320px', height: '320px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(181,29,40,0.45) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }}
      />
      <motion.div
        animate={{ x: [0, -50, 30, -20, 0], y: [0, 40, -30, 50, 0], scale: [1, 0.8, 1.3, 0.9, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', bottom: '10%', right: '-20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,144,217,0.35) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }}
      />
      <motion.div
        animate={{ x: [0, 30, -40, 25, 0], y: [0, -25, 35, -30, 0], scale: [0.9, 1.2, 0.8, 1.1, 0.9] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '45%', left: '20%', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(181,29,40,0.2) 0%, transparent 70%)', filter: 'blur(45px)', pointerEvents: 'none' }}
      />

      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: '0 32px', position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <motion.img
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          src="/images/logo.png"
          alt="Sexy Roulette"
          style={{ width: '200px', objectFit: 'contain', marginBottom: '16px', filter: 'invert(1) brightness(2)' }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
          <svg width="10" height="12" viewBox="0 0 14 16" fill="none">
            <path d="M7 1L3 6H5L1 11H4L0 16H14L10 11H13L9 6H11L7 1Z" fill="#FFFFFF" />
          </svg>
          <span style={{ fontSize: '9px', fontWeight: 600, textTransform: 'uppercase', color: '#FFFFFF', letterSpacing: '5px' }}>
            Christmas Edition
          </span>
          <svg width="10" height="12" viewBox="0 0 14 16" fill="none">
            <path d="M7 1L3 6H5L1 11H4L0 16H14L10 11H13L9 6H11L7 1Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Spinning wheel */}
        <motion.div style={{ marginBottom: '48px' }}>
          <MiniRoulette />
        </motion.div>

        {/* Quote */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '15px',
          fontWeight: 400,
          fontStyle: 'italic',
          color: '#FFFFFF',
          textAlign: 'center',
          lineHeight: 1.5,
          marginBottom: '24px',
        }}>
          Dnes necháme trochu rozhodovať náhodu.
        </p>

        {/* CTA */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onStart}
          style={{
            width: '100%',
            maxWidth: '280px',
            height: '56px',
            borderRadius: '28px',
            border: 'none',
            background: '#B51D28',
            color: '#FFFFFF',
            fontSize: '16px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '0.5px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          Poďme sa hrať
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3L9 7L5 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </motion.button>
      </div>

      {/* Bottom */}
      <div style={{ textAlign: 'center', paddingBottom: 'max(24px, calc(env(safe-area-inset-bottom, 0px) + 64px))', paddingTop: '8px' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 400, color: '#555', letterSpacing: '0.5px' }}>
          S láskou, tvoja škriatkyňa &#9825;
        </p>
      </div>
    </motion.div>
  );
}

function MiniRoulette() {
  const SIZE = 160;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const R = SIZE / 2 - 6;
  const segments = 6;
  const anglePerSeg = 360 / segments;
  const colorsA = '#B51D28';
  const colorsB = '#1A1A1A';

  function segPath(i: number) {
    const s = ((i * anglePerSeg - 90) * Math.PI) / 180;
    const e = (((i + 1) * anglePerSeg - 90) * Math.PI) / 180;
    return `M ${CX} ${CY} L ${CX + R * Math.cos(s)} ${CY + R * Math.sin(s)} A ${R} ${R} 0 0 1 ${CX + R * Math.cos(e)} ${CY + R * Math.sin(e)} Z`;
  }

  return (
    <div className="relative">
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
        <svg width="14" height="18" viewBox="0 0 14 18">
          <path d="M7 18L1 3C0.5 1.5 2 0 3.5 0H10.5C12 0 13.5 1.5 13 3L7 18Z" fill="#B51D28" />
        </svg>
      </div>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <circle cx={CX} cy={CY} r={R + 3} fill="none" stroke="#333" strokeWidth="2" />
          {Array.from({ length: segments }).map((_, i) => {
            const mid = ((i * anglePerSeg + anglePerSeg / 2 - 90) * Math.PI) / 180;
            const hx = CX + R * 0.55 * Math.cos(mid);
            const hy = CY + R * 0.55 * Math.sin(mid);
            return (
              <g key={i}>
                <path d={segPath(i)} fill={i % 2 === 0 ? colorsA : colorsB} stroke="#222" strokeWidth="0.5" />
                <text x={hx} y={hy} textAnchor="middle" dominantBaseline="central" fontSize="11"
                  fill={i % 2 === 0 ? '#fff' : '#B51D28'} opacity="0.4">&#9829;</text>
              </g>
            );
          })}
          <circle cx={CX} cy={CY} r={22} fill="#1A1A1A" stroke="#333" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={18} fill="#0A0A0A" />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="central" fontSize="14" fill="#B51D28">&#9829;</text>
        </svg>
      </motion.div>
    </div>
  );
}
