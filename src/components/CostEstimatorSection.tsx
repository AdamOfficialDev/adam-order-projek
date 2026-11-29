import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calculator,
  Check,
  Copy,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  ConsultationPrefill,
  ESTIMATOR_ADDONS,
  ESTIMATOR_BASE_PLANS,
  ESTIMATOR_PRESETS,
  formatRupiah,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerCobaltBurst, triggerHaptic } from '../utils/microFx';
import {
  HUD_SPRING,
  HudReveal,
  SpringNumber,
  TactileSpotlightCard,
} from './MotionPrimitives';

interface CostEstimatorSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onNotify: (title: string, description?: string, code?: string) => void;
}

export const CostEstimatorSection: React.FC<CostEstimatorSectionProps> = ({
  onOpenConsultation,
  onNotify,
}) => {
  const reduced = useReducedMotion();
  const [selectedBaseId, setSelectedBaseId] = useState<string>('growth');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['qris', 'analytics']);
  const [expressMode, setExpressMode] = useState<boolean>(false);

  const selectedBase = useMemo(
    () => ESTIMATOR_BASE_PLANS.find((p) => p.id === selectedBaseId) ?? ESTIMATOR_BASE_PLANS[1],
    [selectedBaseId]
  );

  const selectedAddons = useMemo(
    () => ESTIMATOR_ADDONS.filter((a) => selectedAddonIds.includes(a.id)),
    [selectedAddonIds]
  );

  const calculation = useMemo(() => {
    const addonsPrice = selectedAddons.reduce((sum, item) => sum + item.price, 0);
    const addonsDays = selectedAddons.reduce((sum, item) => sum + item.days, 0);
    const subtotal = selectedBase.price + addonsPrice;
    const expressFee = expressMode ? Math.round(subtotal * 0.25) : 0;
    const totalPrice = subtotal + expressFee;
    const dpAmount = Math.round(totalPrice * 0.5);

    const rawDays = selectedBase.days + addonsDays;
    const finalDays = expressMode ? Math.max(4, Math.round(rawDays * 0.65)) : rawDays;

    return {
      addonsPrice,
      expressFee,
      totalPrice,
      dpAmount,
      finalDays,
    };
  }, [expressMode, selectedAddons, selectedBase]);

  const toggleAddon = (id: string) => {
    hudAudio.playToggle(!selectedAddonIds.includes(id));
    triggerHaptic(8);
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (presetId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const preset = ESTIMATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    hudAudio.playSuccess();
    const rect = e.currentTarget.getBoundingClientRect();
    triggerCobaltBurst({
      x: Math.min(0.9, Math.max(0.1, (rect.left + rect.width / 2) / window.innerWidth)),
      y: Math.min(0.85, Math.max(0.15, (rect.top + rect.height / 2) / window.innerHeight)),
    });
    setSelectedBaseId(preset.baseId);
    setSelectedAddonIds(preset.addonIds);
    setExpressMode(preset.express);
    onNotify('Preset Diterapkan', preset.name, 'ESTIMATOR // PRESET');
  };

  const resetAll = () => {
    hudAudio.playClick();
    triggerHaptic(8);
    setSelectedBaseId('launchpad');
    setSelectedAddonIds([]);
    setExpressMode(false);
  };

  const buildRabSummary = () => {
    const addonNames =
      selectedAddons.length > 0
        ? selectedAddons.map((a) => `- ${a.name} (${formatRupiah(a.price)})`).join('\n')
        : '- Tidak ada modul tambahan';

    return [
      'ESTIMASI INVESTASI WEBSITE — ADAM DEV STUDIO',
      `Fondasi: ${selectedBase.name} (${formatRupiah(selectedBase.price)})`,
      'Modul Tambahan:',
      addonNames,
      `Mode Timeline: ${expressMode ? 'Express Priority (-35% waktu)' : 'Standar'}`,
      `Estimasi Total: ${formatRupiah(calculation.totalPrice)}`,
      `DP 50% Awal: ${formatRupiah(calculation.dpAmount)}`,
      `Estimasi Pengerjaan: ±${calculation.finalDays} Hari Kerja`,
    ].join('\n');
  };

  const handleCopyRab = () => {
    hudAudio.playSuccess();
    triggerHaptic(10);
    void navigator.clipboard?.writeText(buildRabSummary());
    onNotify(
      'Ringkasan RAB Disalin',
      `Total ${formatRupiah(calculation.totalPrice)} siap dikirim.`,
      'CLIPBOARD // RAB'
    );
  };

  return (
    <section
      id="estimator"
      className="bg-architect-grid w-full border-b py-12 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-page)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
                <Calculator className="h-3.5 w-3.5 shrink-0" />
                04 // KALKULATOR INVESTASI & TIMELINE MODULAR
              </span>
              <h2
                className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Rakit Spesifikasi & Hitung RAB Secara Real-Time
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Pilih fondasi arsitektur, aktifkan modul yang benar-benar Anda perlukan, dan
                kunci estimasi biaya + nominal DP 50% tanpa biaya tersembunyi.
              </p>
            </div>

            {/* 1-Click Presets */}
            <div className="flex flex-wrap items-center gap-2">
              {ESTIMATOR_PRESETS.map((preset) => (
                <motion.button
                  key={preset.id}
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.96 }}
                  transition={HUD_SPRING}
                  onClick={(e) => applyPreset(preset.id, e)}
                  className="btn-tech-outline min-h-[38px] rounded-lg px-3 py-2 text-xs"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>{preset.name}</span>
                </motion.button>
              ))}
              <button
                type="button"
                onClick={resetAll}
                className="btn-tech-outline flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg px-3 py-2 text-xs"
                title="Reset Pilihan"
                aria-label="Reset Pilihan"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </HudReveal>

        {/* Main Configurator Grid */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Left Configurator */}
          <div className="min-w-0 space-y-8 lg:col-span-8">
            {/* Step 1: Base Plan */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3
                  className="font-mono-tech text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-primary)' }}
                >
                  LANGKAH 01 // FONDASI ARSITEKTUR
                </h3>
                <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  PILIH 1 FONDASI
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                {ESTIMATOR_BASE_PLANS.map((plan) => {
                  const isSelected = plan.id === selectedBaseId;
                  return (
                    <motion.button
                      key={plan.id}
                      type="button"
                      whileTap={reduced ? undefined : { scale: 0.98 }}
                      transition={HUD_SPRING}
                      onClick={() => {
                        hudAudio.playToggle(true);
                        triggerHaptic(8);
                        setSelectedBaseId(plan.id);
                      }}
                      className={`min-w-0 rounded-2xl p-4 text-left transition-all ${
                        isSelected ? 'hud-accent-panel' : 'hud-panel hud-panel-interactive'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono-tech truncate text-[10px] font-semibold uppercase"
                          style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}
                        >
                          {plan.subtitle}
                        </span>
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                          style={{
                            borderColor: isSelected ? 'var(--accent)' : 'var(--border-strong)',
                            backgroundColor: isSelected ? 'var(--accent)' : 'transparent',
                            color: 'var(--accent-contrast)',
                          }}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </span>
                      </div>

                      <div
                        className="mt-2.5 text-sm font-extrabold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {plan.name}
                      </div>

                      <div
                        className="font-mono-tech tabular-nums mt-2 text-lg font-extrabold"
                        style={{ color: 'var(--accent)' }}
                      >
                        {formatRupiah(plan.price)}
                      </div>

                      <p
                        className="mt-2 text-xs leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {plan.description}
                      </p>

                      <div
                        className="font-mono-tech mt-3 border-t pt-2.5 text-[10px]"
                        style={{
                          borderColor: 'var(--border-primary)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        ESTIMASI: ±{plan.days} HARI KERJA
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Addons */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3
                  className="font-mono-tech text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-primary)' }}
                >
                  LANGKAH 02 // MODUL INTEGRASI
                </h3>
                <span className="font-mono-tech text-[11px]" style={{ color: 'var(--accent)' }}>
                  {selectedAddonIds.length} MODUL AKTIF
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const isActive = selectedAddonIds.includes(addon.id);
                  return (
                    <motion.button
                      key={addon.id}
                      type="button"
                      whileTap={reduced ? undefined : { scale: 0.98 }}
                      transition={HUD_SPRING}
                      onClick={() => toggleAddon(addon.id)}
                      className="flex min-w-0 items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-surface)',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-primary)',
                      }}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-mono-tech rounded px-1.5 py-0.5 text-[9px] font-bold"
                            style={{
                              backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-elevated)',
                              color: isActive ? 'var(--accent-contrast)' : 'var(--text-muted)',
                            }}
                          >
                            {addon.category}
                          </span>
                          <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
                            +{addon.days} hari
                          </span>
                        </div>
                        <div
                          className="mt-1.5 text-sm font-bold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {addon.name}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {addon.description}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <div
                          className="font-mono-tech tabular-nums text-xs font-bold"
                          style={{ color: isActive ? 'var(--accent)' : 'var(--text-primary)' }}
                        >
                          +{formatRupiah(addon.price)}
                        </div>
                        <div
                          className="ml-auto mt-2 flex h-5 w-5 items-center justify-center rounded border"
                          style={{
                            borderColor: isActive ? 'var(--accent)' : 'var(--border-strong)',
                            backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                            color: 'var(--accent-contrast)',
                          }}
                        >
                          {isActive && <Check className="h-3 w-3" />}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Express Priority Switch */}
            <div className="hud-panel flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5">
              <div className="flex min-w-0 items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors"
                  style={{
                    backgroundColor: expressMode ? 'var(--accent)' : 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: expressMode ? 'var(--accent-contrast)' : 'var(--accent)',
                  }}
                >
                  <Zap className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                      Express Priority Sprint (-35% Durasi)
                    </span>
                    <span
                      className="font-mono-tech rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      +25% BIAYA
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Alokasi 2 engineer paralel untuk target rilis kampanye mendesak.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={expressMode}
                aria-label="Aktifkan Express Priority Sprint"
                onClick={() => {
                  hudAudio.playToggle(!expressMode);
                  triggerHaptic(10);
                  setExpressMode((prev) => !prev);
                }}
                className="relative inline-flex h-7 w-[52px] shrink-0 cursor-pointer items-center rounded-full border transition-colors"
                style={{
                  backgroundColor: expressMode ? 'var(--accent)' : 'var(--bg-elevated)',
                  borderColor: expressMode ? 'var(--accent)' : 'var(--border-strong)',
                }}
              >
                <motion.span
                  layout
                  transition={HUD_SPRING}
                  className="inline-block h-5 w-5 rounded-full bg-white shadow"
                  style={{
                    x: expressMode ? 26 : 3,
                  }}
                />
              </button>
            </div>
          </div>

          {/* Right Live Telemetry Receipt */}
          <div className="min-w-0 lg:col-span-4">
            <TactileSpotlightCard className="hud-accent-panel hud-reticle rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: 'var(--border-primary)' }}>
                <span className="font-mono-tech text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  RINGKASAN RAB REAL-TIME
                </span>
                <span className="font-mono-tech shrink-0 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  ±<SpringNumber value={calculation.finalDays} formatter={(n) => `${n}`} /> HARI
                </span>
              </div>

              {/* Line Items */}
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {selectedBase.name}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Fondasi Utama
                    </div>
                  </div>
                  <span className="font-mono-tech tabular-nums shrink-0 font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {formatRupiah(selectedBase.price)}
                  </span>
                </div>

                {selectedAddons.map((addon) => (
                  <div key={addon.id} className="flex items-start justify-between gap-2">
                    <span className="min-w-0" style={{ color: 'var(--text-secondary)' }}>+ {addon.name}</span>
                    <span className="font-mono-tech tabular-nums shrink-0" style={{ color: 'var(--text-primary)' }}>
                      {formatRupiah(addon.price)}
                    </span>
                  </div>
                ))}

                {expressMode && (
                  <div className="flex items-start justify-between gap-2">
                    <span style={{ color: 'var(--accent)' }}>+ Express Priority (+25%)</span>
                    <span className="font-mono-tech tabular-nums shrink-0 font-semibold" style={{ color: 'var(--accent)' }}>
                      {formatRupiah(calculation.expressFee)}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Calculation with SpringNumber */}
              <div
                className="mt-5 rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                }}
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  TOTAL ESTIMASI INVESTASI
                </div>
                <div
                  className="font-mono-tech mt-1 text-2xl font-extrabold sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <SpringNumber value={calculation.totalPrice} formatter={formatRupiah} />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t pt-2.5 text-xs" style={{ borderColor: 'var(--border-primary)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>DP 50% Mulai Kerja</span>
                  <span className="font-mono-tech shrink-0 font-bold" style={{ color: 'var(--accent)' }}>
                    <SpringNumber value={calculation.dpAmount} formatter={formatRupiah} />
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 text-xs">
                  <span style={{ color: 'var(--text-secondary)' }}>Pelunasan Siap Tayang</span>
                  <span className="font-mono-tech shrink-0 font-semibold" style={{ color: 'var(--text-primary)' }}>
                    <SpringNumber
                      value={calculation.totalPrice - calculation.dpAmount}
                      formatter={formatRupiah}
                    />
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 space-y-2.5">
                <motion.button
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  transition={HUD_SPRING}
                  onClick={() => {
                    hudAudio.playClick();
                    triggerHaptic(12);
                    onOpenConsultation({
                      source: 'Kalkulator RAB',
                      packageName: selectedBase.name,
                      estimatedTotal: `${formatRupiah(calculation.totalPrice)} (±${calculation.finalDays} Hari Kerja)`,
                      notes: buildRabSummary(),
                    });
                  }}
                  className="btn-tech-primary min-h-[46px] w-full rounded-xl py-3 text-sm"
                >
                  <span>Kunci Estimasi & Konsultasi</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>

                <button
                  type="button"
                  onClick={handleCopyRab}
                  className="btn-tech-outline min-h-[42px] w-full rounded-xl py-2.5 text-xs"
                >
                  <Copy className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Salin Ringkasan RAB</span>
                </button>
              </div>
            </TactileSpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
