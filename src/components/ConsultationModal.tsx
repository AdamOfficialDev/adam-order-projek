import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Copy,
  MessageSquare,
  Send,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import {
  ConsultationPrefill,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerCobaltBurst, triggerHaptic } from '../utils/microFx';
import { HUD_EASE, HUD_SPRING } from './MotionPrimitives';

interface ConsultationModalProps {
  isOpen: boolean;
  prefill: ConsultationPrefill | null;
  onClose: () => void;
  onNotify: (message: string, detail?: string, code?: string) => void;
}

const PACKAGE_OPTIONS = [
  'UMKM Launchpad (Rp 3.5jt)',
  'Business Growth Pro (Rp 6.8jt)',
  'Custom Commerce & Web App (Rp 12.5jt+)',
  'Masih Konsultasi / Belum Pasti',
];

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  prefill,
  onClose,
  onNotify,
}) => {
  const reduced = useReducedMotion();
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('F&B / Kuliner');
  const [packageChoice, setPackageChoice] = useState(PACKAGE_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    if (prefill?.packageName) {
      const matched = PACKAGE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefill.packageName!.toLowerCase().split(' ')[0])
      );
      setPackageChoice(matched || prefill.packageName);
    } else {
      setPackageChoice(PACKAGE_OPTIONS[1]);
    }
    setNotes(prefill?.notes ?? '');
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hudAudio.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const compiledBrief = useMemo(() => {
    const lines = [
      'Halo Adam Dev Studio, saya ingin konsultasi pembuatan website UMKM.',
      '',
      `• Nama: ${name.trim() || '-'}`,
      `• Nama Bisnis: ${businessName.trim() || '-'}`,
      `• Kategori Usaha: ${industry}`,
      `• Pilihan Paket: ${packageChoice}`,
    ];
    if (prefill?.estimatedTotal) {
      lines.push(`• Estimasi Kalkulator: ${prefill.estimatedTotal}`);
    }
    if (prefill?.source) {
      lines.push(`• Sumber Brief: ${prefill.source}`);
    }
    lines.push(`• Catatan Kebutuhan: ${notes.trim() || 'Diskusi rekomendasi terbaik.'}`);
    return lines.join('\n');
  }, [name, businessName, industry, packageChoice, prefill, notes]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(compiledBrief);
      hudAudio.playSuccess();
      triggerHaptic(10);
      setCopied(true);
      onNotify('Brief proyek tersalin', 'Siap ditempel ke WhatsApp atau email tim Anda.', 'BRIEF // COPIED');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Gagal menyalin otomatis', 'Silakan salin teks brief secara manual.');
    }
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !businessName.trim()) {
      setErrorMsg('Mohon isi Nama Lengkap dan Nama Bisnis/UMKM Anda terlebih dahulu.');
      hudAudio.playToggle(false);
      triggerHaptic([12, 30, 12]);
      return;
    }

    setErrorMsg('');
    hudAudio.playSuccess();
    triggerCobaltBurst({ x: 0.5, y: 0.65 });
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(compiledBrief)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onNotify('Mengalihkan ke WhatsApp Studio', `Terhubung ke ${WHATSAPP_DISPLAY}`, 'WHATSAPP // READY');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: HUD_EASE }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Terminal Brief Konsultasi Proyek"
          onClick={() => {
            hudAudio.playClick();
            onClose();
          }}
        >
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            transition={HUD_SPRING}
            className="surface-card hud-reticle flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-b-none rounded-t-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-primary)] bg-[var(--bg-elevated)] p-4 sm:px-6 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  <Terminal className="h-3.5 w-3.5 shrink-0" />
                  <span>PROJECT BRIEF TERMINAL</span>
                </div>
                <h3 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">
                  Konsultasi & Blueprint Proyek UMKM
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Terhubung langsung ke WhatsApp Principal Architect ({WHATSAPP_DISPLAY}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  hudAudio.playClick();
                  onClose();
                }}
                aria-label="Tutup terminal konsultasi"
                className="btn-outline inline-flex h-10 w-10 shrink-0 items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <form onSubmit={handleSubmitWhatsApp} className="flex-1 overflow-y-auto p-4 sm:p-6">
              {/* Context Pill if prefilled */}
              {(prefill?.source || prefill?.estimatedTotal) && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                      KONTEKS TERKUNCI // {prefill.source ?? 'STUDIO'}
                    </p>
                    {prefill.estimatedTotal && (
                      <p className="mt-0.5 truncate text-xs font-bold text-[var(--text-primary)]">
                        Estimasi RAB: {prefill.estimatedTotal}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-md border border-[var(--accent-border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                    AUTO-ATTACHED
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Nama Lengkap <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Misal: Budi Santoso"
                    className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-business"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Nama Bisnis / UMKM <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="brief-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Misal: Kopi Nusantara"
                    className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-industry"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Kategori Usaha
                  </label>
                  <select
                    id="brief-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  >
                    <option value="F&B / Kuliner">F&B / Kuliner</option>
                    <option value="Klinik / Kesehatan / Kecantikan">Klinik / Kesehatan / Kecantikan</option>
                    <option value="Retail / Fashion / E-Commerce">Retail / Fashion / E-Commerce</option>
                    <option value="Jasa Profesional / Arsitektur">Jasa Profesional / Arsitektur</option>
                    <option value="B2B / Logistik / Manufaktur">B2B / Logistik / Manufaktur</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-package"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Acuan Paket / Budget
                  </label>
                  <select
                    id="brief-package"
                    value={packageChoice}
                    onChange={(e) => setPackageChoice(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  >
                    {PACKAGE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {!PACKAGE_OPTIONS.includes(packageChoice) && (
                      <option value={packageChoice}>{packageChoice}</option>
                    )}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="brief-notes"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Catatan Fitur & Target Bisnis
                </label>
                <textarea
                  id="brief-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ceritakan target utama website Anda (misal: terima order QRIS, booking jadwal, atau katalog B2B)..."
                  className="w-full resize-none rounded-xl border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                />
              </div>

              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={reduced ? undefined : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -4 }}
                    className="mt-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-medium text-[var(--accent)]"
                  >
                    {errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Live WhatsApp Payload Preview */}
              <div className="mt-4 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-elevated)] p-3.5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    PREVIEW PAYLOAD WHATSAPP
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Tersalin' : 'Salin Brief'}
                  </button>
                </div>
                <pre className="max-h-28 overflow-y-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {compiledBrief}
                </pre>
              </div>

              <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>Respon cepat &lt; 15 menit di jam kerja.</span>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="btn-outline inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold"
                  >
                    <Copy className="h-4 w-4 shrink-0" />
                    Salin
                  </button>
                  <motion.button
                    type="submit"
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    className="btn-accent inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    Kirim ke WhatsApp
                    <Send className="h-3.5 w-3.5 shrink-0" />
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
