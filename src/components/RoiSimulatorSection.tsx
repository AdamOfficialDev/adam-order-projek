import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { ConsultationPrefill, formatRupiah } from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';

interface RoiSimulatorSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
}

const INVESTMENT_PRESETS = [
  { label: 'Launchpad (Rp 3,5 jt)', value: 3500000 },
  { label: 'Growth Pro (Rp 6,8 jt)', value: 6800000 },
  { label: 'Custom System (Rp 12,5 jt)', value: 12500000 },
];

export const RoiSimulatorSection: React.FC<RoiSimulatorSectionProps> = ({
  onOpenConsultation,
}) => {
  const [aov, setAov] = useState(180000);
  const [monthlyVisitors, setMonthlyVisitors] = useState(1500);
  const [conversionRate, setConversionRate] = useState(3.2);
  const [investment, setInvestment] = useState(6800000);
  const [inspectedMonth, setInspectedMonth] = useState<number>(5);

  const metrics = useMemo(() => {
    // Baseline manual chat conversion (~1.2%) vs Structured High-Tech Website
    const manualRate = Math.max(0.8, conversionRate * 0.42);
    const manualMonthlyRevenue = Math.round((monthlyVisitors * (manualRate / 100)) * aov);
    const websiteMonthlyRevenue = Math.round((monthlyVisitors * (conversionRate / 100)) * aov);
    const monthlyDelta = Math.max(0, websiteMonthlyRevenue - manualMonthlyRevenue);

    // Assume 35% net margin contribution to calculate realistic break-even days
    const monthlyProfitDelta = Math.max(250000, monthlyDelta * 0.35);
    const breakEvenDays = Math.max(7, Math.round((investment / monthlyProfitDelta) * 30));

    const projection = Array.from({ length: 6 }, (_, idx) => {
      const monthNum = idx + 1;
      // Compounding organic SEO + pixel retargeting growth on website (+7% MoM)
      const growthFactor = Math.pow(1.07, idx);
      const webCumulative = Math.round(
        Array.from({ length: monthNum }, (_, m) => websiteMonthlyRevenue * Math.pow(1.07, m)).reduce(
          (a, b) => a + b,
          0
        )
      );
      const manualCumulative = manualMonthlyRevenue * monthNum;
      return {
        monthLabel: `Bln ${monthNum}`,
        growthFactor,
        manualCumulative,
        webCumulative,
        delta: webCumulative - manualCumulative,
      };
    });

    const maxChartVal = Math.max(...projection.map((p) => p.webCumulative), 1);

    return {
      manualMonthlyRevenue,
      websiteMonthlyRevenue,
      monthlyDelta,
      breakEvenDays,
      projection,
      maxChartVal,
      sixMonthLift: projection[5].delta,
    };
  }, [aov, conversionRate, investment, monthlyVisitors]);

  const activeBar = metrics.projection[inspectedMonth] ?? metrics.projection[5];

  const sliderBackground = (value: number, min: number, max: number) => {
    const pct = ((value - min) / (max - min)) * 100;
    return `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, var(--border-primary) ${pct}%, var(--border-primary) 100%)`;
  };

  return (
    <section
      id="roi"
      className="border-b py-16 sm:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span
            className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
              border: '1px solid var(--accent-border)',
            }}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            02 // TELEMETRI ROI & PROYEKSI BREAK-EVEN
          </span>
          <h2
            className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Ukur Potensi Balik Modal Website Anda Secara Rasional
          </h2>
          <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Geser parameter di bawah sesuai angka bisnis Anda untuk membandingkan akumulasi
            omzet antara pola chat manual vs website berarsitektur konversi.
          </p>
        </div>

        {/* Main Simulator Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="hud-panel hud-reticle rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-6">
              {/* Slider 1: AOV */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="roi-aov"
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Rata-rata Nilai Transaksi (AOV)
                  </label>
                  <span
                    className="font-mono-tech tabular-nums text-sm font-bold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {formatRupiah(aov)}
                  </span>
                </div>
                <input
                  id="roi-aov"
                  type="range"
                  min={50000}
                  max={1000000}
                  step={10000}
                  value={aov}
                  onChange={(e) => setAov(Number(e.target.value))}
                  className="studio-slider"
                  style={{ background: sliderBackground(aov, 50000, 1000000) }}
                />
                <div className="font-mono-tech mt-1 flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span>Rp 50rb</span>
                  <span>Rp 1 jt</span>
                </div>
              </div>

              {/* Slider 2: Monthly Visitors */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="roi-visitors"
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Pengunjung Website / Bulan
                  </label>
                  <span
                    className="font-mono-tech tabular-nums text-sm font-bold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {monthlyVisitors.toLocaleString('id-ID')} visit
                  </span>
                </div>
                <input
                  id="roi-visitors"
                  type="range"
                  min={300}
                  max={10000}
                  step={100}
                  value={monthlyVisitors}
                  onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
                  className="studio-slider"
                  style={{ background: sliderBackground(monthlyVisitors, 300, 10000) }}
                />
                <div className="font-mono-tech mt-1 flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span>300/bln</span>
                  <span>10.000/bln</span>
                </div>
              </div>

              {/* Slider 3: Conversion Rate */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="roi-cvr"
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Target Conversion Rate
                  </label>
                  <span
                    className="font-mono-tech tabular-nums text-sm font-bold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {conversionRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="roi-cvr"
                  type="range"
                  min={1.5}
                  max={8.0}
                  step={0.1}
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="studio-slider"
                  style={{ background: sliderBackground(conversionRate, 1.5, 8.0) }}
                />
                <div className="font-mono-tech mt-1 flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span>1.5% (Konservatif)</span>
                  <span>8.0% (Optimal)</span>
                </div>
              </div>

              {/* Investment Reference Selector */}
              <div className="border-t pt-5" style={{ borderColor: 'var(--border-primary)' }}>
                <div
                  className="font-mono-tech mb-2.5 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Acuan Investasi Paket
                </div>
                <div className="grid gap-2">
                  {INVESTMENT_PRESETS.map((preset) => {
                    const isSelected = investment === preset.value;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          hudAudio.playToggle(true);
                          setInvestment(preset.value);
                        }}
                        className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                          borderColor: isSelected ? 'var(--accent)' : 'var(--border-primary)',
                          color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                        }}
                      >
                        <span>{preset.label}</span>
                        <span className="font-mono-tech text-[10px]">
                          {isSelected ? 'AKTIF' : 'PILIH'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Telemetry Output & 6-Month Projection Chart */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Top 3 KPI Readouts */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="hud-accent-panel rounded-2xl p-4">
                <div className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  <Activity className="h-3.5 w-3.5" />
                  TAMBAHAN OMZET / BLN
                </div>
                <div
                  className="font-mono-tech tabular-nums mt-2 text-xl font-extrabold sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  +{formatRupiah(metrics.monthlyDelta)}
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  vs Chat Manual ({formatRupiah(metrics.manualMonthlyRevenue)})
                </div>
              </div>

              <div className="hud-panel rounded-2xl p-4">
                <div className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                  <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  ESTIMASI BREAK-EVEN
                </div>
                <div
                  className="font-mono-tech tabular-nums mt-2 text-xl font-extrabold sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ~{metrics.breakEvenDays} Hari
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Asumsi margin bersih 35%
                </div>
              </div>

              <div className="hud-panel rounded-2xl p-4">
                <div className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                  <TrendingUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  SELISIH 6 BULAN
                </div>
                <div
                  className="font-mono-tech tabular-nums mt-2 text-xl font-extrabold sm:text-2xl"
                  style={{ color: 'var(--accent)' }}
                >
                  +{formatRupiah(metrics.sixMonthLift)}
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Termasuk efek compounding SEO
                </div>
              </div>
            </div>

            {/* Interactive 6-Month Chart Panel */}
            <div className="hud-panel hud-reticle flex-1 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold sm:text-base" style={{ color: 'var(--text-primary)' }}>
                    Proyeksi Akumulasi Omzet 6 Bulan
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Arahkan kursor atau klik batang bulan untuk inspeksi detail metrik.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: 'var(--border-strong)' }} />
                    Manual
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: 'var(--accent)' }} />
                    Web System
                  </span>
                </div>
              </div>

              {/* Dual Bar Chart */}
              <div className="mt-6 grid h-48 grid-cols-6 items-end gap-2 sm:gap-4">
                {metrics.projection.map((point, idx) => {
                  const webPct = Math.max(8, (point.webCumulative / metrics.maxChartVal) * 100);
                  const manualPct = Math.max(5, (point.manualCumulative / metrics.maxChartVal) * 100);
                  const isFocused = inspectedMonth === idx;
                  return (
                    <button
                      key={point.monthLabel}
                      type="button"
                      onMouseEnter={() => setInspectedMonth(idx)}
                      onClick={() => {
                        hudAudio.playClick();
                        setInspectedMonth(idx);
                      }}
                      className="group flex h-full flex-col items-center justify-end rounded-xl p-1.5 transition-colors"
                      style={{
                        backgroundColor: isFocused ? 'var(--accent-soft)' : 'transparent',
                        border: isFocused ? '1px solid var(--accent-border)' : '1px solid transparent',
                      }}
                    >
                      <div className="flex h-36 w-full items-end justify-center gap-1">
                        <div
                          className="w-2.5 rounded-t transition-all duration-300 sm:w-3.5"
                          style={{
                            height: `${manualPct}%`,
                            backgroundColor: 'var(--border-strong)',
                          }}
                        />
                        <div
                          className="w-2.5 rounded-t transition-all duration-300 sm:w-3.5"
                          style={{
                            height: `${webPct}%`,
                            backgroundColor: 'var(--accent)',
                          }}
                        />
                      </div>
                      <span
                        className="font-mono-tech mt-2 text-[10px] font-semibold"
                        style={{ color: isFocused ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        {point.monthLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Month Inspector Bar */}
              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-4 py-3"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                }}
              >
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div>
                    <span className="font-mono-tech block text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {activeBar.monthLabel.toUpperCase()} // WEB SYSTEM
                    </span>
                    <span className="font-mono-tech tabular-nums font-bold" style={{ color: 'var(--text-primary)' }}>
                      {formatRupiah(activeBar.webCumulative)}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono-tech block text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      CHAT MANUAL
                    </span>
                    <span className="font-mono-tech tabular-nums font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      {formatRupiah(activeBar.manualCumulative)}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono-tech block text-[10px]" style={{ color: 'var(--accent)' }}>
                      SELISIH POSITIF
                    </span>
                    <span className="font-mono-tech tabular-nums font-bold" style={{ color: 'var(--accent)' }}>
                      +{formatRupiah(activeBar.delta)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    onOpenConsultation({
                      source: 'ROI Simulator',
                      estimatedTotal: formatRupiah(investment),
                      notes: `Target AOV: ${formatRupiah(aov)}, Trafik: ${monthlyVisitors}/bln, Estimasi Break-Even: ~${metrics.breakEvenDays} hari.`,
                    });
                  }}
                  className="btn-tech-primary rounded-lg px-4 py-2 text-xs"
                >
                  <span>Eksekusi Target Ini</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
