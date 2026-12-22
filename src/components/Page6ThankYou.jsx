import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Share2, X } from 'lucide-react';
import { BananaLeavesCorner, DiamondDivider, LotusEmblem, MarigoldString } from './Motifs';

/**
 * Page 6: Fluid Responsive Thank You & Elephant Vignette
 *   - All corner accents scale smoothly with `clamp()` combining `vw` & `svh`.
 *   - Generous top/bottom safe spacing on narrow/short screens; spacious centered layout on desktops.
 */
export default function Page6ThankYou({ config, onReplay, onShare, onClose }) {
  return (
    <footer
      id="page-6"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-transparent px-[clamp(16px,5vw,32px)] pb-[clamp(145px,32svh,235px)] pt-[clamp(110px,22svh,148px)] text-center lg:pb-[clamp(64px,10svh,100px)] lg:pt-[clamp(64px,10svh,100px)]"
    >
      {/* Subtle organic watercolor wash */}
      <div aria-hidden="true" className="section-wash-left pointer-events-none absolute inset-0 z-0" />

      {/* Top Right: Hanging brass diya flanked by marigold strings */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95 }}
        className="pointer-events-none absolute right-[clamp(4px,1vw,14px)] top-0 z-10 flex items-start justify-end"
      >
        <MarigoldString height={150} className="h-auto w-[clamp(14px,3.2vw,24px)]" />
        <div className="hanging-pivot animate-bell-sway-slow relative -mx-1">
          <div
            aria-hidden="true"
            className="animate-diya-glow absolute bottom-6 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-[#ffd272]/42 blur-xl sm:bottom-12 sm:h-20 sm:w-20"
          />
          <img
            src={config.images.hangingDiya}
            alt="Hanging brass oil diya lamp"
            className="relative w-[clamp(64px,min(15vw,21svh),172px)] select-none object-contain"
          />
        </div>
        <MarigoldString height={180} className="h-auto w-[clamp(14px,3.2vw,24px)]" />
      </motion.div>

      {/* Center Content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-[520px] flex-col items-center"
      >
        <h2 className="script-ink px-2 font-script text-[clamp(2.9rem,11vw,5.5rem)] leading-[1.08]">
          {config.copy.thankYouHeading}
        </h2>

        <LotusEmblem className="mt-1 h-auto w-[clamp(44px,10vw,64px)] text-[#6d4f38]" />

        <p className="mt-4 max-w-[440px] font-serif text-[clamp(1rem,3.6vw,1.45rem)] italic leading-relaxed text-[#463020]">
          {config.copy.thankYouMessage}
        </p>

        <DiamondDivider className="mt-5 w-[min(78%,320px)]" />

        {/* 2-over-1 Pill Buttons */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onReplay}
              className="pill-outline inline-flex min-w-[116px] items-center justify-center gap-2 rounded-full px-[clamp(20px,5vw,32px)] py-2.5 font-serif text-[clamp(0.9rem,3.2vw,1.12rem)] font-medium tracking-[0.05em] sm:py-3.5"
            >
              <RotateCcw className="h-4 w-4 text-[#6d4f38]" strokeWidth={1.8} />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={onShare}
              className="pill-outline inline-flex min-w-[116px] items-center justify-center gap-2 rounded-full px-[clamp(20px,5vw,32px)] py-2.5 font-serif text-[clamp(0.9rem,3.2vw,1.12rem)] font-medium tracking-[0.05em] sm:py-3.5"
            >
              <Share2 className="h-4 w-4 text-[#6d4f38]" strokeWidth={1.8} />
              <span>Share</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="pill-outline inline-flex min-w-[116px] items-center justify-center gap-2 rounded-full px-[clamp(22px,5.5vw,32px)] py-2.5 font-serif text-[clamp(0.9rem,3.2vw,1.12rem)] font-medium tracking-[0.05em] sm:py-3.5"
          >
            <X className="h-4 w-4 text-[#6d4f38]" strokeWidth={1.8} />
            <span>Close</span>
          </button>
        </div>
      </motion.div>

      {/* Subtle botanical leaves bottom-right */}
      <div className="pointer-events-none absolute bottom-0 right-[-14px] z-[6] opacity-45">
        <BananaLeavesCorner side="right" className="h-auto w-[clamp(96px,22vw,224px)]" />
      </div>

      {/* Bottom Left Corner: Elephant Table Vignette */}
      <motion.img
        src={config.images.elephantTable}
        alt="Antique brass elephant figurine on carved wooden side table with brass jasmine pot and marigold basket"
        initial={{ opacity: 0, x: -18, y: 12 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, delay: 0.12 }}
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-[clamp(132px,min(34vw,30svh),350px)] select-none object-contain"
      />
    </footer>
  );
}
