import React, { useEffect, useState } from 'react';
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

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill: ConsultationPrefill | null;
  onNotify: (title: string, description?: string, code?: string) => void;
}

const PACKAGE_OPTIONS = [
  'UMKM Launchpad (Rp 3,5 jt)',
  'Business Growth Pro (Rp 6,8 jt)',
  'Custom Commerce & Web App (Rp 12,5 jt+)',
  'Konsultasi Kebutuhan Dulu',
];

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  prefill,
  onNotify,
}) => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('F&B / Retail');
  const [packageChoice, setPackageChoice] = useState(PACKAGE_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setCopied(false);
    if (prefill?.packageName) {
      setPackageChoice(prefill.packageName);
    } else {
      setPackageChoice(PACKAGE_OPTIONS[1]);
    }
    const extraParts: string[] = [];
    if (prefill?.source) extraParts.push(`Sumber: ${prefill.source}`);
    if (prefill?.estimatedTotal) extraParts.push(`Estimasi: ${prefill.estimatedTotal}`);
    if (prefill?.notes) extraParts.push(prefill.notes);
    setNotes(extraParts.join('\n'));
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildBriefText = () => {
    return [
      'Halo Adam Dev Studio, saya ingin konsultasi pembuatan website UMKM:',
      '',
      `• Nama: ${name.trim() || '-'}`,
      `• Nama Bisnis / UMKM: ${businessName.trim() || '-'}`,
      `• Bidang Usaha: ${industry}`,
      `• Pilihan Paket / Blueprint: ${packageChoice}`,
      notes.trim() ? `• Catatan & Spesifikasi:\n${notes.trim()}` : '',
      '',
      'Mohon informasi jadwal diskusi & langkah selanjutnya. Terima kasih!',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !businessName.trim()) {
      setError('Mohon isi Nama Anda dan Nama Bisnis terlebih dahulu.');
      hudAudio.playClick();
      return;
    }
    setError('');
    hudAudio.playSuccess();
    const message = encodeURIComponent(buildBriefText());
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onNotify(
      'Brief Terkirim ke WhatsApp',
      `Mengarahkan ke ${WHATSAPP_DISPLAY}`,
      'WA // DISPATCHED'
    );
  };

  const handleCopyBrief = () => {
    hudAudio.playSuccess();
    void navigator.clipboard?.writeText(buildBriefText());
    setCopied(true);
    onNotify(
      'Brief Proyek Disalin',
      'Siap ditempel ke WhatsApp atau email tim Anda.',
      'CLIPBOARD // BRIEF'
    );
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Brief Konsultasi Proyek"
    >
      <div
        className="hud-panel hud-reticle animate-panel-enter max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6"
          style={{ borderColor: 'var(--border-primary)' }}
        >
          <div>
            <div className="flex items-center gap-2">
              <span
                className="font-mono-tech inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                <Terminal className="h-3 w-3" />
                PROJECT BRIEF TERMINAL
              </span>
              {prefill?.source && (
                <span
                  className="font-mono-tech text-[10px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  [{prefill.source}]
                </span>
              )}
            </div>
            <h3
              className="mt-1.5 text-lg font-extrabold tracking-tight sm:text-xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Inisiasi Blueprint Website Anda
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Terhubung langsung ke WhatsApp Architect ({WHATSAPP_DISPLAY}) — respon &lt; 15 menit di jam kerja.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              hudAudio.playClick();
              onClose();
            }}
            className="btn-tech-outline flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            aria-label="Tutup modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSendWhatsApp} className="space-y-4 p-5 sm:p-6">
          {error && (
            <div
              className="rounded-xl border px-3.5 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent)',
                color: 'var(--text-primary)',
              }}
            >
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-name"
                className="font-mono-tech mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Nama Anda *
              </label>
              <input
                id="brief-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="brief-business"
                className="font-mono-tech mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Nama Bisnis / UMKM *
              </label>
              <input
                id="brief-business"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Contoh: Kopi Nusantara"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-industry"
                className="font-mono-tech mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Kategori Usaha
              </label>
              <select
                id="brief-industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                  color: 'var(--text-primary)',
                }}
              >
                <option value="F&B / Retail">F&B / Retail</option>
                <option value="Klinik / Kesehatan / Kecantikan">Klinik / Kesehatan / Kecantikan</option>
                <option value="Jasa Profesional / Konsultan">Jasa Profesional / Konsultan</option>
                <option value="Properti / Arsitektur / Interior">Properti / Arsitektur / Interior</option>
                <option value="B2B / Manufaktur / Logistik">B2B / Manufaktur / Logistik</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="brief-package"
                className="font-mono-tech mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Paket / Estimasi Target
              </label>
              <select
                id="brief-package"
                value={
                  PACKAGE_OPTIONS.includes(packageChoice)
                    ? packageChoice
                    : PACKAGE_OPTIONS[2]
                }
                onChange={(e) => setPackageChoice(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                  color: 'var(--text-primary)',
                }}
              >
                {PACKAGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {prefill?.estimatedTotal && (
            <div
              className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
              }}
            >
              <span className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                ESTIMASI TERKUNCI
              </span>
              <span
                className="font-mono-tech tabular-nums text-sm font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                {prefill.estimatedTotal}
              </span>
            </div>
          )}

          <div>
            <label
              htmlFor="brief-notes"
              className="font-mono-tech mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              Catatan Fitur & Referensi
            </label>
            <textarea
              id="brief-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ceritakan target fitur (misal: katalog QRIS, booking jadwal, atau integrasi WhatsApp)..."
              className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-primary)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>Konsultasi awal 100% gratis, tanpa komitmen mengikat sebelum blueprint disepakati.</span>
          </div>

          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="btn-tech-outline flex-1 rounded-xl px-4 py-3 text-sm"
            >
              {copied ? <Check className="h-4 w-4" style={{ color: 'var(--accent)' }} /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Brief Tersalin' : 'Salin Brief'}</span>
            </button>
            <button
              type="submit"
              className="btn-tech-primary flex-[1.4] rounded-xl px-5 py-3 text-sm"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Kirim ke WhatsApp</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
