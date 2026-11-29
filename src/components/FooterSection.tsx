import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Cpu,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ConsultationPrefill,
  STUDIO_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';
import { scrollToSection, scrollToTopSmooth } from '../utils/useLenisScroll';
import { HUD_SPRING, HudReveal, TactileSpotlightCard } from './MotionPrimitives';

interface FooterSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onOpenCommandPalette: () => void;
  onNotify: (title: string, description?: string, code?: string) => void;
}

const FOOTER_LINKS = [
  { label: '01 / Studi Kasus', id: 'portfolio' },
  { label: '02 / Simulasi ROI', id: 'roi' },
  { label: '02B / Kalkulator RAB', id: 'estimator' },
  { label: '03 / Client Portal Tracker', id: 'tracker' },
  { label: '04 / Paket & Matrix', id: 'pricing' },
  { label: '05 / Alur & FAQ', id: 'process' },
];

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenConsultation,
  onOpenCommandPalette,
  onNotify,
}) => {
  const reduced = useReducedMotion();
  const [showFloating, setShowFloating] = useState(false);
  const [copiedField, setCopiedField] = useState<'wa' | 'email' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloating(window.scrollY > 340);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = async (value: string, field: 'wa' | 'email', label: string) => {
    hudAudio.playSuccess();
    triggerHaptic(10);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(`${label} Disalin`, value, 'CLIPBOARD // OK');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`Salin Manual ${label}`, value, 'CLIPBOARD');
    }
  };

  const scrollToTop = () => {
    hudAudio.playClick();
    triggerHaptic(8);
    scrollToTopSmooth();
  };

  const directWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Halo Adam Dev Studio, saya ingin konsultasi pembuatan website UMKM.'
  )}`;

  return (
    <>
      <footer
        className="relative border-t border-[var(--border-primary)] pt-14 sm:pt-20 pb-28 md:pb-12 overflow-x-clip"
        style={{ backgroundColor: 'var(--bg-page)' }}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Final CTA Banner */}
          <HudReveal>
            <TactileSpotlightCard className="surface-card hud-reticle relative overflow-hidden rounded-2xl p-5 sm:p-10 lg:p-14 mb-12 sm:mb-16">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
                <div className="min-w-0 max-w-2xl">
                  <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 mb-4">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] animate-pulse" />
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                      READY TO DEPLOY // SLOT MINGGU INI TERSEDIA
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                    Siap Upgrade Website UMKM Anda ke Standar{' '}
                    <span className="text-[var(--accent)]">High-Converting</span>?
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    Diskusikan target omzet, integrasi QRIS/WhatsApp, dan estimasi timeline proyek Anda
                    langsung bersama tim engineering—gratis tanpa komitmen di awal.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0 w-full lg:w-auto">
                  <motion.button
                    type="button"
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    onClick={() => {
                      hudAudio.playClick();
                      triggerHaptic(12);
                      onOpenConsultation({
                        source: 'Final CTA Banner',
                        notes: 'Ingin konsultasi rancangan website UMKM dan estimasi jadwal pengerjaan.',
                      });
                    }}
                    className="btn-accent inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold min-h-[48px] w-full sm:w-auto whitespace-nowrap"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>Mulai Konsultasi Gratis</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </motion.button>

                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      hudAudio.playClick();
                      triggerHaptic(8);
                    }}
                    className="btn-outline inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold min-h-[48px] w-full sm:w-auto whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>Chat WhatsApp</span>
                  </a>
                </div>
              </div>
            </TactileSpotlightCard>
          </HudReveal>

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-5 min-w-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Cpu className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                      ADAM DEV
                    </span>
                    <span className="rounded border border-[var(--border-primary)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                      STUDIO
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                    UMKM WEB &amp; CONVERSION ENGINEERING
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-md text-sm text-[var(--text-secondary)] leading-relaxed">
                Partner engineering digital untuk UMKM &amp; bisnis bertumbuh di Indonesia. Fokus pada
                kecepatan akses sub-detik, UI/UX presisi, dan alur transaksi otomatis.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>100% Source Code Ownership</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    triggerHaptic(8);
                    onOpenCommandPalette();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors min-h-[36px]"
                >
                  <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Command Menu</span>
                  <kbd className="rounded border border-[var(--border-primary)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                    ⌘K
                  </kbd>
                </button>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-3 min-w-0">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase mb-3">
                Navigasi Arsitektur
              </h3>
              <ul className="space-y-1">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => {
                        hudAudio.playClick();
                        triggerHaptic(8);
                        scrollToSection(link.id);
                      }}
                      className="inline-flex min-h-[38px] items-center font-mono text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-4 min-w-0">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase mb-3">
                Direct Engineering Desk
              </h3>

              <div className="space-y-3">
                {/* WhatsApp Box */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-surface)] p-3">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => hudAudio.playClick()}
                    className="flex items-center gap-3 min-w-0 flex-1 group"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[var(--text-muted)] uppercase">
                        WhatsApp Studio
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate tabular-nums">
                        {WHATSAPP_DISPLAY}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(WHATSAPP_DISPLAY, 'wa', 'Nomor WhatsApp')}
                    aria-label="Salin nomor WhatsApp"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
                  >
                    {copiedField === 'wa' ? (
                      <Check className="h-4 w-4 text-[var(--accent)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Email Box */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-surface)] p-3">
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    onClick={() => hudAudio.playClick()}
                    className="flex items-center gap-3 min-w-0 flex-1 group"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[var(--text-muted)] uppercase">
                        Email Brief
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                        {STUDIO_EMAIL}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(STUDIO_EMAIL, 'email', 'Email Studio')}
                    aria-label="Salin email studio"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-[var(--accent)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[var(--border-primary)] pt-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
              <span>© {new Date().getFullYear()} Adam Dev Studio</span>
              <span className="hidden sm:inline">•</span>
              <span>2-Color System: Monochrome + Electric Cobalt</span>
            </div>

            <motion.button
              type="button"
              whileTap={reduced ? undefined : { scale: 0.97 }}
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors min-h-[38px]"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Quick Consult Button (hidden on mobile because MobileBottomDock handles quick consultation cleanly) */}
      <AnimatePresence>
        {showFloating && (
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 16, scale: 0.94 }}
            transition={HUD_SPRING}
            className="hidden md:block fixed bottom-5 right-5 z-40"
          >
            <motion.button
              type="button"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.96 }}
              onClick={() => {
                hudAudio.playClick();
                triggerHaptic(10);
                onOpenConsultation({
                  source: 'Floating Quick Consult',
                  notes: 'Saya ingin konsultasi cepat mengenai website UMKM.',
                });
              }}
              aria-label="Konsultasi Cepat via WhatsApp"
              className="btn-accent flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-lg min-h-[44px]"
            >
              <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Konsultasi</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
