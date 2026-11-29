import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Clock3,
  Cpu,
  Quote,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  ConsultationPrefill,
  FAQ_ITEMS,
  PROCESS_STEPS,
  TESTIMONIALS,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';
import {
  HUD_EASE,
  HUD_SPRING,
  HudReveal,
  TactileSpotlightCard,
} from './MotionPrimitives';

interface ProcessFaqSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
}

export const ProcessFaqSection: React.FC<ProcessFaqSectionProps> = ({
  onOpenConsultation,
}) => {
  const reduced = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <>
      {/* SECTION 05: ENGINEERING PIPELINE & TESTIMONIALS */}
      <section
        id="process"
        className="border-t border-[var(--border-primary)] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Left Overview */}
            <div className="min-w-0 lg:col-span-5">
              <HudReveal className="lg:sticky lg:top-24">
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  <span>05 // DELIVERY PIPELINE</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  Proses Eksekusi Presisi dari Blueprint ke Production.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Setiap fase memiliki milestone terukur, link staging yang bisa Anda pantau real-time,
                  dan serah terima penuh seluruh aset digital.
                </p>

                <TactileSpotlightCard className="surface-card hud-reticle mt-6 p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    <Cpu className="h-3.5 w-3.5 shrink-0" />
                    <span>Standard Operating SLA</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="min-w-0 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-elevated)] p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Kepemilikan
                      </p>
                      <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                        100% Milik Klien
                      </p>
                    </div>
                    <div className="min-w-0 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-elevated)] p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Skema Bayar
                      </p>
                      <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                        DP 50% / Lunas 50%
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    onClick={() => {
                      hudAudio.playClick();
                      triggerHaptic(10);
                      onOpenConsultation({
                        source: 'Delivery Pipeline CTA',
                        notes: 'Ingin menjadwalkan sesi discovery blueprint proyek website UMKM.',
                      });
                    }}
                    className="btn-accent mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold"
                  >
                    Jadwalkan Discovery Call
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </motion.button>
                </TactileSpotlightCard>
              </HudReveal>
            </div>

            {/* Right 4-Step Pipeline */}
            <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-7">
              {(PROCESS_STEPS ?? []).map((item, idx) => (
                <HudReveal key={item.step} delay={idx * 0.05}>
                  <TactileSpotlightCard className="surface-card surface-card-interactive p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs font-bold text-[var(--accent)]">
                          {item.step}
                        </span>
                        <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                          PHASE // {item.phase}
                        </span>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                        <Clock3 className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-bold tracking-tight sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-primary)] pt-3.5">
                      {(item.deliverables ?? []).map((del) => (
                        <span
                          key={del}
                          className="rounded-md border border-[var(--border-primary)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          + {del}
                        </span>
                      ))}
                    </div>
                  </TactileSpotlightCard>
                </HudReveal>
              ))}
            </div>
          </div>

          {/* Client Validation Telemetry */}
          <div className="mt-14 sm:mt-20">
            <HudReveal>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                    CLIENT VALIDATION LOG
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                    Dampak Terukur di Bisnis Klien UMKM
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  VERIFIED PRODUCTION DEPLOYMENTS
                </span>
              </div>
            </HudReveal>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
              {(TESTIMONIALS ?? []).map((t, idx) => (
                <HudReveal key={t.id} delay={idx * 0.06} className="flex">
                  <TactileSpotlightCard className="surface-card hud-reticle flex w-full min-w-0 flex-col justify-between p-4 sm:p-6">
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                        <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                          {t.impact}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-primary)] pt-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--bg-elevated)] font-mono text-xs font-bold text-[var(--text-primary)]">
                        {t.avatarInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                          {t.author}
                        </p>
                        <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                          {t.role} · {t.company}
                        </p>
                      </div>
                    </div>
                  </TactileSpotlightCard>
                </HudReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: FAQ */}
      <section
        id="faq"
        className="border-t border-[var(--border-primary)] py-14 sm:py-20 lg:py-24"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <HudReveal className="min-w-0 lg:col-span-5">
              <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                <span>06 // KNOWLEDGE BASE</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Pertanyaan yang Sering Ditanyakan.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Transparansi teknis dan operasional sebelum kita mulai membangun website bisnis Anda.
              </p>

              <TactileSpotlightCard className="surface-card mt-6 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      Masih punya pertanyaan teknis spesifik?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Konsultasikan kebutuhan integrasi API, migrasi domain, atau alur order khusus langsung dengan tim engineer kami.
                    </p>
                    <motion.button
                      type="button"
                      whileTap={reduced ? undefined : { scale: 0.98 }}
                      onClick={() => {
                        hudAudio.playClick();
                        triggerHaptic(10);
                        onOpenConsultation({
                          source: 'FAQ Technical Inquiry',
                          notes: 'Saya ingin menanyakan detail teknis mengenai proyek website UMKM.',
                        });
                      }}
                      className="btn-outline mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-semibold"
                    >
                      <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                      Tanya Engineer
                    </motion.button>
                  </div>
                </div>
              </TactileSpotlightCard>
            </HudReveal>

            <div className="min-w-0 space-y-3 lg:col-span-7">
              {(FAQ_ITEMS ?? []).map((item, idx) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`surface-card overflow-hidden transition-colors ${
                      isOpen ? 'border-[var(--accent-border)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        hudAudio.playToggle(!isOpen);
                        triggerHaptic(8);
                        setOpenFaqId(isOpen ? null : item.id);
                      }}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-3 p-4 text-left sm:p-5"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-[var(--accent)]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-bold leading-snug text-[var(--text-primary)] sm:text-base">
                          {item.question}
                        </span>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={HUD_SPRING}
                        className="inline-flex shrink-0"
                        style={{ color: isOpen ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduced ? undefined : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: HUD_EASE }}
                          className="overflow-hidden border-t border-[var(--border-primary)] bg-[var(--bg-elevated)]/60"
                        >
                          <div className="px-4 py-3.5 sm:px-5 sm:py-4">
                            <p className="pl-7 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
