import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Monitor,
  ShieldCheck,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  ConsultationPrefill,
  HERO_SCENARIOS,
  TECH_STACK_MARQUEE,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerCobaltBurst, triggerHaptic } from '../utils/microFx';
import { scrollToSection } from '../utils/useLenisScroll';
import { HUD_EASE, HUD_SPRING, TactileSpotlightCard } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onNotify: (title: string, description?: string, code?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onNotify,
}) => {
  const reduced = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [simStep, setSimStep] = useState(0);

  const activeScenario = HERO_SCENARIOS[scenarioIdx] ?? HERO_SCENARIOS[0];
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (activeScenario.lighthouse / 100) * circumference;

  const handleRunSimulation = (e: React.MouseEvent<HTMLButtonElement>) => {
    hudAudio.playSuccess();
    const rect = e.currentTarget.getBoundingClientRect();
    triggerCobaltBurst({
      x: Math.min(0.9, Math.max(0.1, (rect.left + rect.width / 2) / window.innerWidth)),
      y: Math.min(0.85, Math.max(0.15, (rect.top + rect.height / 2) / window.innerHeight)),
    });
    setSimStep((prev) => prev + 1);
    onNotify(
      `Simulasi ${activeScenario.label} Berhasil`,
      `${activeScenario.primaryActionLabel} dieksekusi (${activeScenario.lcp} latency).`,
      activeScenario.code
    );
  };

  return (
    <section
      id="hero"
      className="bg-architect-grid bg-spotlight relative w-full overflow-x-clip border-b pt-7 pb-0 sm:pt-12 lg:pt-14"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-page)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 pb-10 sm:gap-10 sm:pb-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial + Engineering Value Proposition */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: HUD_EASE }}
            className="min-w-0 lg:col-span-6"
          >
            <div
              className="font-mono-tech inline-flex max-w-full items-center gap-2 rounded-xl border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider sm:rounded-full sm:text-[11px]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              <span
                className="pulse-beacon h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span className="leading-snug">UMKM WEB STUDIO // LIGHTHOUSE 98+ SLA</span>
            </div>

            <h1
              className="mt-4 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight sm:mt-5 sm:text-5xl lg:text-[3.25rem]"
              style={{ color: 'var(--text-primary)' }}
            >
              Arsitektur Website UMKM{' '}
              <span style={{ color: 'var(--accent)' }}>Berkecepatan Tinggi</span>{' '}
              yang Menghasilkan Transaksi.
            </h1>

            <p
              className="mt-3.5 max-w-xl text-sm leading-relaxed sm:mt-4 sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              Bukan sekadar landing page statis. Kami membangun mesin konversi digital
              untuk bisnis Anda—lengkap dengan checkout QRIS, booking real-time, dan
              integrasi WhatsApp otomatis berarsitektur 60FPS.
            </p>

            {/* Quick Proof Chips */}
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
              {[
                { icon: <Zap className="h-3.5 w-3.5" />, text: 'Loading < 0.8 Detik' },
                { icon: <ShieldCheck className="h-3.5 w-3.5" />, text: '100% Hak Milik Source Code' },
                { icon: <Activity className="h-3.5 w-3.5" />, text: 'SEO & Pixel Ready' },
              ].map((badge) => (
                <span
                  key={badge.text}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold sm:px-3 sm:text-xs"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-primary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span style={{ color: 'var(--accent)' }}>{badge.icon}</span>
                  <span>{badge.text}</span>
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <motion.button
                type="button"
                whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={HUD_SPRING}
                onClick={() => {
                  hudAudio.playClick();
                  triggerHaptic(10);
                  onOpenConsultation({
                    source: `Hero (${activeScenario.label})`,
                    packageName: 'Business Growth Pro (Rp 6,8 jt)',
                  });
                }}
                className="btn-tech-primary min-h-[46px] w-full rounded-xl px-5 py-3 text-sm sm:w-auto sm:px-6"
              >
                <span>Bangun Website Sekarang</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={HUD_SPRING}
                onClick={() => {
                  hudAudio.playClick();
                  triggerHaptic(8);
                  scrollToSection('estimator');
                }}
                className="btn-tech-outline min-h-[46px] w-full rounded-xl px-5 py-3 text-sm sm:w-auto sm:px-6"
              >
                <span>Hitung Estimasi Biaya</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Key Telemetry Strip */}
            <div
              className="mt-7 grid grid-cols-3 gap-2 border-t pt-5 sm:mt-8 sm:gap-4 sm:pt-6"
              style={{ borderColor: 'var(--border-primary)' }}
            >
              <div className="min-w-0">
                <div
                  className="font-mono-tech tabular-nums text-lg font-extrabold sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  7–14<span className="text-xs font-semibold sm:text-sm" style={{ color: 'var(--accent)' }}> hr</span>
                </div>
                <div className="mt-0.5 text-[11px] leading-snug sm:text-xs" style={{ color: 'var(--text-muted)' }}>
                  Rilis Produksi
                </div>
              </div>
              <div className="min-w-0">
                <div
                  className="font-mono-tech tabular-nums text-lg font-extrabold sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  99<span className="text-xs font-semibold sm:text-sm" style={{ color: 'var(--accent)' }}>/100</span>
                </div>
                <div className="mt-0.5 text-[11px] leading-snug sm:text-xs" style={{ color: 'var(--text-muted)' }}>
                  Core Web Vitals
                </div>
              </div>
              <div className="min-w-0">
                <div
                  className="font-mono-tech tabular-nums text-lg font-extrabold sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  +180<span className="text-xs font-semibold sm:text-sm" style={{ color: 'var(--accent)' }}>%</span>
                </div>
                <div className="mt-0.5 text-[11px] leading-snug sm:text-xs" style={{ color: 'var(--text-muted)' }}>
                  Kenaikan Leads
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right High-Tech Interactive Telemetry & Device Simulator */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: HUD_EASE }}
            className="min-w-0 lg:col-span-6"
          >
            <TactileSpotlightCard className="hud-panel hud-reticle overflow-hidden rounded-2xl">
              {/* Top Simulator Control Bar */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2.5 sm:px-4 sm:py-3"
                style={{
                  borderColor: 'var(--border-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="flex flex-wrap items-center gap-1">
                  {HERO_SCENARIOS.map((sc, idx) => {
                    const isActive = idx === scenarioIdx;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => {
                          hudAudio.playToggle(true);
                          triggerHaptic(8);
                          setScenarioIdx(idx);
                        }}
                        className="relative rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:text-xs"
                        style={{
                          color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                        }}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-scenario-pill"
                            transition={HUD_SPRING}
                            className="absolute inset-0 rounded-lg"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                        )}
                        <span className="relative z-10">{sc.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Desktop / Mobile Switcher */}
                <div
                  className="hidden items-center rounded-lg border p-0.5 sm:flex"
                  style={{
                    borderColor: 'var(--border-primary)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      hudAudio.playClick();
                      triggerHaptic(6);
                      setDeviceMode('desktop');
                    }}
                    className="rounded-md p-1.5 transition-colors"
                    style={{
                      backgroundColor: deviceMode === 'desktop' ? 'var(--accent-soft)' : 'transparent',
                      color: deviceMode === 'desktop' ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                    aria-label="Preview Desktop"
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      hudAudio.playClick();
                      triggerHaptic(6);
                      setDeviceMode('mobile');
                    }}
                    className="rounded-md p-1.5 transition-colors"
                    style={{
                      backgroundColor: deviceMode === 'mobile' ? 'var(--accent-soft)' : 'transparent',
                      color: deviceMode === 'mobile' ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                    aria-label="Preview Mobile"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Simulated Browser / Device Frame */}
              <div className="relative p-3 sm:p-5">
                <motion.div
                  layout={!reduced}
                  transition={HUD_SPRING}
                  className={`relative mx-auto w-full overflow-hidden rounded-xl border ${
                    deviceMode === 'mobile' ? 'sm:max-w-[300px]' : ''
                  }`}
                  style={{
                    borderColor: 'var(--border-primary)',
                    backgroundColor: 'var(--bg-page)',
                  }}
                >
                  <div className="scanline-overlay absolute inset-0 z-10" />

                  {/* Browser URL Bar */}
                  <div
                    className="flex items-center justify-between gap-2 border-b px-3 py-2 sm:px-3.5"
                    style={{
                      borderColor: 'var(--border-primary)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full opacity-40" style={{ backgroundColor: 'var(--text-muted)' }} />
                      <span className="h-2 w-2 rounded-full opacity-40" style={{ backgroundColor: 'var(--text-muted)' }} />
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    </div>
                    <span
                      className="font-mono-tech min-w-0 truncate rounded border px-2 py-0.5 text-[10px]"
                      style={{
                        borderColor: 'var(--border-primary)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      https://{activeScenario.domain}
                    </span>
                    <span
                      className="font-mono-tech shrink-0 text-[10px] font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      TLS 1.3
                    </span>
                  </div>

                  {/* Inside Simulated UI */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScenario.id}
                      initial={reduced ? undefined : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: HUD_EASE }}
                      className="relative z-20 p-3.5 sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div className="min-w-0 flex-1">
                          <span
                            className="font-mono-tech block truncate text-[10px] font-semibold uppercase tracking-wider"
                            style={{ color: 'var(--accent)' }}
                          >
                            {activeScenario.code}
                          </span>
                          <h3
                            className="mt-1 text-sm font-bold leading-snug sm:text-lg"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {activeScenario.headline}
                          </h3>
                          <p
                            className="mt-1.5 text-xs leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {activeScenario.subtext}
                          </p>
                        </div>

                        {/* Animated SVG Circular Lighthouse Score */}
                        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
                          <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64">
                            <circle
                              cx="32"
                              cy="32"
                              r={radius}
                              fill="none"
                              stroke="var(--border-primary)"
                              strokeWidth="4.5"
                            />
                            <circle
                              cx="32"
                              cy="32"
                              r={radius}
                              fill="none"
                              stroke="var(--accent)"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                              strokeDasharray={circumference}
                              strokeDashoffset={dashOffset}
                              style={{ transition: 'stroke-dashoffset 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span
                              className="font-mono-tech tabular-nums text-xs font-extrabold sm:text-sm"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {activeScenario.lighthouse}
                            </span>
                            <span
                              className="font-mono-tech text-[8px] uppercase"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              PERF
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Telemetry Metrics Grid */}
                      <div className="mt-4 grid grid-cols-1 gap-2 min-[400px]:grid-cols-3">
                        {activeScenario.telemetryFeed.map((item) => (
                          <div
                            key={item.label}
                            className="min-w-0 rounded-lg border p-2.5"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-primary)',
                            }}
                          >
                            <div
                              className="font-mono-tech truncate text-[9px] uppercase tracking-wider"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {item.label}
                            </div>
                            <div
                              className="font-mono-tech tabular-nums mt-0.5 truncate text-xs font-bold sm:mt-1 sm:text-sm"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {item.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Interactive Terminal Action */}
                      <div
                        className="mt-4 flex flex-col items-stretch justify-between gap-2.5 border-t pt-3.5 sm:flex-row sm:items-center"
                        style={{ borderColor: 'var(--border-primary)' }}
                      >
                        <motion.button
                          type="button"
                          whileTap={reduced ? undefined : { scale: 0.96 }}
                          transition={HUD_SPRING}
                          onClick={handleRunSimulation}
                          className="btn-tech-primary min-h-[38px] rounded-lg px-3.5 py-2 text-xs"
                        >
                          <Terminal className="h-3.5 w-3.5" />
                          <span>{activeScenario.primaryActionLabel}</span>
                        </motion.button>

                        <div
                          className="font-mono-tech flex items-center justify-center gap-1.5 text-[11px] sm:justify-start"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                          <span className="truncate">
                            {simStep > 0
                              ? `EXEC #${simStep} // LCP ${activeScenario.lcp}`
                              : `KONVERSI ${activeScenario.conversionDelta}`}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </TactileSpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Bottom Tech Stack Marquee */}
      <div
        className="w-full overflow-hidden border-t py-3"
        style={{
          borderColor: 'var(--border-primary)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="animate-tech-marquee">
          {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((tech, idx) => (
            <div key={`${tech}-${idx}`} className="flex shrink-0 items-center">
              <span
                className="font-mono-tech whitespace-nowrap px-4 text-[10px] font-semibold tracking-widest sm:px-5 sm:text-[11px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {tech}
              </span>
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
