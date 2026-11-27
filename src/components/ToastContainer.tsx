import React from 'react';
import { CheckCircle2, Info, Terminal, X } from 'lucide-react';
import { hudAudio } from '../utils/hudAudio';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  code?: string;
  variant?: 'accent' | 'neutral';
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed top-16 right-3 z-[90] flex w-[calc(100vw-1.5rem)] max-w-sm flex-col gap-2 sm:top-auto sm:bottom-20 sm:right-6"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const isAccent = toast.variant !== 'neutral';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-toast-in rounded-xl p-3.5 shadow-2xl backdrop-blur-md ${
              isAccent ? 'hud-accent-panel' : 'hud-panel'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: isAccent ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  color: isAccent ? 'var(--accent)' : 'var(--text-primary)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                {isAccent ? <CheckCircle2 className="h-4 w-4" /> : <Info className="h-4 w-4" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono-tech inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Terminal className="h-3 w-3" />
                    {toast.code || 'SYS // OK'}
                  </span>
                </div>
                <p
                  className="mt-0.5 text-sm font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {toast.title}
                </p>
                {toast.description && (
                  <p
                    className="mt-0.5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {toast.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  hudAudio.playClick();
                  onDismiss(toast.id);
                }}
                className="rounded-lg p-1 transition-colors hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Tutup notifikasi"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
