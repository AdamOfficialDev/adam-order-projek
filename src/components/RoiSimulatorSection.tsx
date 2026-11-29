import React, { useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Clock,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ConsultationPrefill, formatRupiah } from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';
import {
  HudReveal,
  SpringNumber,
  TactileSpotlightCard,
} from './MotionPrimitives';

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
  const reduced = useReducedMotion();
  const [aov, setAov] = useState(180000);
  const [monthlyVisitors, setMonthlyVisitors] = useState(1500);
  const [conversionRate, setConversionRate] = useState(3.2);
  const [investment, setInvestment] = useState(6800000);
  const [inspectedMonth, setInspectedMonth] = useState<number>(5);

  const metrics = useMemo(() => {
    const manualRate = Math.max(0.8, conversionRate * 0.42);
    const manualMonthlyRevenue = Math.round(monthlyVisitors * (manualRate / 100) * aov);
    const websiteMonthlyRevenue = Math.round(monthlyVisitors * (conversionRate / 100) * aov);
    const monthlyDelta = Math.max(0, websiteMonthlyRevenue - manualMonthlyRevenue);

    const monthlyProfitDelta = Math.max(250000, monthlyDelta * 0.35);
    const breakEvenDays = Math.max(7, Math.round((investment / monthlyProfitDelta) * 30));

    const projection = Array.from({ length: 6 }, (_, idx) => {
      const monthNum = idx + 1;
      const webCumulative = Math.round(
        Array.from({ length: monthNum }, (_, m) => websiteMonthlyRevenue * Math.pow(1.07, m)).reduce(
          (a, b) => a + b,
          0
        )
      );
      const manualCumulative = manualMonthlyRevenue * monthNum;
      return {
        monthLabel: `Bln ${monthNum}`,
        manualCumulative,
        webCumulative,
        delta: webCumulative - manualCumulative,
      };
    });

    return {
      manualMonthlyRevenue,
      websiteMonthlyRevenue,
      monthlyDelta,
      breakEvenDays,
      projection,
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
      className="w-full border-b py-12 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <HudReveal>
          <div className="max-w-3xl">
            <span
              className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
              }}
            >
              <TrendingUp className="h-3.5 w-3.5 shrink-0" />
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
        </HudReveal>

        {/* Main Simulator Grid */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <TactileSpotlightCard className="hud-panel hud-reticle min-w-0 rounded-2xl p-4 sm:p-6 lg:col-span-5">
            <div className="space-y-6">
              {/* Slider 1: AOV */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="roi-aov"
                    className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider sm:text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Nilai Transaksi (AOV)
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
                <div className="font-mono-tech mt-1.5 flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span>Rp 50rb</span>
                  <span>Rp 1 jt</span>
                </div>
              </div>

              {/* Slider 2: Monthly Visitors */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="roi-visitors"
                    className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider sm:text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Pengunjung / Bulan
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
                <div className="font-mono-tech mt-1.5 flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span>300/bln</span>
                  <span>10.000/bln</span>
                </div>
              </div>

              {/* Slider 3: Conversion Rate */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="roi-cvr"
                    className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider sm:text-xs"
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
                <div className="font-mono-tech mt-1.5 flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span>1.5% (Konservatif)</span>
                  <span>8.0% (Optimal)</span>
                </div>
              </div>

              {/* Investment Reference Selector */}
              <div className="border-t pt-5" style={{ borderColor: 'var(--border-primary)' }}>
                <div
                  className="font-mono-tech mb-2.5 text-[11px] font-semibold uppercase tracking-wider sm:text-xs"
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
                          triggerHaptic(8);
                          setInvestment(preset.value);
                        }}
                        className="flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                          borderColor: isSelected ? 'var(--accent)' : 'var(--border-primary)',
                          color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                        }}
                      >
                        <span className="truncate">{preset.label}</span>
                        <span className="font-mono-tech shrink-0 text-[10px]">
                          {isSelected ? 'AKTIF' : 'PILIH'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </TactileSpotlightCard>

          {/* Right Telemetry Output & 6-Month Recharts Projection */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            {/* Top 3 KPI Readouts with 60fps SpringNumber */}
            <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-4">
              <div className="hud-accent-panel min-w-0 rounded-2xl p-4">
                <div className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase" style={{ color: 'var(--accent)' }}>
                  <Activity className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">TAMBAHAN OMZET / BLN</span>
                </div>
                <div
                  className="font-mono-tech mt-2 text-lg font-extrabold sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <SpringNumber
                    value={metrics.monthlyDelta}
                    formatter={(n) => `+${formatRupiah(n)}`}
                  />
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  vs Chat Manual ({formatRupiah(metrics.manualMonthlyRevenue)})
                </div>
              </div>

              <div className="hud-panel min-w-0 rounded-2xl p-4">
                <div className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                  <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="truncate">ESTIMASI BREAK-EVEN</span>
                </div>
                <div
                  className="font-mono-tech mt-2 text-lg font-extrabold sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <SpringNumber
                    value={metrics.breakEvenDays}
                    formatter={(n) => `~${n} Hari`}
                  />
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Asumsi margin bersih 35%
                </div>
              </div>

              <div className="hud-panel min-w-0 rounded-2xl p-4">
                <div className="font-mono-tech flex items-center gap-1.5 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                  <TrendingUp className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="truncate">SELISIH 6 BULAN</span>
                </div>
                <div
                  className="font-mono-tech mt-2 text-lg font-extrabold sm:text-2xl"
                  style={{ color: 'var(--accent)' }}
                >
                  <SpringNumber
                    value={metrics.sixMonthLift}
                    formatter={(n) => `+${formatRupiah(n)}`}
                  />
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Termasuk efek compounding SEO
                </div>
              </div>
            </div>

            {/* Interactive 6-Month Recharts Chart Panel */}
            <div className="hud-panel hud-reticle flex-1 rounded-2xl p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold sm:text-base" style={{ color: 'var(--text-primary)' }}>
                    Proyeksi Akumulasi Omzet 6 Bulan
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Arahkan kursor ke grafik atau pilih bulan di bawah untuk inspeksi angka.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: '#52525b' }} />
                    Manual
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: '#2563eb' }} />
                    Web System
                  </span>
                </div>
              </div>

              {/* Recharts Responsive BarChart */}
              <div className="mt-5 h-52 w-full sm:h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={metrics.projection}
                    margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                    onMouseMove={(state) => {
                      if (typeof state?.activeTooltipIndex === 'number') {
                        setInspectedMonth(state.activeTooltipIndex);
                      }
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" vertical={false} />
                    <XAxis
                      dataKey="monthLabel"
                      tick={{ fill: '#71717a', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v) => `${Math.round(Number(v) / 1000000)}jt`}
                      tick={{ fill: '#71717a', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(37, 99, 235, 0.08)' }}
                      formatter={(val: number, name: string) => [
                        formatRupiah(val),
                        name === 'webCumulative' ? 'Web System' : 'Chat Manual',
                      ]}
                      contentStyle={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--accent-border)',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: 'var(--text-primary)',
                      }}
                    />
                    <Bar
                      dataKey="manualCumulative"
                      fill="#52525b"
                      radius={[4, 4, 0, 0]}
                      isAnimationActive={!reduced}
                    />
                    <Bar
                      dataKey="webCumulative"
                      fill="#2563eb"
                      radius={[4, 4, 0, 0]}
                      isAnimationActive={!reduced}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Mobile-Friendly Month Selector Pills */}
              <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
                {metrics.projection.map((point, idx) => {
                  const isFocused = inspectedMonth === idx;
                  return (
                    <button
                      key={point.monthLabel}
                      type="button"
                      onClick={() => {
                        hudAudio.playClick();
                        triggerHaptic(6);
                        setInspectedMonth(idx);
                      }}
                      className="font-mono-tech min-h-[30px] flex-1 shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-semibold transition-colors"
                      style={{
                        backgroundColor: isFocused ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                        borderColor: isFocused ? 'var(--accent)' : 'var(--border-primary)',
                        color: isFocused ? 'var(--accent)' : 'var(--text-secondary)',
                      }}
                    >
                      {point.monthLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Month Inspector Bar */}
              <div
                className="mt-4 flex flex-col items-stretch justify-between gap-4 rounded-xl border px-4 py-3.5 sm:flex-row sm:items-center"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-primary)',
                }}
              >
                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:flex sm:flex-wrap sm:items-center sm:gap-5 text-xs">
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
                    triggerHaptic(10);
                    onOpenConsultation({
                      source: 'ROI Simulator',
                      estimatedTotal: formatRupiah(investment),
                      notes: `Target AOV: ${formatRupiah(aov)}, Trafik: ${monthlyVisitors}/bln, Estimasi Break-Even: ~${metrics.breakEvenDays} hari.`,
                    });
                  }}
                  className="btn-tech-primary min-h-[42px] w-full shrink-0 rounded-lg px-4 py-2.5 text-xs sm:w-auto"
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
