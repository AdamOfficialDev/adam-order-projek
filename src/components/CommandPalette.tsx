import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Calculator,
  Command,
  Copy,
  Layers,
  MessageSquare,
  Moon,
  Search,
  Sun,
  TrendingUp,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ConsultationPrefill,
  STUDIO_EMAIL,
  WHATSAPP_DISPLAY,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';
import { scrollToSection } from '../utils/useLenisScroll';
import { HUD_EASE, HUD_SPRING } from './MotionPrimitives';

interface CommandPaletteProps {
  isOpen: boolean;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onNotify: (message: string, detail?: string, code?: string) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  theme,
  soundEnabled,
  onClose,
  onToggleTheme,
  onToggleSound,
  onOpenConsultation,
  onNotify,
}) => {
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const navigateTo = useCallback(
    (id: string) => {
      hudAudio.playClick();
      triggerHaptic(8);
      onClose();
      setTimeout(() => scrollToSection(id), 80);
    },
    [onClose]
  );

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'cmd-consult',
        group: 'AKSI UTAMA',
        label: 'Buka Terminal Konsultasi WhatsApp',
        hint: 'Brief Proyek',
        icon: <MessageSquare className="h-4 w-4 text-[var(--accent)]" />,
        run: () => {
          hudAudio.playClick();
          triggerHaptic(10);
          onClose();
          onOpenConsultation({
            source: 'Command Palette (⌘K)',
            notes: 'Ingin berdiskusi langsung mengenai pembuatan website UMKM.',
          });
        },
      },
      {
        id: 'cmd-portfolio',
        group: 'NAVIGASI SEKSI',
        label: '01 // Blueprint Karya & Before/After Slider',
        hint: '#portfolio',
        icon: <Layers className="h-4 w-4" />,
        run: () => navigateTo('portfolio'),
      },
      {
        id: 'cmd-roi',
        group: 'NAVIGASI SEKSI',
        label: '02 // Simulasi ROI & Break-Even Website',
        hint: '#roi',
        icon: <TrendingUp className="h-4 w-4" />,
        run: () => navigateTo('roi'),
      },
      {
        id: 'cmd-estimator',
        group: 'NAVIGASI SEKSI',
        label: '02B // Kalkulator Estimasi Biaya RAB',
        hint: '#estimator',
        icon: <Calculator className="h-4 w-4" />,
        run: () => navigateTo('estimator'),
      },
      {
        id: 'cmd-tracker',
        group: 'NAVIGASI SEKSI',
        label: '03 // Live Client Portal & Project Tracker',
        hint: '#tracker',
        icon: <Activity className="h-4 w-4 text-[var(--accent)]" />,
        run: () => navigateTo('tracker'),
      },
      {
        id: 'cmd-pricing',
        group: 'NAVIGASI SEKSI',
        label: '04 // Paket Harga & Matrix Spesifikasi',
        hint: '#pricing',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => navigateTo('pricing'),
      },
      {
        id: 'cmd-process',
        group: 'NAVIGASI SEKSI',
        label: '05 // Pipeline Eksekusi & Testimoni Klien',
        hint: '#process',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => navigateTo('process'),
      },
      {
        id: 'cmd-faq',
        group: 'NAVIGASI SEKSI',
        label: '06 // Knowledge Base & FAQ',
        hint: '#faq',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => navigateTo('faq'),
      },
      {
        id: 'cmd-theme',
        group: 'SISTEM HUD',
        label: theme === 'dark' ? 'Aktifkan Mode Terang (Light Mode)' : 'Aktifkan Mode Gelap (Dark Mode)',
        hint: 'Tema 2-Warna',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => {
          triggerHaptic(8);
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'cmd-sound',
        group: 'SISTEM HUD',
        label: soundEnabled ? 'Matikan Efek Suara HUD' : 'Nyalakan Efek Suara HUD',
        hint: soundEnabled ? 'ON' : 'OFF',
        icon: soundEnabled ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />,
        run: () => {
          triggerHaptic(8);
          onToggleSound();
          onClose();
        },
      },
      {
        id: 'cmd-copy-wa',
        group: 'KONTAK CEPAT',
        label: `Salin Nomor WhatsApp Studio (${WHATSAPP_DISPLAY})`,
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
            hudAudio.playSuccess();
            triggerHaptic(10);
            onNotify('Nomor WhatsApp tersalin', WHATSAPP_DISPLAY, 'CLIPBOARD // OK');
          } catch {
            onNotify('Nomor WhatsApp Studio', WHATSAPP_DISPLAY);
          }
          onClose();
        },
      },
      {
        id: 'cmd-copy-email',
        group: 'KONTAK CEPAT',
        label: `Salin Email Studio (${STUDIO_EMAIL})`,
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(STUDIO_EMAIL);
            hudAudio.playSuccess();
            triggerHaptic(10);
            onNotify('Email studio tersalin', STUDIO_EMAIL, 'CLIPBOARD // OK');
          } catch {
            onNotify('Email studio', STUDIO_EMAIL);
          }
          onClose();
        },
      },
    ],
    [theme, soundEnabled, onClose, onToggleTheme, onToggleSound, onOpenConsultation, onNotify, navigateTo]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        hudAudio.playClick();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18, ease: HUD_EASE }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-3 pt-[8vh] backdrop-blur-md sm:p-6 sm:pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette Navigasi Cepat"
          onClick={() => {
            hudAudio.playClick();
            onClose();
          }}
        >
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
            transition={HUD_SPRING}
            className="surface-card hud-reticle flex max-h-[82dvh] w-full max-w-xl flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 border-b border-[var(--border-primary)] bg-[var(--bg-elevated)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik perintah, seksi, tracker, atau kalkulator..."
                className="min-w-0 flex-1 bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  hudAudio.playClick();
                  onClose();
                }}
                aria-label="Tutup command palette"
                className="btn-outline inline-flex h-8 w-8 shrink-0 items-center justify-center"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto p-2 sm:p-2.5">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Tidak ada perintah yang cocok dengan &ldquo;{query}&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={item.run}
                        className="relative flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="cmd-active-item"
                            transition={HUD_SPRING}
                            className="absolute inset-0 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)]"
                          />
                        )}
                        <div className="relative z-10 flex min-w-0 items-center gap-3">
                          <span className="shrink-0 text-[var(--text-muted)]">{item.icon}</span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                              {item.label}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                              {item.group}
                            </p>
                          </div>
                        </div>
                        <span className="relative z-10 hidden shrink-0 rounded-md border border-[var(--border-primary)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline-block">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-primary)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-[10px] text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <Command className="h-3 w-3 text-[var(--accent)]" />
                <span>ADAM DEV // COMMAND HUD</span>
              </div>
              <div className="hidden items-center gap-3 sm:flex">
                <span>↑↓ Navigasi</span>
                <span>↵ Jalankan</span>
                <span>ESC Tutup</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
