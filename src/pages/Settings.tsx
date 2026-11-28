import { useState } from 'react';
import { GameSettings, Player } from '../types/game';
import { Toggle } from '../components/ui/Toggle';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { ChristmasTree } from '../components/branding/ChristmasTree';
import { exportData, importData, clearAllStorage } from '../utils/storage';

interface SettingsProps {
  settings: GameSettings;
  onUpdate: (partial: Partial<GameSettings>) => void;
  onReset: () => void;
  players: Player[] | null;
}

export function Settings({ settings, onUpdate, onReset }: SettingsProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sexy-roulette-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    onReset();
    clearAllStorage();
    setShowResetConfirm(false);
  };

  return (
    <div className="min-h-dvh" style={{ background: '#FEFDFB', padding: '0 24px', paddingTop: 'max(24px, env(safe-area-inset-top, 24px))', paddingBottom: '96px' }}>
      <div className="max-w-[360px] mx-auto">
        <h1 className="font-serif text-[28px] font-semibold text-center mb-8" style={{ color: '#172B20' }}>
          Nastavenia
        </h1>

        {/* Gameplay */}
        <Section title="Hra">
          <Toggle label="Vianočné špeciály" checked={settings.enableSpecialCards} onChange={(v) => onUpdate({ enableSpecialCards: v })} />
          <Toggle label="Neopakovať kartičky" checked={settings.preventRepeats} onChange={(v) => onUpdate({ preventRepeats: v })} />
          <Toggle label="Striedať hráčky" checked={settings.autoAlternate} onChange={(v) => onUpdate({ autoAlternate: v })} />
          <div className="flex items-center justify-between py-2">
            <span className="text-[14px]" style={{ color: '#172B20' }}>Počet kôl</span>
            <select
              value={settings.maxRounds ?? 'unlimited'}
              onChange={(e) => onUpdate({ maxRounds: e.target.value === 'unlimited' ? null : parseInt(e.target.value) })}
              className="h-8 px-3 rounded-lg text-[13px] outline-none cursor-pointer"
              style={{ background: '#FAF9F7', border: '1px solid #EDEBE6', color: '#172B20' }}
            >
              <option value="unlimited">Bez limitu</option>
              {[5, 10, 15, 20, 30].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </Section>

        {/* Experience */}
        <Section title="Zazitok">
          <Toggle label="Zvuky" checked={settings.soundEnabled} onChange={(v) => onUpdate({ soundEnabled: v })} />
          <Toggle label="Vibrovanie" checked={settings.hapticsEnabled} onChange={(v) => onUpdate({ hapticsEnabled: v })} />
          <Toggle label="Menej animácií" checked={settings.reducedMotion} onChange={(v) => onUpdate({ reducedMotion: v })} />
        </Section>

        {/* Data */}
        <Section title="Data">
          <button onClick={handleExport} className="w-full text-left py-2.5 text-[14px] cursor-pointer" style={{ color: '#172B20' }}>
            Exportovať dáta
          </button>
          <button onClick={() => setShowResetConfirm(true)} className="w-full text-left py-2.5 text-[14px] cursor-pointer" style={{ color: '#B51D28' }}>
            Vymazať všetko
          </button>
        </Section>

        {/* About */}
        <div className="text-center pt-8">
          <ChristmasTree index={7} size={32} />
          <p className="font-script text-[20px] mt-3" style={{ color: '#123B28' }}>Sexy Roulette</p>
          <p className="text-[9px] uppercase mt-1" style={{ color: '#C5A46D', letterSpacing: '3px' }}>Christmas Edition</p>
          <p className="text-[11px] italic mt-2" style={{ color: '#B5B0A8' }}>Vytvorené s láskou, len pre nás dve.</p>
        </div>

        <Modal open={showResetConfirm} onClose={() => setShowResetConfirm(false)} title="Vymazat data?">
          <p className="text-[14px] mb-5" style={{ color: '#777D73' }}>
            Týmto sa vymažú všetky kartičky, obľúbené a nastavenia.
          </p>
          <div className="flex gap-3">
            <Button variant="romantic" onClick={handleReset} className="flex-1">Vymazať</Button>
            <Button variant="secondary" onClick={() => setShowResetConfirm(false)} className="flex-1">Zrušiť</Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="text-[10px] font-medium uppercase mb-3" style={{ color: '#B5B0A8', letterSpacing: '2px' }}>{title}</h2>
      <div className="rounded-xl p-4" style={{ background: '#FFFFFF', border: '1px solid #EDEBE6' }}>
        {children}
      </div>
    </div>
  );
}
