import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Cpu,
  Minus,
  ShieldCheck,
} from 'lucide-react';
import {
  ConsultationPrefill,
  PRICING_SPEC_MATRIX,
  PRICING_TIERS,
  formatRupiah,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';

interface PricingSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenConsultation,
}) => {
  const [includeCare, setIncludeCare] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);

  const renderCellValue = (val: string | boolean) => {
    if (val === true) {
      return (
        <span
          className="inline-flex h-5 w-5 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent)',
          }}
        >
          <Check className="h-3.5 w-3.5" />
        </span>
      );
    }
    if (val === false) {
      return <Minus className="mx-auto h-4 w-4" style={{ color: 'var(--text-muted)' }} />;
    }
    return (
      <span className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
        {val}
      </span>
    );
  };

  return (
    <section
      id="pricing"
      className="border-b py-16 sm:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Care Toggle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span
              className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
              }}
            >
              <Cpu className="h-3.5 w-3.5" />
              04 // PAKET INVESTASI TRANSPARAN
            </span>
            <h2
              className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Investasi Sekali Bayar, Aset Digital Milik Anda 100%
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Pilih paket sesuai tahap pertumbuhan bisnis Anda. Tersedia opsi{' '}
              <strong style={{ color: 'var(--text-primary)' }}>Priority Care 1 Tahun</strong> untuk
              pemeliharaan berkala, update konten, dan monitoring keamanan.
            </p>
          </div>

          {/* Scope Toggle Switch */}
          <div
            className="inline-flex self-start rounded-xl border p-1"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-primary)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                hudAudio.playToggle(false);
                setIncludeCare(false);
              }}
              className="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: !includeCare ? 'var(--bg-surface)' : 'transparent',
                color: !includeCare ? 'var(--text-primary)' : 'var(--text-secondary)',
                boxShadow: !includeCare ? 'var(--shadow-card)' : 'none',
              }}
            >
              Setup Standar
            </button>
            <button
              type="button"
              onClick={() => {
                hudAudio.playToggle(true);
                setIncludeCare(true);
              }}
              className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: includeCare ? 'var(--accent)' : 'transparent',
                color: includeCare ? 'var(--accent-contrast)' : 'var(--text-secondary)',
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>+ Priority Care 1 Thn</span>
            </button>
          </div>
        </div>

        {/* 3 Tier Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const finalPrice = includeCare
              ? tier.setupPrice + tier.careAddonPrice
              : tier.setupPrice;

            return (
              <div
                key={tier.id}
                className={`hud-reticle flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  tier.recommended ? 'hud-accent-panel' : 'hud-panel hud-panel-interactive'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech rounded px-2 py-0.5 text-[10px] font-bold uppercase"
                      style={{
                        backgroundColor: tier.recommended ? 'var(--accent)' : 'var(--bg-elevated)',
                        color: tier.recommended ? 'var(--accent-contrast)' : 'var(--text-muted)',
                      }}
                    >
                      {tier.code} {tier.recommended ? '// PALING POPULER' : ''}
                    </span>
                    <span
                      className="font-mono-tech text-[11px] font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      {tier.timeline}
                    </span>
                  </div>

                  <h3
                    className="mt-4 text-xl font-extrabold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 min-h-[40px] text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {tier.tagline}
                  </p>

                  {/* Price Readout */}
                  <div
                    className="mt-5 border-y py-4"
                    style={{ borderColor: 'var(--border-primary)' }}
                  >
                    <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                      {includeCare ? 'SETUP + PRIORITY CARE 12 BLN' : 'BIAYA SETUP SEKALI BAYAR'}
                    </div>
                    <div
                      className="font-mono-tech tabular-nums mt-1 text-3xl font-extrabold tracking-tight"
                      style={{ color: tier.recommended ? 'var(--accent)' : 'var(--text-primary)' }}
                    >
                      {formatRupiah(finalPrice)}
                    </div>
                    {includeCare && (
                      <div className="font-mono-tech mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                        Termasuk update bulanan & backup cloud (+{formatRupiah(tier.careAddonPrice)})
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mt-5 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    onOpenConsultation({
                      source: `Pricing ${tier.name}`,
                      packageName: `${tier.name} (${formatRupiah(tier.setupPrice)})`,
                      estimatedTotal: `${formatRupiah(finalPrice)} (${includeCare ? 'Include Priority Care 1 Thn' : 'Setup Standar'})`,
                      notes: `Saya tertarik dengan paket ${tier.name} (${tier.timeline}).`,
                    });
                  }}
                  className={`mt-7 w-full rounded-xl py-3 text-sm ${
                    tier.recommended ? 'btn-tech-primary' : 'btn-tech-outline'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Expandable Technical Specification Matrix */}
        <div className="mt-8">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                hudAudio.playToggle(!showMatrix);
                setShowMatrix((prev) => !prev);
              }}
              className="btn-tech-outline rounded-xl px-5 py-2.5 text-xs"
            >
              <span>
                {showMatrix
                  ? 'Tutup Matrix Perbandingan Spesifikasi'
                  : 'Lihat Matrix Perbandingan Spesifikasi Lengkap'}
              </span>
              {showMatrix ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>

          {showMatrix && (
            <div className="hud-panel animate-panel-enter mt-6 overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr
                    className="border-b"
                    style={{
                      borderColor: 'var(--border-primary)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <th className="font-mono-tech px-5 py-3.5 text-xs font-bold uppercase" style={{ color: 'var(--text-primary)' }}>
                      Spesifikasi Teknis
                    </th>
                    <th className="font-mono-tech px-4 py-3.5 text-center text-xs font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                      Launchpad
                    </th>
                    <th className="font-mono-tech px-4 py-3.5 text-center text-xs font-bold uppercase" style={{ color: 'var(--accent)' }}>
                      Growth Pro
                    </th>
                    <th className="font-mono-tech px-4 py-3.5 text-center text-xs font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                      Custom System
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_SPEC_MATRIX.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className="border-b last:border-b-0"
                      style={{
                        borderColor: 'var(--border-primary)',
                        backgroundColor: idx % 2 === 0 ? 'transparent' : 'var(--bg-elevated)',
                      }}
                    >
                      <td className="px-5 py-3.5 text-xs font-semibold sm:text-sm" style={{ color: 'var(--text-primary)' }}>
                        {row.feature}
                      </td>
                      <td className="px-4 py-3.5 text-center">{renderCellValue(row.launchpad)}</td>
                      <td className="px-4 py-3.5 text-center">{renderCellValue(row.growth)}</td>
                      <td className="px-4 py-3.5 text-center">{renderCellValue(row.custom)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
