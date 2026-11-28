import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DecorativeDivider } from '../components/branding/DecorativeDivider';
import { ChristmasTree } from '../components/branding/ChristmasTree';

interface HowToPlayProps {
  onBack: () => void;
}

const steps = [
  { num: '01', title: 'Zadajte vase mena', desc: 'Kazda hracka zada svoje meno alebo prezyvku.' },
  { num: '02', title: 'Vyberte si mod', desc: 'Sweet & Soft, A Little Trouble, After Dark alebo Surprise Me.' },
  { num: '03', title: 'Zapnite kategorie', desc: 'Vyberte si z bozkov, masazi, vyziev, tajomstiev a dalsich.' },
  { num: '04', title: 'Roztocte ruletu', desc: 'Nahoda vyberie kategoriu a vyzvu len pre vas.' },
  { num: '05', title: 'Uzite si to', desc: 'Splnte vyzvu, vymente ju alebo preskocte. Ziadne pravidla, ziadny tlak.' },
];

export function HowToPlay({ onBack }: HowToPlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh px-6 py-8"
      style={{ background: '#FFFFFF' }}
    >
      <div className="max-w-[400px] mx-auto">
        <button onClick={onBack} className="mb-6 p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={22} strokeWidth={1.5} color="#172B20" />
        </button>

        <h1
          className="font-serif text-[36px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          Ako sa hra
        </h1>
        <p className="text-[14px] mb-6" style={{ color: '#777D73' }}>
          Jednoduche pravidla pre vas spolocny vecer.
        </p>

        <DecorativeDivider />

        <div className="mt-6 flex flex-col gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4"
            >
              <span
                className="text-[12px] font-semibold tracking-label mt-1 shrink-0"
                style={{ color: '#C5A46D' }}
              >
                {step.num}
              </span>
              <div>
                <h3
                  className="font-serif text-[18px] font-semibold mb-1"
                  style={{ color: '#172B20' }}
                >
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed" style={{ color: '#777D73' }}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 mb-6">
          <DecorativeDivider />
        </div>

        <div className="text-center">
          <div className="flex justify-center mb-3">
            <ChristmasTree index={5} size={48} />
          </div>
          <p
            className="font-serif text-[16px] italic"
            style={{ color: '#777D73' }}
          >
            &bdquo;Ziadne body. Ziadne prehry. Len my dve.&ldquo;
          </p>
        </div>

        {/* Invite feature */}
        <div className="mt-8 rounded-xl border p-5 text-center" style={{ borderColor: '#E5E0D7', background: '#FAF7F1' }}>
          <img src="/images/kiss.png" alt="" className="w-10 h-auto mx-auto mb-3 opacity-70" />
          <h3 className="font-serif text-[18px] font-semibold mb-2" style={{ color: '#172B20' }}>
            Pozvi ju na hru
          </h3>
          <p className="text-[13px] mb-4" style={{ color: '#777D73' }}>
            Posli jej spravu a pozvi ju na vas spolocny vecer.
          </p>
          <button
            onClick={() => {
              const text = 'Ahoj lasko, mam na teba chut... Pripravila som pre nas malu hru. Prijdes si zahrat? \u2661';
              if (navigator.share) {
                navigator.share({ text }).catch(() => {});
              } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(text).then(() => {
                  alert('Sprava skopirnovana do schranky!');
                }).catch(() => {});
              }
            }}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-lg text-[14px] font-medium cursor-pointer transition-colors"
            style={{ background: '#B51D28', color: 'white' }}
          >
            Poslat pozvanie &#9825;
          </button>
        </div>
      </div>
    </motion.div>
  );
}
