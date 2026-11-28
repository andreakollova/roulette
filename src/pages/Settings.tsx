import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Trash2 } from 'lucide-react';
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

export function Settings({ settings, onUpdate, onReset, players }: SettingsProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importJson, setImportJson] = useState('');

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

  const handleImport = () => {
    if (importData(importJson)) {
      window.location.reload();
    }
  };

  const handleReset = () => {
    onReset();
    clearAllStorage();
    setShowResetConfirm(false);
  };

  return (
    <div className="px-6 py-8 pb-24">
      <div className="max-w-[400px] mx-auto">
        <h1
          className="font-serif text-[32px] font-semibold mb-6"
          style={{ color: '#172B20' }}
        >
          Nastavenia
        </h1>

        {/* Players */}
        {players && (
          <section className="mb-8">
            <h2 className="text-[12px] font-semibold tracking-label uppercase mb-3" style={{ color: '#777D73' }}>
              Hracky
            </h2>
            <div className="rounded-xl border p-4" style={{ borderColor: '#E5E0D7' }}>
              {players.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3 py-2">
                  <span className="text-[14px] font-medium" style={{ color: '#172B20' }}>
                    Hracka {i + 1}:
                  </span>
                  <span className="text-[14px]" style={{ color: '#777D73' }}>
                    {p.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Gameplay */}
        <section className="mb-8">
          <h2 className="text-[12px] font-semibold tracking-label uppercase mb-3" style={{ color: '#777D73' }}>
            Hra
          </h2>
          <div className="rounded-xl border p-4 space-y-1" style={{ borderColor: '#E5E0D7' }}>
            <Toggle
              label="Vianocne specialy"
              checked={settings.enableSpecialCards}
              onChange={(v) => onUpdate({ enableSpecialCards: v })}
            />
            <Toggle
              label="Neopakovat karticky"
              checked={settings.preventRepeats}
              onChange={(v) => onUpdate({ preventRepeats: v })}
            />
            <Toggle
              label="Automaticky striedat hracky"
              checked={settings.autoAlternate}
              onChange={(v) => onUpdate({ autoAlternate: v })}
            />
            <div className="flex items-center justify-between py-2">
              <span className="text-[15px]" style={{ color: '#172B20' }}>
                Pocet kol
              </span>
              <select
                value={settings.maxRounds ?? 'unlimited'}
                onChange={(e) =>
                  onUpdate({
                    maxRounds: e.target.value === 'unlimited' ? null : parseInt(e.target.value),
                  })
                }
                className="h-9 px-3 rounded-lg border text-[14px] outline-none cursor-pointer"
                style={{ borderColor: '#E5E0D7', color: '#172B20' }}
              >
                <option value="unlimited">Bez limitu</option>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
                <option value="20">20</option>
                <option value="30">30</option>
              </select>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-8">
          <h2 className="text-[12px] font-semibold tracking-label uppercase mb-3" style={{ color: '#777D73' }}>
            Zazitok
          </h2>
          <div className="rounded-xl border p-4 space-y-1" style={{ borderColor: '#E5E0D7' }}>
            <Toggle
              label="Zvuky"
              checked={settings.soundEnabled}
              onChange={(v) => onUpdate({ soundEnabled: v })}
            />
            <Toggle
              label="Vibrovanie"
              checked={settings.hapticsEnabled}
              onChange={(v) => onUpdate({ hapticsEnabled: v })}
            />
            <Toggle
              label="Menej animacii"
              checked={settings.reducedMotion}
              onChange={(v) => onUpdate({ reducedMotion: v })}
            />
          </div>
        </section>

        {/* Privacy */}
        <section className="mb-8">
          <h2 className="text-[12px] font-semibold tracking-label uppercase mb-3" style={{ color: '#777D73' }}>
            Sukromie
          </h2>
          <div className="flex flex-col gap-2">
            <Button
              variant="secondary"
              onClick={handleExport}
              className="w-full"
              icon={<Download size={16} />}
            >
              Exportovat data
            </Button>
            <Button
              variant="secondary"
              onClick={() => setShowImport(true)}
              className="w-full"
              icon={<Upload size={16} />}
            >
              Importovat data
            </Button>
            <Button
              variant="text"
              onClick={() => setShowResetConfirm(true)}
              className="w-full text-[#B51D28]"
              icon={<Trash2 size={16} />}
            >
              Vymazat vsetky data
            </Button>
          </div>
        </section>

        {/* About */}
        <section className="text-center py-6">
          <div className="flex justify-center mb-3">
            <ChristmasTree index={3} size={36} />
          </div>
          <p className="font-script text-[28px]" style={{ color: '#123B28' }}>
            Sexy Roulette
          </p>
          <p className="text-[11px] tracking-label uppercase mt-1" style={{ color: '#C5A46D' }}>
            CHRISTMAS EDITION
          </p>
          <p className="text-[11px] tracking-label uppercase mt-1" style={{ color: '#777D73' }}>
            ADVENT '26 - N&#186; 025
          </p>
          <p
            className="font-serif text-[14px] italic mt-3"
            style={{ color: '#777D73' }}
          >
            &bdquo;Vytvorene s laskou, len pre nas dve.&ldquo;
          </p>
        </section>

        {/* Reset confirm */}
        <Modal open={showResetConfirm} onClose={() => setShowResetConfirm(false)} title="Vymazat data?">
          <p className="text-[14px] mb-4" style={{ color: '#777D73' }}>
            Tymto sa vymazu vsetky nase karticky, oblubene a nastavenia. Tuto akciu nie je mozne vratit spat.
          </p>
          <div className="flex gap-3">
            <Button variant="romantic" onClick={handleReset} className="flex-1">
              Vymazat
            </Button>
            <Button variant="secondary" onClick={() => setShowResetConfirm(false)} className="flex-1">
              Zrusit
            </Button>
          </div>
        </Modal>

        {/* Import modal */}
        <Modal open={showImport} onClose={() => setShowImport(false)} title="Importovat data">
          <textarea
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder="Vloz JSON data..."
            rows={6}
            className="w-full p-3 rounded-lg border text-[13px] outline-none resize-none mb-4"
            style={{ borderColor: '#E5E0D7', color: '#172B20' }}
          />
          <Button variant="primary" onClick={handleImport} disabled={!importJson.trim()} className="w-full">
            Importovat
          </Button>
        </Modal>
      </div>
    </div>
  );
}
