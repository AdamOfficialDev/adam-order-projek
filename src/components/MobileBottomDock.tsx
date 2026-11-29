import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, Calculator, Layers, MessageSquare } from 'lucide-react';
import { ConsultationPrefill } from '../data/agencyData';
import { hudAudio } from '../utils/hudAudio';
import { triggerHaptic } from '../utils/microFx';
import { scrollToSection } from '../utils/useLenisScroll';
import { HUD_SPRING } from './MotionPrimitives';

interface MobileBottomDockProps {
  onOpenConsultation: (prefill?: ConsultationPrefill) => void;
  hidden?: boolean;
}

const DOCK_ITEMS = [
  { id: 'portfolio', label: 'Karya', icon: Layers },
  { id: 'roi', label: 'ROI', icon: Calculator },
  { id: 'tracker', label: 'Tracker', icon: Activity },
];

export const MobileBottomDock: React.FC<MobileBottomDockProps> = ({
  onOpenConsultation,
  hidden = false,
}) => {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('portfolio');

  useEffect(() => {
    const sections = DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <motion.nav
      aria-label="Navigasi cepat mobile"
      initial={reduced ? undefined : { y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={HUD_SPRING}
      className="fixed bottom-0 left-0 right-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div
        className="mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                hudAudio.playClick();
                triggerHaptic(8);
                setActiveId(item.id);
                scrollToSection(item.id);
              }}
              className="relative flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 text-[10px] font-semibold transition-colors"
              style={{
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-dock-active"
                  transition={HUD_SPRING}
                  className="absolute inset-0 rounded-xl"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                  }}
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            hudAudio.playClick();
            triggerHaptic(12);
            onOpenConsultation({ source: 'Mobile Bottom Dock' });
          }}
          className="btn-tech-primary min-h-[44px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Konsultasi</span>
        </button>
      </div>
    </motion.nav>
  );
};
