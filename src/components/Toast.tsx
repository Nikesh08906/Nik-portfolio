import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { ToastContext } from './toast-context';

interface ToastItem {
  id: number;
  message: string;
}

/** Minimal toast system: one message at a time, announced politely to screen readers. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((message: string) => {
    window.clearTimeout(timer.current);
    setToast({ id: Date.now(), message });
    // longer messages stay up longer so they can be read in full
    timer.current = window.setTimeout(() => setToast(null), Math.min(7000, 2200 + message.length * 45));
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-5 z-[70] flex justify-center px-4"
      >
        <AnimatePresence>
          {toast && (
            <motion.p
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 rounded-full border border-accent/30 bg-surface/95 px-4 py-2.5 text-sm text-text shadow-[0_10px_40px_-10px_rgb(60_232_255/0.35)] backdrop-blur-md"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {toast.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
