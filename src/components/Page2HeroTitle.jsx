import React from 'react';
import { motion } from 'framer-motion';
import { CloudSwirl, HeroLotusDivider } from './Motifs';

/**
 * Page 2: Fluid Responsive Hero Title Reveal
 *   - Uses normal vertical flex flow (Om -> Title Stack -> Clasped Hands) so NOTHING ever overlaps
 *     or gets cropped on any viewport (320px phones, tablets, landscape, laptops, wide desktops).
 *   - Original Om emblem, temple bells, and clasped hands assets kept completely untouched.
 *   - Bold "THE WEDDING OF" + two crisp fine-line lotus dividers matching reference image.
 */
export default function Page2HeroTitle({ config, heroVisible = true, replayKey = 0 }) {
  return (
    <section
      id="page-2"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-transparent pt-[clamp(10px,2svh,24px)]"
    >
      {/* Subtle organic watercolor edge wash */}
      <div aria-hidden="true" className="section-wash-left pointer-events-none absolute inset-0 z-0" />

      {/* Faint golden cloud swirl on left edge */}
      <div className="pointer-events-none absolute left-[-10px] top-[34%] z-[2] opacity-45">
        <CloudSwirl className="h-auto w-[clamp(110px,20vw,210px)] -scale-x-100" />
      </div>

      {/* Top Right: Hanging Antique Brass Temple Bells flush at top-0 right-0 (original asset) */}
      <motion.div
        key={`p2-bells-${replayKey}`}
        initial={{ opacity: 0, y: -24 }}
        animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
        transition={{ duration: 1.0, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-0 top-0 z-20"
      >
        <div className="hanging-pivot animate-bell-sway">
          <img
            src={config.images.templeBells}
            alt="Hanging antique brass temple bells"
            className="w-[clamp(78px,min(22vw,24svh),205px)] select-none object-contain opacity-100"
          />
        </div>
      </motion.div>

      {/* Top Center: Sacred Om Emblem (original asset) */}
      <motion.div
        key={`p2-om-${replayKey}`}
        initial={{ opacity: 0, y: -14, scale: 0.92 }}
        animate={heroVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -14, scale: 0.92 }}
        transition={{ duration: 0.95, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full shrink-0 justify-center pt-1"
      >
        <img
          src={config.images.omSymbol}
          alt="Sacred Om symbol"
          className="w-[clamp(62px,min(17vw,12svh),110px)] select-none object-contain mix-blend-multiply"
        />
      </motion.div>

      {/* Center Typography Stack — flex-1 centers harmoniously between Om above & Hands below */}
      <motion.div
        key={`p2-title-${replayKey}`}
        initial={{ opacity: 0, y: 20 }}
        animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full max-w-[560px] flex-1 flex-col items-center justify-center px-5 py-[clamp(6px,1.5svh,18px)] text-center"
      >
        <p className="font-serif text-[clamp(0.92rem,min(3.8vw,2.4svh),1.4rem)] font-bold uppercase leading-none tracking-[clamp(0.18em,0.6vw,0.28em)] text-[#3a1f12]">
          {config.copy.heroEyebrow}
        </p>

        <HeroLotusDivider className="mb-[clamp(12px,2.4svh,24px)] mt-[clamp(5px,1svh,10px)] w-[clamp(140px,min(42vw,26svh),210px)]" />

        <h1 className="px-2 font-script text-[clamp(3.05rem,min(13.5vw,9.6svh),5.25rem)] font-normal leading-[1.02] tracking-[0.01em] text-[#4d1f14] [text-shadow:0_1px_0_rgba(255,248,232,0.45)]">
          {config.couple.brideFirst}
        </h1>

        <span className="my-[clamp(2px,0.5svh,5px)] font-serif text-[clamp(1.3rem,min(4.8vw,3.2svh),2.1rem)] font-medium italic leading-none text-[#4d1f14]">
          &amp;
        </span>

        <h1 className="px-2 font-script text-[clamp(3.05rem,min(13.5vw,9.6svh),5.25rem)] font-normal leading-[1.02] tracking-[0.01em] text-[#4d1f14] [text-shadow:0_1px_0_rgba(255,248,232,0.45)]">
          {config.couple.groomFirst}
        </h1>

        <HeroLotusDivider className="mt-[clamp(12px,2.4svh,24px)] w-[clamp(140px,min(42vw,26svh),210px)]" />
      </motion.div>

      {/* Bottom Flush Hands in NORMAL FLOW — never overlaps text and never slices off hands on widescreen */}
      <motion.div
        key={`p2-hands-${replayKey}`}
        initial={{ opacity: 0, y: 28 }}
        animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 1.15, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-10 mt-auto flex w-full shrink-0 items-end justify-center"
      >
        <img
          src={config.images.handsClose}
          alt="Close-up of Lord Shiva and Goddess Parvati's hands meeting"
          className="hands-top-fade h-auto max-h-[41svh] w-full max-w-[min(100%,1040px)] select-none object-contain object-bottom opacity-100"
        />
      </motion.div>
    </section>
  );
}
