import React from 'react';
import {
  ArrowUpRight,
  Command,
  Copy,
  Cpu,
  Mail,
  MessageSquare,
  PhoneCall,
  Terminal,
} from 'lucide-react';
import {
  ConsultationPrefill,
  STUDIO_DOMAIN,
  STUDIO_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';

interface FooterSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onOpenCommandPalette: () => void;
  onNotify: (title: string, description?: string, code?: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenConsultation,
  onOpenCommandPalette,
  onNotify,
}) => {
  const handleCopy = (value: string, label: string, code: string) => {
    hudAudio.playSuccess();
    void navigator.clipboard?.writeText(value);
    onNotify(`${label} Disalin`, value, code);
  };

  return (
    <>
      <footer
        className="border-t pt-16 pb-12"
        style={{
          borderColor: 'var(--border-primary)',
          backgroundColor: 'var(--bg-page)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* High-Tech Final CTA Terminal Banner */}
          <div className="hud-accent-panel hud-reticle relative overflow-hidden rounded-2xl p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      border: '1px solid var(--accent-border)',
                    }}
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    READY FOR DEPLOYMENT // SLOT MINGGU INI TERBUKA
                  </span>
                </div>
                <h2
                  className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Siap Mengubah Pengunjung Menjadi Pelanggan Terukur?
                </h2>
                <p
                  className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Diskusikan kebutuhan website UMKM Anda langsung bersama tim Adam Dev Studio.
                  Dapatkan audit struktur halaman & estimasi transparan tanpa biaya komitmen.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4">
                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    onOpenConsultation({ source: 'Final CTA Banner' });
                  }}
                  className="btn-tech-primary w-full rounded-xl px-5 py-3.5 text-sm"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Mulai Konsultasi Gratis</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => hudAudio.playClick()}
                  className="btn-tech-outline w-full rounded-xl px-5 py-3 text-sm"
                >
                  <PhoneCall className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <span className="font-mono-tech text-xs">{WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer Grid */}
          <div className="mt-14 grid gap-10 border-b pb-12 sm:grid-cols-2 lg:grid-cols-12" style={{ borderColor: 'var(--border-primary)' }}>
            {/* Studio Col */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                >
                  <Cpu className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-base font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    ADAM DEV STUDIO
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    HIGH-CONVERSION UMKM WEB ENGINEERING
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Partner engineering digital untuk UMKM & perusahaan bertumbuh di Indonesia.
                Fokus pada kecepatan 98+ Lighthouse, arsitektur modern, dan konversi WhatsApp/QRIS.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(WHATSAPP_NUMBER, 'Nomor WhatsApp', 'CLIPBOARD // WA')}
                  className="btn-tech-outline rounded-lg px-3 py-1.5 text-xs"
                >
                  <Copy className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="font-mono-tech">{WHATSAPP_DISPLAY}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(STUDIO_EMAIL, 'Email Studio', 'CLIPBOARD // MAIL')}
                  className="btn-tech-outline rounded-lg px-3 py-1.5 text-xs"
                >
                  <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="font-mono-tech">{STUDIO_EMAIL}</span>
                </button>
              </div>
            </div>

            {/* Navigation Col */}
            <div className="lg:col-span-3">
              <h4
                className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-primary)' }}
              >
                MODUL NAVIGASI
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: '#portfolio', label: '01 / Blueprint Karya' },
                  { href: '#roi', label: '02 / Simulasi ROI' },
                  { href: '#estimator', label: '03 / Kalkulator Biaya' },
                  { href: '#pricing', label: '04 / Paket Investasi' },
                  { href: '#process', label: '05 / Alur Engineering' },
                  { href: '#faq', label: '06 / Pertanyaan Umum' },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => hudAudio.playClick()}
                      className="font-mono-tech text-xs transition-colors hover:underline"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* System Telemetry Col */}
            <div className="lg:col-span-4">
              <h4
                className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-primary)' }}
              >
                TELEMETRI & AKSES CEPAT
              </h4>
              <div className="hud-panel mt-4 rounded-xl p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                    STATUS STUDIO
                  </span>
                  <span className="font-mono-tech inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
                    <span className="pulse-beacon h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    OPERATIONAL
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                    RESPON WHATSAPP
                  </span>
                  <span className="font-mono-tech font-semibold" style={{ color: 'var(--text-primary)' }}>
                    &lt; 15 MENIT
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                    DOMAIN STUDIO
                  </span>
                  <span className="font-mono-tech font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {STUDIO_DOMAIN}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    onOpenCommandPalette();
                  }}
                  className="btn-tech-outline mt-4 w-full rounded-lg py-2 text-xs"
                >
                  <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Buka Command Palette (⌘K)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs sm:flex-row">
            <p className="font-mono-tech" style={{ color: 'var(--text-muted)' }}>
              © {new Date().getFullYear()} ADAM DEV STUDIO — BUILT WITH PRECISION 2-COLOR ARCHITECTURE.
            </p>
            <p className="font-mono-tech" style={{ color: 'var(--text-muted)' }}>
              JAKARTA // REMOTE INDONESIA
            </p>
          </div>
        </div>
      </footer>

      {/* Floating High-Tech Quick Consult Dock */}
      <button
        type="button"
        onClick={() => {
          hudAudio.playClick();
          onOpenConsultation({ source: 'Floating Quick Consult' });
        }}
        className="btn-tech-primary fixed bottom-5 left-5 z-40 rounded-full px-4 py-3 text-xs shadow-2xl sm:bottom-6 sm:left-6"
        aria-label="Konsultasi Cepat WhatsApp"
      >
        <span className="pulse-beacon h-2 w-2 rounded-full bg-white" />
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">Konsultasi Proyek</span>
      </button>
    </>
  );
};
