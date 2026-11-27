import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  GitBranch,
  HelpCircle,
  Quote,
  Terminal,
} from 'lucide-react';
import {
  ConsultationPrefill,
  FAQ_ITEMS,
  PROCESS_STEPS,
  TESTIMONIALS,
} from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';

interface ProcessFaqSectionProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
}

export const ProcessFaqSection: React.FC<ProcessFaqSectionProps> = ({
  onOpenConsultation,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id ?? 'faq-1');

  return (
    <>
      {/* SECTION 05: ENGINEERING PROCESS & CLIENT VALIDATION */}
      <section
        id="process"
        className="bg-architect-grid border-b py-16 sm:py-24"
        style={{
          borderColor: 'var(--border-primary)',
          backgroundColor: 'var(--bg-page)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sticky Left Intro */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <span
                  className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    border: '1px solid var(--accent-border)',
                  }}
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  05 // PIPELINE EKSEKUSI TERUKUR
                </span>
                <h2
                  className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Dari Blueprint Hingga Tayang dengan Kontrol Penuh
                </h2>
                <p
                  className="mt-3 text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Tidak ada proses gelap atau jadwal molor tanpa kabar. Anda memantau
                  progres di setiap fase melalui link staging preview real-time.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    hudAudio.playClick();
                    onOpenConsultation({ source: 'Process Pipeline CTA' });
                  }}
                  className="btn-tech-primary mt-6 rounded-xl px-5 py-3 text-xs"
                >
                  <span>Jadwalkan Sesi Discovery Gratis</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right 4-Step Pipeline */}
            <div className="space-y-4 lg:col-span-7">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="hud-panel hud-panel-interactive hud-reticle rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono-tech rounded px-2 py-0.5 text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }}
                      >
                        {item.step}
                      </span>
                      <span
                        className="font-mono-tech text-xs font-bold tracking-wider"
                        style={{ color: 'var(--accent)' }}
                      >
                        {item.phase}
                      </span>
                    </div>
                    <span
                      className="font-mono-tech rounded border px-2.5 py-0.5 text-[11px]"
                      style={{
                        borderColor: 'var(--border-primary)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item.duration}
                    </span>
                  </div>

                  <h3
                    className="mt-3 text-lg font-extrabold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.deliverables.map((del) => (
                      <span
                        key={del}
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px]"
                        style={{
                          borderColor: 'var(--border-primary)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Terminal className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Telemetry Testimonials */}
          <div className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <span
                className="font-mono-tech text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                VALIDASI KLIEN & DAMPAK TERVERIFIKASI
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="hud-panel hud-reticle flex flex-col justify-between rounded-2xl p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                      <span
                        className="font-mono-tech rounded px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--accent-border)',
                        }}
                      >
                        {t.impact}
                      </span>
                    </div>
                    <p
                      className="mt-4 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center gap-3 border-t pt-4"
                    style={{ borderColor: 'var(--border-primary)' }}
                  >
                    <div
                      className="font-mono-tech flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent)',
                      }}
                    >
                      {t.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {t.author}
                      </div>
                      <div className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                        {t.role} • {t.company}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: FAQ ACCORDION */}
      <section
        id="faq"
        className="py-16 sm:py-24"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span
              className="font-mono-tech inline-flex items-center gap-2 rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
              }}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              06 // DOKUMENTASI & FAQ
            </span>
            <h2
              className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Semua hal teknis dan komersial dijelaskan secara transparan di depan.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl transition-all ${
                    isOpen ? 'hud-accent-panel' : 'hud-panel'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      hudAudio.playToggle(!isOpen);
                      setOpenFaqId(isOpen ? '' : faq.id);
                    }}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    aria-expanded={isOpen}
                  >
                    <span
                      className="text-sm font-bold sm:text-base"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="h-4.5 w-4.5 shrink-0 transition-transform duration-200"
                      style={{
                        color: isOpen ? 'var(--accent)' : 'var(--text-muted)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className="border-t px-5 py-4 text-sm leading-relaxed sm:px-6"
                      style={{
                        borderColor: 'var(--border-primary)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
