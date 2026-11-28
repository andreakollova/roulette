import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { ChristmasTree } from '../components/branding/ChristmasTree';

interface HowToPlayProps {
  onBack: () => void;
}

const steps = [
  { title: 'Zadaj mena', desc: 'Stacia krstne mena alebo prezyvky.' },
  { title: 'Vyber mod', desc: 'Od nezneho po odvazny - rozhodujete vy.' },
  { title: 'Zapni kategorie', desc: 'Bozky, masaze, vyzvy, tajomstva...' },
  { title: 'Roztoc ruletu', desc: 'Nahoda vyberie vyzvu len pre vas.' },
  { title: 'Uzite si to', desc: 'Splnte, vymente alebo preskocte. Ziadny tlak.' },
];

export function HowToPlay({ onBack }: HowToPlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      <div className="px-5 pt-4">
        <button onClick={onBack} className="p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={20} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center px-8 pt-4 pb-8">
        <h1 className="font-serif text-[28px] font-semibold text-center mb-8" style={{ color: '#172B20' }}>
          Ako sa hra?
        </h1>

        <div className="w-full max-w-[320px] flex flex-col gap-5 mb-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-4"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-semibold"
                style={{ background: '#123B28', color: '#FFFFFF' }}
              >
                {i + 1}
              </div>
              <div>
                <h3 className="text-[15px] font-semibold" style={{ color: '#172B20' }}>{step.title}</h3>
                <p className="text-[13px] mt-0.5 leading-relaxed" style={{ color: '#999D96' }}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <ChristmasTree index={5} size={40} />
        <p className="font-serif text-[14px] italic mt-4 text-center" style={{ color: '#B5B0A8' }}>
          &bdquo;Ziadne body. Ziadne prehry. Len my dve.&ldquo;
        </p>

        {/* Invite */}
        <button
          onClick={() => {
            const text = 'Ahoj lasko, mam na teba chut... Pripravila som pre nas malu hru plnu rozkosse. Termin si vyberas ty. \u2661';
            if (navigator.share) {
              navigator.share({ text }).catch(() => {});
            } else {
              navigator.clipboard?.writeText(text).then(() => alert('Skopirnovane!')).catch(() => {});
            }
          }}
          className="mt-8 flex items-center gap-2 px-6 py-3 rounded-xl cursor-pointer transition-all active:scale-[0.98]"
          style={{ background: '#FFFFFF', border: '1px solid #EDEBE6' }}
        >
          <img src="/images/kiss.png" alt="" className="w-5 h-auto" />
          <span className="text-[13px] font-medium" style={{ color: '#B51D28' }}>Pozvi ju na hru</span>
        </button>
      </div>
    </motion.div>
  );
}
