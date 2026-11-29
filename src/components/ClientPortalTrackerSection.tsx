import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  GitBranch,
  Radio,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import {
  CLIENT_PORTAL_PROJECTS,
  ClientPortalProject,
  ConsultationPrefill,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerCobaltBurst, triggerHaptic } from '../utils/microFx';
import {
  HUD_EASE,
  HUD_SPRING,
  HudReveal,
  SpringNumber,
  TactileSpotlightCard,
} from './MotionPrimitives';

interface ClientPortalTrackerSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  onNotify?: (title: string, description?: string, code?: string) => void;
}

const VELOCITY_SERIES: Record<string, { day: string; speed: number; score: number }[]> = {
  'portal-kopi': [
    { day: 'H-1', speed: 62, score: 84 },
    { day: 'H-4', speed: 74, score: 90 },
    { day: 'H-7', speed: 83, score: 94 },
    { day: 'H-10', speed: 91, score: 97 },
    { day: 'H-13', speed: 96, score: 99 },
    { day: 'LIVE', speed: 99, score: 99 },
  ],
  'portal-klinik': [
    { day: 'H-1', speed: 58, score: 82 },
    { day: 'H-3', speed: 71, score: 89 },
    { day: 'H-6', speed: 84, score: 95 },
    { day: 'H-9', speed: 92, score: 98 },
    { day: 'NOW', speed: 97, score: 100 },
  ],
  'portal-rantai': [
    { day: 'H-1', speed: 66, score: 86 },
    { day: 'H-4', speed: 79, score: 92 },
    { day: 'H-8', speed: 90, score: 96 },
    { day: 'H-11', speed: 96, score: 99 },
    { day: 'LIVE', speed: 99, score: 99 },
  ],
};

export const ClientPortalTrackerSection: React.FC<ClientPortalTrackerSectionProps> = ({
  onOpenConsultation,
  onNotify,
}) => {
  const reduced = useReducedMotion();
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    CLIENT_PORTAL_PROJECTS[0].id
  );
  const [approvedMilestones, setApprovedMilestones] = useState<Record<string, boolean>>({});
  const [flaggedMilestones, setFlaggedMilestones] = useState<Record<string, boolean>>({});

  const project: ClientPortalProject = useMemo(
    () =>
      CLIENT_PORTAL_PROJECTS.find((item) => item.id === selectedProjectId) ??
      CLIENT_PORTAL_PROJECTS[0],
    [selectedProjectId]
  );

  const extraApprovedCount = useMemo(
    () =>
      project.milestones.filter(
        (m) => m.status !== 'completed' && approvedMilestones[m.id]
      ).length,
    [project.milestones, approvedMilestones]
  );

  const computedProgress = Math.min(100, project.overallProgress + extraApprovedCount * 6);
  const chartData = VELOCITY_SERIES[project.id] ?? VELOCITY_SERIES['portal-kopi'];

  const handleSelectProject = (id: string) => {
    hudAudio.playToggle(true);
    triggerHaptic(8);
    setSelectedProjectId(id);
  };

  const handleApproveMilestone = (milestoneId: string, title: string, e: React.MouseEvent) => {
    const isAlready = Boolean(approvedMilestones[milestoneId]);
    if (isAlready) return;

    hudAudio.playSuccess();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    triggerCobaltBurst({
      x: Math.min(0.9, Math.max(0.1, (rect.left + rect.width / 2) / window.innerWidth)),
      y: Math.min(0.85, Math.max(0.15, (rect.top + rect.height / 2) / window.innerHeight)),
    });

    setFlaggedMilestones((prev) => ({ ...prev, [milestoneId]: false }));
    setApprovedMilestones((prev) => ({ ...prev, [milestoneId]: true }));
    onNotify?.(
      'Milestone Disetujui di Portal',
      `"${title}" ditandai siap menuju tahap deployment.`,
      `PORTAL // ${project.ticketCode}`
    );
  };

  const handleFlagRevision = (milestoneId: string, title: string) => {
    hudAudio.playClick();
    triggerHaptic(10);
    setFlaggedMilestones((prev) => ({
      ...prev,
      [milestoneId]: !prev[milestoneId],
    }));
    onNotify?.(
      'Catatan Revisi Terkirim',
      `Tim engineer menerima permintaan penyesuaian untuk "${title}".`,
      `QA // ${project.ticketCode}`
    );
  };

  return (
    <section
      id="tracker"
      className="w-full border-b py-12 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-elevated)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <HudReveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                <Radio className="h-3.5 w-3.5 shrink-0" />
                03 // LIVE CLIENT PORTAL & PROJECT TRACKER
              </span>
              <h2
                className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Pantau Progres Build Secara Real-Time, Tanpa Tebak-Tebakan
              </h2>
              <p
                className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                Setiap klien mendapat akses Client Portal eksklusif untuk memantau link staging,
                telemetri kecepatan, dan menyetujui milestone sprint langsung dari HP atau desktop.
              </p>
            </div>

            {/* Project Switcher */}
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CLIENT_PORTAL_PROJECTS.map((item) => {
                const isSelected = item.id === project.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectProject(item.id)}
                    className="relative min-h-[40px] shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border-primary)',
                      backgroundColor: isSelected ? 'var(--bg-surface)' : 'var(--bg-surface)',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="tracker-active-pill"
                        transition={HUD_SPRING}
                        className="absolute inset-0 rounded-[11px]"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          border: '1px solid var(--accent)',
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            item.overallProgress === 100
                              ? 'var(--accent)'
                              : isSelected
                              ? 'var(--accent)'
                              : 'var(--text-muted)',
                        }}
                      />
                      <span className="font-mono-tech text-[10px]" style={{ color: 'var(--accent)' }}>
                        {item.ticketCode.slice(-3)}
                      </span>
                      <span>{item.clientName.split(' ')[0]} {item.clientName.split(' ')[1] ?? ''}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </HudReveal>

        {/* Main Tracker Console */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: HUD_EASE }}
            className="mt-8 grid gap-6 lg:grid-cols-12"
          >
            {/* Left 7 Cols: Sprint Milestones & Interactive Approval */}
            <TactileSpotlightCard
              className="hud-panel hud-reticle min-w-0 rounded-2xl p-4 sm:p-6 lg:col-span-7"
            >
              {/* Top Portal Bar */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
                style={{ borderColor: 'var(--border-primary)' }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono-tech rounded px-2 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                        border: '1px solid var(--accent-border)',
                      }}
                    >
                      {project.ticketCode}
                    </span>
                    <span className="font-mono-tech text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {project.sprintLabel}
                    </span>
                  </div>
                  <h3
                    className="mt-1.5 text-base font-extrabold tracking-tight sm:text-xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.projectTitle}
                  </h3>
                  <p className="font-mono-tech mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Lead: {project.leadEngineer} • Paket {project.packageTier}
                  </p>
                </div>

                <div
                  className="flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2"
                  style={{
                    borderColor: 'var(--accent-border)',
                    backgroundColor: 'var(--accent-soft)',
                  }}
                >
                  <div className="text-right">
                    <div className="font-mono-tech text-[9px] font-bold uppercase" style={{ color: 'var(--accent)' }}>
                      PROGRES BUILD
                    </div>
                    <div className="font-mono-tech text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                      <SpringNumber value={computedProgress} formatter={(n) => `${n}%`} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Smooth Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  <span className="font-mono-tech flex items-center gap-1.5">
                    <GitBranch className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    <span>{project.stagingUrl}</span>
                  </span>
                  <span className="font-mono-tech">
                    {project.etaDays === 0 ? 'LIVE IN PRODUCTION' : `ETA LAUNCH: ${project.etaDays} HARI`}
                  </span>
                </div>
                <div
                  className="mt-2 h-2 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${computedProgress}%` }}
                    transition={HUD_SPRING}
                    className="h-full rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </div>
              </div>

              {/* Milestone Timeline List */}
              <div className="mt-5 space-y-3">
                {project.milestones.map((m) => {
                  const isClientApproved = Boolean(approvedMilestones[m.id]);
                  const isFlagged = Boolean(flaggedMilestones[m.id]);
                  const effectiveStatus = isClientApproved ? 'completed' : m.status;
                  const isDone = effectiveStatus === 'completed';
                  const isActive = effectiveStatus === 'in_progress';

                  return (
                    <div
                      key={m.id}
                      className="rounded-xl border p-3.5 transition-colors"
                      style={{
                        borderColor: isActive
                          ? 'var(--accent-border)'
                          : isFlagged
                          ? 'var(--border-strong)'
                          : 'var(--border-primary)',
                        backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                      }}
                    >
                      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="font-mono-tech text-[10px] font-bold"
                              style={{ color: isDone || isActive ? 'var(--accent)' : 'var(--text-muted)' }}
                            >
                              {m.phase}
                            </span>
                            <span
                              className="font-mono-tech rounded px-1.5 py-0.5 text-[9px] font-bold uppercase"
                              style={{
                                backgroundColor: isDone
                                  ? 'var(--accent)'
                                  : isActive
                                  ? 'var(--bg-surface)'
                                  : 'var(--bg-surface)',
                                color: isDone ? 'var(--accent-contrast)' : isActive ? 'var(--accent)' : 'var(--text-muted)',
                                border: '1px solid var(--border-primary)',
                              }}
                            >
                              {isClientApproved
                                ? 'APPROVED BY CLIENT'
                                : isDone
                                ? 'SELESAI'
                                : isActive
                                ? 'SEDANG DIKERJAKAN'
                                : 'TERJADWAL'}
                            </span>
                          </div>
                          <h4
                            className="mt-1.5 text-sm font-bold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {m.title}
                          </h4>
                          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                            Deliverable: {m.deliverable}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                          <span
                            className="font-mono-tech inline-flex items-center gap-1 text-[10px]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                            ) : (
                              <Clock className="h-3 w-3" />
                            )}
                            {m.timestamp}
                          </span>

                          {/* Interactive Client Sign-off Controls */}
                          {m.requiresApproval && !isDone && (
                            <div className="flex flex-wrap gap-1.5">
                              <button
                                type="button"
                                onClick={(e) => handleApproveMilestone(m.id, m.title, e)}
                                className="btn-tech-primary min-h-[32px] rounded-lg px-2.5 py-1 text-[11px]"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                <span>Setujui Staging</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleFlagRevision(m.id, m.title)}
                                className="btn-tech-outline min-h-[32px] rounded-lg px-2.5 py-1 text-[11px]"
                              >
                                <span>{isFlagged ? 'Revisi Terkirim' : 'Minta Revisi'}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TactileSpotlightCard>

            {/* Right 5 Cols: Live Telemetry, Recharts Velocity Curve & Activity Feed */}
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
              {/* Telemetry Grid */}
              <div className="hud-panel hud-reticle rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech flex items-center gap-1.5 text-[11px] font-bold uppercase" style={{ color: 'var(--text-primary)' }}>
                    <Activity className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    TELEMETRI STAGING REAL-TIME
                  </span>
                  <span
                    className="font-mono-tech inline-flex items-center gap-1 text-[10px] font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    NODE ONLINE
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {[
                    { label: 'TTFB EDGE', value: project.telemetry.ttfb },
                    { label: 'BUNDLE SIZE', value: project.telemetry.bundleSize },
                    { label: 'LIGHTHOUSE', value: `${project.telemetry.lighthouse}/100` },
                    { label: 'UPTIME SLA', value: project.telemetry.uptime },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border p-3"
                      style={{
                        borderColor: 'var(--border-primary)',
                        backgroundColor: 'var(--bg-elevated)',
                      }}
                    >
                      <div className="font-mono-tech text-[9px] uppercase" style={{ color: 'var(--text-muted)' }}>
                        {stat.label}
                      </div>
                      <div className="font-mono-tech tabular-nums mt-1 text-base font-extrabold sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recharts Performance Velocity Chart */}
                <div
                  className="mt-4 rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-primary)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                      KURVA OPTIMASI LIGHTHOUSE (SPRINT)
                    </span>
                    <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] font-bold" style={{ color: 'var(--accent)' }}>
                      <Zap className="h-3 w-3" />
                      60FPS TARGET
                    </span>
                  </div>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 6, right: 6, left: 6, bottom: 0 }}>
                        <defs>
                          <linearGradient id="cobaltGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.38} />
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="day"
                          tick={{ fill: '#71717a', fontSize: 10 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'var(--bg-surface)',
                            border: '1px solid var(--accent-border)',
                            borderRadius: '10px',
                            fontSize: '11px',
                            color: 'var(--text-primary)',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="score"
                          name="Skor Lighthouse"
                          stroke="#2563eb"
                          strokeWidth={2.2}
                          fill="url(#cobaltGradient)"
                          isAnimationActive={!reduced}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Engineering Event Logs */}
              <div className="hud-panel rounded-2xl p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-tech flex items-center gap-1.5 text-[11px] font-bold uppercase" style={{ color: 'var(--text-primary)' }}>
                    <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    LOG DEPLOYMENT & QA TERBARU
                  </span>
                  <span className="font-mono-tech flex items-center gap-1 text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    <ExternalLink className="h-3 w-3" />
                    STAGING
                  </span>
                </div>

                <div className="space-y-2">
                  {project.recentLogs.map((log, idx) => (
                    <div
                      key={`${project.id}-log-${idx}`}
                      className="flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-xs"
                      style={{
                        borderColor: 'var(--border-primary)',
                        backgroundColor: 'var(--bg-elevated)',
                      }}
                    >
                      <div className="min-w-0">
                        <span className="font-mono-tech mr-2 text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          [{log.time}]
                        </span>
                        <span style={{ color: 'var(--text-secondary)' }}>{log.event}</span>
                      </div>
                      <span
                        className="font-mono-tech shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--accent-border)',
                        }}
                      >
                        {log.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-4 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between"
                  style={{ borderColor: 'var(--border-primary)' }}
                >
                  <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>Akses portal gratis untuk setiap paket.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      hudAudio.playClick();
                      onOpenConsultation({
                        source: 'Client Portal Tracker Preview',
                        packageName: 'Business Growth Pro (Rp 6,8 jt)',
                        notes: 'Saya ingin membangun proyek dengan akses Client Portal Tracker real-time.',
                      });
                    }}
                    className="btn-tech-primary min-h-[42px] w-full rounded-xl px-4 py-2 text-xs sm:w-auto"
                  >
                    <span>Mulai Proyek & Dapat Portal</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
