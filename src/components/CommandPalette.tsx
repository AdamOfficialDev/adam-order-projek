import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  Copy,
  CornerDownLeft,
  Cpu,
  Layers,
  MessageSquare,
  Moon,
  Search,
  Sparkles,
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
  WHATSAPP_NUMBER,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onNotify: (title: string, description?: string, code?: string) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  description: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenConsultation,
  onNotify,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'consult',
        group: 'AKSI UTAMA',
        label: 'Buka Brief Konsultasi & WhatsApp',
        shortcut: 'C',
        description: `Terhubung langsung ke WhatsApp Studio (${WHATSAPP_DISPLAY})`,
        icon: <MessageSquare className="h-4 w-4" />,
        action: () => {
          onClose();
          onOpenConsultation({ source: 'Command Palette' });
        },
      },
      {
        id: 'estimator',
        group: 'NAVIGASI MODUL',
        label: 'Buka Kalkulator Biaya & Timeline',
        shortcut: '03',
        description: 'Hitung estimasi investasi modular & DP 50%',
        icon: <Calculator className="h-4 w-4" />,
        action: () => {
          onClose();
          scrollToSection('estimator');
        },
      },
      {
        id: 'roi',
        group: 'NAVIGASI MODUL',
        label: 'Simulasi ROI & Break-Even Website',
        shortcut: '02',
        description: 'Proyeksi pertumbuhan omzet 6 bulan vs chat manual',
        icon: <TrendingUp className="h-4 w-4" />,
        action: () => {
          onClose();
          scrollToSection('roi');
        },
      },
      {
        id: 'portfolio',
        group: 'NAVIGASI MODUL',
        label: 'Lihat Blueprint Karya & Case Study',
        shortcut: '01',
        description: 'Eksplorasi studi kasus F&B, Klinik, Jasa, & B2B',
        icon: <Layers className="h-4 w-4" />,
        action: () => {
          onClose();
          scrollToSection('portfolio');
        },
      },
      {
        id: 'pricing',
        group: 'NAVIGASI MODUL',
        label: 'Bandingkan Paket & Spec Matrix',
        shortcut: '04',
        description: 'Lihat 3 tier paket investasi & hak milik 100%',
        icon: <Sparkles className="h-4 w-4" />,
        action: () => {
          onClose();
          scrollToSection('pricing');
        },
      },
      {
        id: 'theme',
        group: 'KONTROL SISTEM',
        label: theme === 'dark' ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode',
        shortcut: 'T',
        description: 'Ganti kalibrasi tampilan 2-warna Monochrome + Cobalt',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'sound',
        group: 'KONTROL SISTEM',
        label: soundEnabled ? 'Matikan Efek Suara HUD' : 'Aktifkan Efek Suara HUD',
        shortcut: 'M',
        description: 'Toggle synthesized Web Audio micro-feedback',
        icon: soundEnabled ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />,
        action: () => {
          onToggleSound();
          onClose();
        },
      },
      {
        id: 'copy-wa',
        group: 'UTILITAS KONTAK',
        label: 'Salin Nomor WhatsApp Studio',
        description: WHATSAPP_DISPLAY,
        icon: <Copy className="h-4 w-4" />,
        action: () => {
          void navigator.clipboard?.writeText(WHATSAPP_NUMBER);
          hudAudio.playSuccess();
          onNotify('Nomor WhatsApp Disalin', WHATSAPP_DISPLAY, 'CLIPBOARD // WA');
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'UTILITAS KONTAK',
        label: 'Salin Email Studio',
        description: STUDIO_EMAIL,
        icon: <Copy className="h-4 w-4" />,
        action: () => {
          void navigator.clipboard?.writeText(STUDIO_EMAIL);
          hudAudio.playSuccess();
          onNotify('Email Studio Disalin', STUDIO_EMAIL, 'CLIPBOARD // MAIL');
          onClose();
        },
      },
    ],
    [onClose, onNotify, onOpenConsultation, onToggleSound, onToggleTheme, soundEnabled, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        hudAudio.playClick();
        filtered[selectedIndex].action();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filtered, isOpen, onClose, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="hud-panel hud-reticle animate-panel-enter w-full max-w-xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: 'var(--border-primary)' }}
        >
          <Search className="h-4.5 w-4.5 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik perintah: kalkulator, roi, dark mode, konsultasi..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 transition-colors"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Tutup Command Palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <Cpu className="mx-auto h-6 w-6 opacity-50" style={{ color: 'var(--text-muted)' }} />
              <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Perintah tidak ditemukan untuk &ldquo;{query}&rdquo;
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    hudAudio.playClick();
                    item.action();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'transparent',
                    border: isSelected ? '1px solid var(--accent-border)' : '1px solid transparent',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-elevated)',
                        borderColor: isSelected ? 'var(--accent)' : 'var(--border-primary)',
                        color: isSelected ? 'var(--accent-contrast)' : 'var(--accent)',
                      }}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="truncate text-sm font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.label}
                        </span>
                        <span
                          className="font-mono-tech hidden text-[10px] uppercase sm:inline"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {item.group}
                        </span>
                      </div>
                      <p
                        className="truncate text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.shortcut && (
                    <span
                      className="font-mono-tech shrink-0 rounded border px-1.5 py-0.5 text-[10px]"
                      style={{
                        borderColor: 'var(--border-primary)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item.shortcut}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="font-mono-tech flex items-center justify-between border-t px-4 py-2 text-[10px]"
          style={{
            borderColor: 'var(--border-primary)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-muted)',
          }}
        >
          <div className="flex items-center gap-3">
            <span>↑↓ NAVIGASI</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" /> EKSEKUSI
            </span>
          </div>
          <span>ESC TUTUP</span>
        </div>
      </div>
    </div>
  );
};
