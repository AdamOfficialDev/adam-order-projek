import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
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
import { triggerHaptic } from '../utils/microFx';
import {
  HUD_EASE,
  HUD_SPRING,
  HudReveal,
  SpringNumber,
  TactileSpotlightCard,
} from './MotionPrimitives';

interface PricingSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenConsultation,
}) => {
  const reduced = useReducedMotion();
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
      className="w-full border-b py-12 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Care Toggle */}
        <HudReveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
            <div className="min-w-0">
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                <Cpu className="h-3.5 w-3.5 shrink-0" />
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

            {/* Scope Toggle Switch with Shared Layout Pill */}
            <div
              className="flex w-full rounded-xl border p-1 sm:inline-flex sm:w-auto"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-primary)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  hudAudio.playToggle(false);
                  triggerHaptic(8);
                  setIncludeCare(false);
                }}
                className="relative min-h-[40px] flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:px-3.5"
                style={{
                  color: !includeCare ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {!includeCare && (
                  <motion.span
                    layoutId="pricing-care-pill"
                    transition={HUD_SPRING}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      boxShadow: 'var(--shadow-card)',
                    }}
                  />
                )}
                <span className="relative z-10">Setup Standar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  hudAudio.playToggle(true);
                  triggerHaptic(10);
                  setIncludeCare(true);
                }}
                className="relative flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:px-3.5"
                style={{
                  color: includeCare ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                }}
              >
                {includeCare && (
                  <motion.span
                    layoutId="pricing-care-pill"
                    transition={HUD_SPRING}
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
                <ShieldCheck className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">+ Priority Care 1 Thn</span>
              </button>
            </div>
          </div>
        </HudReveal>

        {/* 3 Tier Cards */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const finalPrice = includeCare
              ? tier.setupPrice + tier.careAddonPrice
              : tier.setupPrice;

            return (
              <HudReveal key={tier.id} delay={idx * 0.06} className="flex">
                <TactileSpotlightCard
                  className={`hud-reticle flex w-full min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-7 ${
                    tier.recommended ? 'hud-accent-panel' : 'hud-panel hud-panel-interactive'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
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
                      className="mt-4 text-lg font-extrabold tracking-tight sm:text-xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {tier.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed sm:min-h-[40px]" style={{ color: 'var(--text-secondary)' }}>
                      {tier.tagline}
                    </p>

                    {/* Price Readout with SpringNumber */}
                    <div
                      className="mt-5 border-y py-4"
                      style={{ borderColor: 'var(--border-primary)' }}
                    >
                      <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                        {includeCare ? 'SETUP + PRIORITY CARE 12 BLN' : 'BIAYA SETUP SEKALI BAYAR'}
                      </div>
                      <div
                        className="font-mono-tech tabular-nums mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl"
                        style={{ color: tier.recommended ? 'var(--accent)' : 'var(--text-primary)' }}
                      >
                        <SpringNumber value={finalPrice} formatter={formatRupiah} />
                      </div>
                      <AnimatePresence initial={false}>
                        {includeCare && (
                          <motion.div
                            initial={reduced ? undefined : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? undefined : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: HUD_EASE }}
                            className="font-mono-tech mt-1 text-[11px]"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            Termasuk update bulanan & backup cloud (+{formatRupiah(tier.careAddonPrice)})
                          </motion.div>
                        )}
                      </AnimatePresence>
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

                  <motion.button
                    type="button"
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    onClick={() => {
                      hudAudio.playClick();
                      triggerHaptic(10);
                      onOpenConsultation({
                        source: `Pricing ${tier.name}`,
                        packageName: `${tier.name} (${formatRupiah(tier.setupPrice)})`,
                        estimatedTotal: `${formatRupiah(finalPrice)} (${includeCare ? 'Include Priority Care 1 Thn' : 'Setup Standar'})`,
                        notes: `Saya tertarik dengan paket ${tier.name} (${tier.timeline}).`,
                      });
                    }}
                    className={`mt-7 min-h-[46px] w-full rounded-xl py-3 text-sm ${
                      tier.recommended ? 'btn-tech-primary' : 'btn-tech-outline'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.button>
                </TactileSpotlightCard>
              </HudReveal>
            );
          })}
        </div>

        {/* Expandable Technical Specification Matrix */}
        <div className="mt-8">
          <div className="flex justify-center">
            <motion.button
              type="button"
              whileTap={reduced ? undefined : { scale: 0.98 }}
              onClick={() => {
                hudAudio.playToggle(!showMatrix);
                triggerHaptic(8);
                setShowMatrix((prev) => !prev);
              }}
              aria-expanded={showMatrix}
              className="btn-tech-outline min-h-[42px] w-full rounded-xl px-5 py-2.5 text-xs sm:w-auto"
            >
              <span>
                {showMatrix
                  ? 'Tutup Matrix Perbandingan Spesifikasi'
                  : 'Lihat Matrix Perbandingan Spesifikasi'}
              </span>
              <motion.span
                animate={{ rotate: showMatrix ? 180 : 0 }}
                transition={HUD_SPRING}
                className="inline-flex shrink-0"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </motion.button>
          </div>

          <AnimatePresence initial={false}>
            {showMatrix && (
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: HUD_EASE }}
                className="mt-6 min-w-0"
              >
                <div
                  className="font-mono-tech mb-2 text-right text-[10px] sm:hidden"
                  style={{ color: 'var(--text-muted)' }}
                >
                  GESER TABEL KE SAMPING →
                </div>
                <div className="hud-panel w-full overflow-x-auto rounded-2xl">
                  <table className="w-full min-w-[600px] border-collapse text-left">
                    <thead>
                      <tr
                        className="border-b"
                        style={{
                          borderColor: 'var(--border-primary)',
                          backgroundColor: 'var(--bg-elevated)',
                        }}
                      >
                        <th className="font-mono-tech px-4 py-3.5 text-xs font-bold uppercase sm:px-5" style={{ color: 'var(--text-primary)' }}>
                          Spesifikasi Teknis
                        </th>
                        <th className="font-mono-tech px-3 py-3.5 text-center text-xs font-bold uppercase sm:px-4" style={{ color: 'var(--text-secondary)' }}>
                          Launchpad
                        </th>
                        <th className="font-mono-tech px-3 py-3.5 text-center text-xs font-bold uppercase sm:px-4" style={{ color: 'var(--accent)' }}>
                          Growth Pro
                        </th>
                        <th className="font-mono-tech px-3 py-3.5 text-center text-xs font-bold uppercase sm:px-4" style={{ color: 'var(--text-secondary)' }}>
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
                          <td className="px-4 py-3.5 text-xs font-semibold sm:px-5 sm:text-sm" style={{ color: 'var(--text-primary)' }}>
                            {row.feature}
                          </td>
                          <td className="px-3 py-3.5 text-center sm:px-4">{renderCellValue(row.launchpad)}</td>
                          <td className="px-3 py-3.5 text-center sm:px-4">{renderCellValue(row.growth)}</td>
                          <td className="px-3 py-3.5 text-center sm:px-4">{renderCellValue(row.custom)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
