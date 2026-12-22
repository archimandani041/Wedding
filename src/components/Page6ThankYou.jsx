import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Share2, X } from 'lucide-react';
import { BananaLeavesCorner, DiamondDivider, LotusEmblem, MarigoldString } from './Motifs';

/**
 * Page 6: Thank You & Elephant Vignette (Exact match to video frames 00:12 – 00:14)
 *   - Full-width responsive layout
 *   - Top Right: Hanging brass oil diya lamp flanked by marigold floral strings
 *   - Center: "Thank You" script / LotusEmblem / message / DiamondDivider /
 *     2-over-1 pill buttons (Replay | Share, Close) — no extra hashtag line
 *   - Bottom Left: Prominent antique brass elephant figurine on carved wooden side table
 */
export default function Page6ThankYou({ config, onReplay, onShare, onClose }) {
  return (
    <footer
      id="page-6"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-transparent px-6 pb-56 pt-16 text-center sm:pb-64 sm:pt-20"
    >
      {/* Subtle organic watercolor wash */}
      <div aria-hidden="true" className="section-wash-left pointer-events-none absolute inset-0 z-0" />

      {/* Top Right: Hanging brass diya flush at top-0 right-0 flanked by marigold strings */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95 }}
        className="pointer-events-none absolute right-1 top-0 z-10 flex items-start justify-end sm:right-3"
      >
        <MarigoldString height={150} className="h-36 w-5 sm:h-48 sm:w-6" />
        <div className="hanging-pivot animate-bell-sway-slow relative -mx-1">
          <div
            aria-hidden="true"
            className="animate-diya-glow absolute bottom-8 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-[#ffd272]/42 blur-xl sm:bottom-12 sm:h-20 sm:w-20"
          />
          <img
            src={config.images.hangingDiya}
            alt="Hanging brass oil diya lamp"
            className="relative w-28 select-none object-contain sm:w-36 md:w-44"
          />
        </div>
        <MarigoldString height={180} className="h-44 w-5 sm:h-56 sm:w-6" />
      </motion.div>

      {/* Center Content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto my-auto flex w-full max-w-[460px] flex-col items-center pt-10 sm:max-w-[520px]"
      >
        <h2 className="script-ink px-2 font-script text-[3.8rem] leading-[1.08] sm:text-[4.8rem] md:text-[5.5rem]">
          {config.copy.thankYouHeading}
        </h2>

        <LotusEmblem className="mt-1 h-8 w-14 text-[#6d4f38] sm:h-9 sm:w-16" />

        <p className="mt-4 max-w-[360px] font-serif text-lg italic leading-relaxed text-[#463020] sm:mt-5 sm:max-w-[440px] sm:text-xl md:text-2xl">
          {config.copy.thankYouMessage}
        </p>

        <DiamondDivider className="mt-5 w-[74%] max-w-[260px] sm:mt-6 sm:max-w-[320px]" />

        {/* Exact 2-over-1 Pill Buttons matching video frames 00:12–00:14 */}
        <div className="mt-6 flex flex-col items-center gap-3 sm:mt-7 sm:gap-3.5">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onReplay}
              className="pill-outline inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-serif text-base font-medium tracking-[0.05em] sm:px-8 sm:py-3.5 sm:text-lg"
            >
              <RotateCcw className="h-4 w-4 text-[#6d4f38]" strokeWidth={1.8} />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={onShare}
              className="pill-outline inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-serif text-base font-medium tracking-[0.05em] sm:px-8 sm:py-3.5 sm:text-lg"
            >
              <Share2 className="h-4 w-4 text-[#6d4f38]" strokeWidth={1.8} />
              <span>Share</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="pill-outline inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-serif text-base font-medium tracking-[0.05em] sm:px-8 sm:py-3.5 sm:text-lg"
          >
            <X className="h-4 w-4 text-[#6d4f38]" strokeWidth={1.8} />
            <span>Close</span>
          </button>
        </div>
      </motion.div>

      {/* Subtle botanical leaves bottom-right for balanced tablet/desktop framing */}
      <div className="pointer-events-none absolute bottom-0 right-[-14px] z-[6] opacity-45">
        <BananaLeavesCorner side="right" className="h-36 w-36 sm:h-48 sm:w-48 md:h-56 md:w-56" />
      </div>

      {/* Bottom Left Corner: Rich Prominent Elephant Table Vignette */}
      <motion.img
        src={config.images.elephantTable}
        alt="Antique brass elephant figurine on carved wooden side table with brass jasmine pot and marigold basket"
        initial={{ opacity: 0, x: -18, y: 12 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, delay: 0.12 }}
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-56 select-none object-contain sm:w-72 md:w-80 lg:w-96"
      />
    </footer>
  );
}
