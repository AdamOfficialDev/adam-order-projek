import React, { useCallback, useEffect, useState } from 'react';
import './styles.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { RoiSimulatorSection } from './components/RoiSimulatorSection';
import { CostEstimatorSection } from './components/CostEstimatorSection';
import { PricingSection } from './components/PricingSection';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { FooterSection } from './components/FooterSection';
import { ConsultationModal } from './components/ConsultationModal';
import { CommandPalette } from './components/CommandPalette';
import { ToastContainer, ToastMessage } from './components/ToastContainer';
import { ConsultationPrefill } from './data/agencyData';
import { hudAudio } from './utils/hudAudio';

const THEME_STORAGE_KEY = 'adamdev-theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationPrefill, setConsultationPrefill] =
    useState<ConsultationPrefill | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Synchronize [data-theme] attribute on root <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Synchronize Web Audio HUD engine
  useEffect(() => {
    hudAudio.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const notify = useCallback(
    (title: string, description?: string, code?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, code, variant: 'accent' }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      hudAudio.playToggle(next === 'dark');
      notify(
        next === 'dark' ? 'Dark Mode Aktif' : 'Light Mode Aktif',
        'Kalibrasi 2-warna Monochrome + Electric Cobalt diperbarui.',
        `THEME // ${next.toUpperCase()}`
      );
      return next;
    });
  }, [notify]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      hudAudio.setEnabled(next);
      if (next) hudAudio.playToggle(true);
      notify(
        next ? 'Audio HUD Diaktifkan' : 'Audio HUD Dimatikan',
        next ? 'Synthesized UI feedback aktif.' : 'Mode senyap aktif.',
        `AUDIO // ${next ? 'ON' : 'MUTED'}`
      );
      return next;
    });
  }, [notify]);

  const handleOpenConsultation = useCallback((prefill?: ConsultationPrefill) => {
    setConsultationPrefill(prefill ?? null);
    setConsultationOpen(true);
  }, []);

  // Global keyboard shortcut: Cmd/Ctrl + K for Command Palette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        hudAudio.playClick();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip antialiased">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenConsultation={handleOpenConsultation}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main className="w-full overflow-x-clip">
        <HeroSection
          onOpenConsultation={handleOpenConsultation}
          onNotify={notify}
        />

        <PortfolioSection onOpenConsultation={handleOpenConsultation} />

        <RoiSimulatorSection onOpenConsultation={handleOpenConsultation} />

        <CostEstimatorSection
          onOpenConsultation={handleOpenConsultation}
          onNotify={notify}
        />

        <PricingSection onOpenConsultation={handleOpenConsultation} />

        <ProcessFaqSection onOpenConsultation={handleOpenConsultation} />
      </main>

      <FooterSection
        onOpenConsultation={handleOpenConsultation}
        onOpenCommandPalette={() => setCommandOpen(true)}
        onNotify={notify}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        prefill={consultationPrefill}
        onNotify={notify}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenConsultation={handleOpenConsultation}
        onNotify={notify}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
