import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
import { triggerHaptic } from '../utils/microFx';
import { scrollToSection, scrollToTopSmooth } from '../utils/useLenisScroll';
import { HUD_EASE, HUD_SPRING, TopScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'portfolio', label: 'Karya', code: '01' },
  { id: 'roi', label: 'Simulasi ROI', code: '02' },
  { id: 'tracker', label: 'Client Portal', code: '03' },
  { id: 'estimator', label: 'Kalkulator', code: '04' },
  { id: 'pricing', label: 'Paket', code: '05' },
  { id: 'process', label: 'Arsitektur', code: '06' },
  { id: 'faq', label: 'FAQ', code: '07' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenConsultation,
  onOpenCommandPalette,
}) => {
  const reduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Zero-layout-thrash IntersectionObserver for active section highlight
  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    hudAudio.playClick();
    triggerHaptic(8);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'var(--bg-glass)',
        borderColor: 'var(--border-primary)',
      }}
    >
      {/* GPU-Composited Scroll Progress Bar (scaleX) */}
      <TopScrollProgressBar />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            hudAudio.playClick();
            triggerHaptic(8);
            scrollToTopSmooth();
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
                SYS v2.5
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

        {/* Desktop Nav Links with Spring layoutId pill */}
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="relative flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors xl:px-3"
                style={{
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={HUD_SPRING}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      border: '1px solid var(--accent-border)',
                    }}
                  />
                )}
                <span className="font-mono-tech relative z-10 hidden text-[10px] opacity-70 xl:inline">
                  {link.code}
                </span>
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls — Clean & Spacious on Mobile 360px */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => {
              hudAudio.playClick();
              triggerHaptic(8);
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

          {/* HUD Sound Toggle */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8);
              onToggleSound();
            }}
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

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8);
              onToggleTheme();
            }}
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

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => {
              hudAudio.playClick();
              triggerHaptic(10);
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
              triggerHaptic(8);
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

      {/* Mobile & Tablet Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: HUD_EASE }}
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
