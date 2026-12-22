import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-[60] flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full border border-gold/60 bg-maroon-dark/95 px-4 py-2 font-serif text-xs tracking-[0.05em] text-parchment shadow-lg backdrop-blur-md sm:px-5 sm:py-2.5 sm:text-sm sm:tracking-[0.06em]"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-light" strokeWidth={1.8} />
          <span className="truncate">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
