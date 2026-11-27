import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Command,
  Cpu,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ConsultationPrefill } from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'portfolio', label: 'Blueprint Karya', code: '01' },
  { id: 'roi', label: 'Simulasi ROI', code: '02' },
  { id: 'estimator', label: 'Kalkulator', code: '03' },
  { id: 'pricing', label: 'Paket', code: '04' },
  { id: 'process', label: 'Arsitektur', code: '05' },
  { id: 'faq', label: 'FAQ', code: '06' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenConsultation,
  onOpenCommandPalette,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const scrollHeight = doc.scrollHeight - window.innerHeight;
      const progress =
        scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
      setScrollProgress(progress);

      const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    hudAudio.playClick();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'var(--bg-glass)',
        borderColor: 'var(--border-primary)',
      }}
    >
      {/* Top Scroll Progress Telemetry Line */}
      <div
        className="h-[2px] w-full"
        style={{ backgroundColor: 'var(--border-primary)' }}
      >
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: 'var(--accent)',
          }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            hudAudio.playClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex min-w-0 shrink items-center gap-2.5 sm:gap-3"
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent)',
            }}
          >
            <Cpu className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className="whitespace-nowrap text-sm font-extrabold tracking-tight sm:text-base"
                style={{ color: 'var(--text-primary)' }}
              >
                ADAM DEV
              </span>
              <span
                className="font-mono-tech hidden rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider xl:inline-block"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                SYS v2.4
              </span>
            </div>
            <span
              className="font-mono-tech flex items-center gap-1.5 truncate text-[10px] tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              <span
                className="pulse-beacon inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span className="truncate">WEB ENGINEERING</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors xl:px-3"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
                }}
              >
                <span className="font-mono-tech hidden text-[10px] opacity-70 xl:inline">
                  {link.code}
                </span>
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls — Clean & Spacious on Mobile 360px */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Command Palette Trigger (Tablet/Desktop) */}
          <button
            type="button"
            onClick={() => {
              hudAudio.playClick();
              onOpenCommandPalette();
            }}
            className="btn-tech-outline hidden h-9 items-center gap-2 rounded-lg px-2.5 text-xs md:inline-flex"
            title="Buka Command Palette (Ctrl+K / Cmd+K)"
          >
            <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              ⌘K
            </span>
          </button>

          {/* HUD Sound Toggle (Visible from sm up, inside drawer on 360px mobile) */}
          <button
            type="button"
            onClick={onToggleSound}
            className="btn-tech-outline hidden h-9 w-9 items-center justify-center rounded-lg sm:flex"
            title={soundEnabled ? 'Matikan Efek Suara HUD' : 'Aktifkan Efek Suara HUD'}
            aria-label={soundEnabled ? 'Matikan Efek Suara HUD' : 'Aktifkan Efek Suara HUD'}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            ) : (
              <VolumeX className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
            )}
          </button>

          {/* Theme Toggle (Always accessible) */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-tech-outline flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs"
            title={theme === 'dark' ? 'Switch ke Light Mode' : 'Switch ke Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch ke Light Mode' : 'Switch ke Dark Mode'}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <span className="font-mono-tech hidden text-[11px] sm:inline lg:hidden xl:inline">
                  LIGHT
                </span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <span className="font-mono-tech hidden text-[11px] sm:inline lg:hidden xl:inline">
                  DARK
                </span>
              </>
            )}
          </button>

          {/* Primary CTA (Tablet/Desktop) */}
          <button
            type="button"
            onClick={() => {
              hudAudio.playClick();
              onOpenConsultation({ source: 'Navbar CTA' });
            }}
            className="btn-tech-primary hidden h-9 whitespace-nowrap rounded-lg px-3.5 text-xs md:inline-flex"
          >
            <span>Konsultasi</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => {
              hudAudio.playClick();
              setMobileOpen((prev) => !prev);
            }}
            className="btn-tech-outline flex h-9 w-9 items-center justify-center rounded-lg lg:hidden"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-3.5 py-4 sm:px-6 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-primary)',
          }}
        >
          <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="flex min-h-[42px] items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold"
                  style={{
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    borderColor: isActive ? 'var(--accent-border)' : 'var(--border-primary)',
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  <span className="font-mono-tech text-[10px] opacity-70">{link.code}</span>
                  <span className="truncate">{link.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="btn-tech-outline min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs sm:hidden"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              ) : (
                <VolumeX className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
              )}
              <span>{soundEnabled ? 'Audio: ON' : 'Audio: MUTE'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                hudAudio.playClick();
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="btn-tech-outline min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs"
            >
              <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span>Command</span>
            </button>

            <button
              type="button"
              onClick={() => {
                hudAudio.playClick();
                setMobileOpen(false);
                onOpenConsultation({ source: 'Mobile Drawer CTA' });
              }}
              className="btn-tech-primary min-h-[42px] w-full rounded-lg px-4 py-2.5 text-xs min-[460px]:w-auto min-[460px]:flex-[1.3]"
            >
              <span>Mulai Konsultasi Proyek</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
