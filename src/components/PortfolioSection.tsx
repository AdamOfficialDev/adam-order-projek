import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import {
  ConsultationPrefill,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import {
  HUD_EASE,
  HUD_SPRING,
  HudReveal,
  TactileSpotlightCard,
} from './MotionPrimitives';

interface PortfolioSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'E-Commerce',
  'Booking System',
  'Web App',
  'Company Profile',
];

const MiniatureBlueprint: React.FC<{ variant: PortfolioItem['wireframeVariant'] }> = ({
  variant,
}) => {
  if (variant === 'commerce') {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech truncate text-[9px] uppercase" style={{ color: 'var(--accent)' }}>
            QRIS DIRECT CART
          </span>
          <span className="font-mono-tech shrink-0 text-[9px]" style={{ color: 'var(--text-muted)' }}>
            0.7s LCP
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded border p-1.5"
              style={{
                borderColor: n === 1 ? 'var(--accent-border)' : 'var(--border-primary)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div
                className="h-4 rounded-sm"
                style={{
                  backgroundColor: n === 1 ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                }}
              />
              <div
                className="mt-1.5 h-1.5 w-3/4 rounded"
                style={{ backgroundColor: 'var(--border-strong)' }}
              />
            </div>
          ))}
        </div>
        <div
          className="flex items-center justify-between gap-2 rounded border px-2 py-1"
          style={{
            borderColor: 'var(--accent-border)',
            backgroundColor: 'var(--accent-soft)',
          }}
        >
          <span className="font-mono-tech truncate text-[9px] font-semibold" style={{ color: 'var(--accent)' }}>
            2 ITEM // RP 68.000
          </span>
          <span
            className="font-mono-tech shrink-0 rounded px-1.5 py-0.5 text-[8px] font-bold"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
          >
            BAYAR QRIS
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'booking') {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech truncate text-[9px] uppercase" style={{ color: 'var(--accent)' }}>
            SLOT MATRIX // REAL-TIME
          </span>
          <span className="font-mono-tech shrink-0 text-[9px]" style={{ color: 'var(--text-muted)' }}>
            WA SYNC
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
          {['09:00', '10:30', '13:00', '15:30'].map((slot, idx) => (
            <div
              key={slot}
              className="font-mono-tech rounded border py-1.5 text-center text-[9px] font-semibold"
              style={{
                borderColor: idx === 1 ? 'var(--accent)' : 'var(--border-primary)',
                backgroundColor: idx === 1 ? 'var(--accent)' : 'var(--bg-surface)',
                color: idx === 1 ? 'var(--accent-contrast)' : 'var(--text-secondary)',
              }}
            >
              {slot}
            </div>
          ))}
        </div>
        <div
          className="flex items-center justify-between gap-2 rounded border px-2 py-1"
          style={{
            borderColor: 'var(--border-primary)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <span className="font-mono-tech truncate text-[9px]" style={{ color: 'var(--text-secondary)' }}>
            drg. Nadia • Slot Terkunci
          </span>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
        </div>
      </div>
    );
  }

  if (variant === 'estimator') {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech truncate text-[9px] uppercase" style={{ color: 'var(--accent)' }}>
            RAB ENGINE // 48 M²
          </span>
          <span className="font-mono-tech shrink-0 text-[9px]" style={{ color: 'var(--text-muted)' }}>
            PDF EXPORT
          </span>
        </div>
        <div className="space-y-1.5 rounded border p-2" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-surface)' }}>
          <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-elevated)' }}>
            <div className="h-full w-2/3 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
          </div>
          <div className="flex justify-between gap-2 font-mono-tech text-[9px]">
            <span style={{ color: 'var(--text-muted)' }}>GRADE: PREMIUM</span>
            <span style={{ color: 'var(--accent)' }}>RP 184 JT</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tech truncate text-[9px] uppercase" style={{ color: 'var(--accent)' }}>
          B2B RFQ PIPELINE
        </span>
        <span className="font-mono-tech shrink-0 text-[9px]" style={{ color: 'var(--text-muted)' }}>
          ISO-9001
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="min-w-0 rounded border p-1.5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-surface)' }}>
          <div className="font-mono-tech truncate text-[8px]" style={{ color: 'var(--text-muted)' }}>ARMADA AKTIF</div>
          <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--text-primary)' }}>42 UNIT</div>
        </div>
        <div className="min-w-0 rounded border p-1.5" style={{ borderColor: 'var(--accent-border)', backgroundColor: 'var(--accent-soft)' }}>
          <div className="font-mono-tech truncate text-[8px]" style={{ color: 'var(--accent)' }}>SUHU TERJAGA</div>
          <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--text-primary)' }}>-18°C SLA</div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onOpenConsultation,
}) => {
  const reduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'diff' | 'architecture'>('overview');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeProject) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeProject]);

  const openModal = (project: PortfolioItem, initialTab: 'overview' | 'diff' | 'architecture' = 'overview') => {
    hudAudio.playClick();
    triggerHaptic(10);
    setModalTab(initialTab);
    setActiveProject(project);
  };

  return (
    <section
      id="portfolio"
      className="w-full border-b py-12 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--border-primary)',
        backgroundColor: 'var(--bg-page)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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
                <Layers className="h-3.5 w-3.5 shrink-0" />
                01 // BLUEPRINT KARYA & STUDI KASUS
              </span>
              <h2
                className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Sistem Nyata yang Terbukti Menaikkan Omzet Klien
              </h2>
              <p
                className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                Klik kartu studi kasus untuk membedah slider interaktif Before vs After, arsitektur teknis,
                serta dampak bisnis yang dihasilkan.
              </p>
            </div>

            {/* Filter Pills — LayoutId Spring Pill */}
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      hudAudio.playToggle(true);
                      triggerHaptic(8);
                      setSelectedCategory(category);
                    }}
                    className="relative min-h-[38px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border-primary)',
                      backgroundColor: 'var(--bg-surface)',
                      color: isSelected ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="portfolio-cat-pill"
                        transition={HUD_SPRING}
                        className="absolute inset-0 rounded-[7px]"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </HudReveal>

        {/* Portfolio Grid */}
        <motion.div
          layout={!reduced}
          className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout={!reduced}
                initial={reduced ? undefined : { opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: HUD_EASE }}
              >
                <TactileSpotlightCard
                  onClick={() => openModal(project, 'overview')}
                  className="hud-panel hud-panel-interactive hud-reticle group h-full min-w-0 cursor-pointer rounded-2xl p-4 sm:p-6"
                >
                  {/* Card Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="font-mono-tech shrink-0 rounded px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--accent-border)',
                        }}
                      >
                        {project.code}
                      </span>
                      <span
                        className="font-mono-tech truncate text-[10px] font-medium sm:text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {project.category.toUpperCase()} • {project.year}
                      </span>
                    </div>

                    <span
                      className="font-mono-tech inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      <Zap className="h-3 w-3" />
                      LH {project.lighthouse}
                    </span>
                  </div>

                  {/* Title & Client */}
                  <h3
                    className="mt-3 text-base font-extrabold tracking-tight transition-colors sm:text-xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="font-mono-tech mt-0.5 truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                    {project.client}
                  </p>

                  {/* Miniature Wireframe Sandbox */}
                  <div
                    className="mt-4 rounded-xl border p-3 sm:p-3.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-primary)',
                    }}
                  >
                    <MiniatureBlueprint variant={project.wireframeVariant} />
                  </div>

                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.summary}
                  </p>

                  {/* Impact & Stack Footer */}
                  <div
                    className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                    style={{ borderColor: 'var(--border-primary)' }}
                  >
                    <div className="min-w-0">
                      <div
                        className="font-mono-tech tabular-nums text-lg font-extrabold sm:text-xl"
                        style={{ color: 'var(--accent)' }}
                      >
                        {project.impactMetric}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {project.impactLabel}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(project, 'diff');
                        }}
                        className="font-mono-tech rounded-lg border px-2.5 py-1.5 text-[10px] font-bold uppercase transition-colors hover:opacity-90"
                        style={{
                          borderColor: 'var(--accent-border)',
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        Before / After
                      </button>
                      <span
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold transition-transform group-hover:translate-x-0.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span>Blueprint</span>
                        <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                      </span>
                    </div>
                  </div>
                </TactileSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive 3-Tab Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-4"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Detail Blueprint ${activeProject.title}`}
          >
            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={HUD_SPRING}
              className="hud-panel hud-reticle max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div
                className="flex items-start justify-between gap-3 border-b px-4 py-3.5 sm:px-6 sm:py-4"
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
                      {activeProject.code} // {activeProject.category.toUpperCase()}
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      LCP {activeProject.loadTime}
                    </span>
                  </div>
                  <h3
                    className="mt-1.5 text-lg font-extrabold tracking-tight sm:text-xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {activeProject.client}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    setActiveProject(null);
                  }}
                  className="btn-tech-outline flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  aria-label="Tutup studi kasus"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 3-Tab Switcher — Scrollable cleanly on 360px */}
              <div
                className="no-scrollbar flex gap-1.5 overflow-x-auto border-b px-4 py-2.5 sm:px-6"
                style={{
                  borderColor: 'var(--border-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {[
                  { id: 'overview' as const, label: 'Ringkasan & Dampak' },
                  { id: 'diff' as const, label: 'Slider Before vs After' },
                  { id: 'architecture' as const, label: 'Arsitektur & Stack' },
                ].map((tab) => {
                  const isSelected = modalTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        hudAudio.playToggle(true);
                        triggerHaptic(8);
                        setModalTab(tab.id);
                      }}
                      className="relative min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                      style={{
                        color: isSelected ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                      }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="portfolio-modal-tab"
                          transition={HUD_SPRING}
                          className="absolute inset-0 rounded-lg"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6">
                {modalTab === 'overview' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-3 sm:gap-3">
                      <div
                        className="rounded-xl border p-3.5"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                        }}
                      >
                        <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--accent)' }}>
                          DAMPAK UTAMA
                        </div>
                        <div className="font-mono-tech tabular-nums mt-1 text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                          {activeProject.impactMetric}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          {activeProject.impactLabel}
                        </div>
                      </div>
                      <div
                        className="rounded-xl border p-3.5"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-primary)',
                        }}
                      >
                        <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                          LIGHTHOUSE
                        </div>
                        <div className="font-mono-tech tabular-nums mt-1 text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                          {activeProject.lighthouse}/100
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          Skor Performa
                        </div>
                      </div>
                      <div
                        className="rounded-xl border p-3.5"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-primary)',
                        }}
                      >
                        <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                          KECEPATAN
                        </div>
                        <div className="font-mono-tech tabular-nums mt-1 text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                          {activeProject.loadTime}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          First Load LCP
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {activeProject.summary}
                    </p>

                    <div>
                      <h4
                        className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        DELIVERABLES TERPASANG
                      </h4>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                        {activeProject.deliverables.map((del) => (
                          <div
                            key={del}
                            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium"
                            style={{
                              borderColor: 'var(--border-primary)',
                              backgroundColor: 'var(--bg-elevated)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === 'diff' && <BeforeAfterSlider project={activeProject} />}

                {modalTab === 'architecture' && (
                  <div className="space-y-4">
                    <div
                      className="rounded-xl border p-4"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-primary)',
                      }}
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <Terminal className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span className="font-mono-tech text-xs font-bold uppercase" style={{ color: 'var(--text-primary)' }}>
                          CATATAN IMPLEMENTASI ENGINEERING
                        </span>
                      </div>
                      <ul className="space-y-2.5">
                        {activeProject.architectureNotes.map((note) => (
                          <li key={note} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            <Cpu className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="font-mono-tech mb-2 text-[11px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                        TECH STACK UTAMA
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech rounded-lg border px-2.5 py-1 text-xs font-semibold"
                            style={{
                              borderColor: 'var(--accent-border)',
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Footer CTA */}
                <div
                  className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center"
                  style={{ borderColor: 'var(--border-primary)' }}
                >
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                    <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>Blueprint ini dapat disesuaikan untuk skala bisnis Anda.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const projectTitle = activeProject.title;
                      setActiveProject(null);
                      hudAudio.playClick();
                      onOpenConsultation({
                        source: `Blueprint ${activeProject.code}`,
                        packageName: 'Custom Commerce & Web App (Rp 12,5 jt+)',
                        notes: `Saya ingin sistem dengan standar seperti studi kasus: ${projectTitle}.`,
                      });
                    }}
                    className="btn-tech-primary min-h-[44px] w-full rounded-xl px-5 py-2.5 text-xs sm:w-auto"
                  >
                    <span>Buat Sistem Seperti Ini</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
