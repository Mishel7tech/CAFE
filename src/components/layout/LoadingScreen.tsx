import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { prefersReducedMotion } from '../../lib/utils';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => setVisible(false), 180);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0907] text-[#FAF6F0] px-6"
          aria-label="Loading Nothing Before Coffee"
        >
          {/* Minimal Vector Cup + Rising Steam */}
          <div className="relative flex flex-col items-center mb-6">
            <div className="flex items-end gap-2 mb-1.5 h-8">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: [0, 0.75, 0], y: [6, -14] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.25,
                    ease: 'easeOut',
                  }}
                  className="w-0.5 h-5 rounded-full bg-[#E5B869]"
                />
              ))}
            </div>
            <svg
              width="52"
              height="44"
              viewBox="0 0 52 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M7 10H37V24C37 32.2843 30.2843 39 22 39C13.7157 39 7 32.2843 7 24V10Z"
                stroke="#E5B869"
                strokeWidth="2"
              />
              <path
                d="M37 14H41.5C44.5376 14 47 16.4624 47 19.5C47 22.5376 44.5376 25 41.5 25H37"
                stroke="#E5B869"
                strokeWidth="2"
              />
              <line x1="4" y1="42" x2="40" y2="42" stroke="#C68642" strokeWidth="2" />
            </svg>
          </div>

          <p className="font-display text-2xl tracking-wide text-[#FAF6F0] mb-4">
            Nothing Before Coffee
          </p>

          <div className="w-48 h-0.5 bg-[#2B1D16] overflow-hidden rounded-full">
            <div
              className="h-full bg-[#E5B869] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs text-[#EFE6DA]/60 tabular-nums">
            Calibrating extraction · {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
