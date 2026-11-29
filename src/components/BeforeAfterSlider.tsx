import React, { useCallback, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MoveHorizontal,
  Sparkles,
  Timer,
} from 'lucide-react';
import { PORTFOLIO_METRICS_MAP, PortfolioItem } from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';

interface BeforeAfterSliderProps {
  project: PortfolioItem;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ project }) => {
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const metrics = PORTFOLIO_METRICS_MAP[project.id] ?? [];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(6, Math.min(94, Math.round(raw)));
    setSplitPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    triggerHaptic(8);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    hudAudio.playToggle(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(6, prev - 6));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(94, prev + 6));
    }
  };

  const setPreset = (target: number) => {
    hudAudio.playClick();
    triggerHaptic(8);
    setSplitPercent(target);
  };

  return (
    <div className="space-y-4">
      {/* Quick Preset & Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="font-mono-tech rounded px-2 py-0.5 text-[10px] font-bold uppercase"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
              border: '1px solid var(--accent-border)',
            }}
          >
            INTERACTIVE DIFF // {splitPercent}%
          </span>
          <span className="hidden text-[11px] sm:inline" style={{ color: 'var(--text-muted)' }}>
            Geser pembatas untuk membandingkan arsitektur lama vs baru
          </span>
        </div>

        <div className="flex items-center gap-1">
          {[
            { label: 'Sebelum', value: 88 },
            { label: '50/50', value: 50 },
            { label: 'Sesudah', value: 12 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setPreset(preset.value)}
              className="font-mono-tech min-h-[30px] rounded-md border px-2 py-1 text-[10px] font-semibold transition-colors"
              style={{
                borderColor: 'var(--border-primary)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* GPU-Composited Comparison Viewport */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Perbandingan Before vs After"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={splitPercent}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative h-[265px] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border touch-pan-y focus:outline-none sm:h-[250px]"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        {/* LAYER B (BASE): SESUDAH / ARSITEKTUR BARU */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono-tech inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-bold uppercase"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Sparkles className="h-3 w-3" />
              SESUDAH // ADAM DEV SYSTEM
            </span>
            <span className="font-mono-tech text-[10px] font-bold" style={{ color: 'var(--accent)' }}>
              LH {project.lighthouse} • {project.loadTime}
            </span>
          </div>

          {/* Engineered UI Preview */}
          <div className="my-auto grid gap-2.5 sm:grid-cols-2">
            <div
              className="rounded-lg border p-3"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
              }}
            >
              <div className="font-mono-tech text-[9px] font-bold uppercase" style={{ color: 'var(--accent)' }}>
                OUTCOME BISNIS
              </div>
              <p className="mt-1.5 text-xs font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {project.afterState}
              </p>
            </div>

            <div
              className="hidden flex-col justify-between rounded-lg border p-3 sm:flex"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-primary)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[9px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  DELIVERABLES AKTIF
                </span>
                <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              </div>
              <div className="mt-2 space-y-1.5">
                {project.deliverables.slice(0, 3).map((d) => (
                  <div key={d} className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    <span className="truncate">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-2.5" style={{ borderColor: 'var(--border-primary)' }}>
            <span className="font-mono-tech text-[10px] font-semibold" style={{ color: 'var(--accent)' }}>
              DAMPAK: {project.impactMetric} {project.impactLabel}
            </span>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
              60FPS EDGE READY
            </span>
          </div>
        </div>

        {/* LAYER A (OVERLAY): SEBELUM / MANUAL LEGACY — Clipped via GPU clip-path */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
            willChange: 'clip-path',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono-tech inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10px] font-bold uppercase"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-muted)',
              }}
            >
              <AlertTriangle className="h-3 w-3" />
              SEBELUM // ALUR MANUAL
            </span>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
              BOTTLENECK LAMA
            </span>
          </div>

          <div className="my-auto grid gap-2.5 sm:grid-cols-2">
            <div
              className="rounded-lg border border-dashed p-3"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="font-mono-tech text-[9px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                MASALAH OPERASIONAL
              </div>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.beforeState}
              </p>
            </div>

            <div
              className="hidden flex-col justify-between rounded-lg border border-dashed p-3 opacity-80 sm:flex"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[9px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  RESPON LAMBAT
                </span>
                <Timer className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
              </div>
              <div className="mt-2 space-y-2">
                <div className="h-2 w-4/5 rounded" style={{ backgroundColor: 'var(--border-primary)' }} />
                <div className="h-2 w-3/5 rounded" style={{ backgroundColor: 'var(--border-primary)' }} />
                <div className="h-2 w-2/3 rounded" style={{ backgroundColor: 'var(--border-primary)' }} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-2.5" style={{ borderColor: 'var(--border-primary)' }}>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
              KONVERSI TERTAHAN & CHAT MENUMPUK
            </span>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
              MANUAL FLOW
            </span>
          </div>
        </div>

        {/* DRAG HANDLE DIVIDER */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 top-0 z-10 w-[2px]"
          style={{
            left: `${splitPercent}%`,
            transform: 'translateX(-50%)',
            backgroundColor: 'var(--accent)',
          }}
        >
          <div
            className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-lg transition-transform"
            style={{
              backgroundColor: 'var(--accent)',
              borderColor: 'var(--bg-surface)',
              color: 'var(--accent-contrast)',
              transform: `translate(-50%, -50%) scale(${isDragging ? 1.12 : 1})`,
            }}
          >
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Quantified Diff Matrix */}
      {metrics.length > 0 && (
        <div className="grid gap-2.5 sm:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border p-3"
              style={{
                borderColor: 'var(--border-primary)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <div className="font-mono-tech text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                {m.label}
              </div>
              <div className="mt-1.5 text-[11px] line-through" style={{ color: 'var(--text-muted)' }}>
                {m.before}
              </div>
              <div className="mt-0.5 text-xs font-bold" style={{ color: 'var(--accent)' }}>
                {m.after}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
