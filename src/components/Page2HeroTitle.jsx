import React from 'react';
import { motion } from 'framer-motion';
import { CloudSwirl, LotusDivider } from './Motifs';

/**
 * Page 2: Hero Title Reveal (Exact match to video frame 00:04 – 00:05)
 *   - Full-width responsive edge-to-edge layout
 *   - Top Center: Sacred Om emblem (`mix-blend-multiply` melts white halo into parchment)
 *   - Top Right: Hanging brass temple bells flush right (`top-0 right-0`)
 *   - Center Typography: THE WEDDING OF / LotusDivider / Aswathy / & / Vishnu / LotusDivider
 *   - Bottom: Full-width clasped hands (`hands-close.png`) spanning smoothly edge-to-edge
 */
export default function Page2HeroTitle({ config, heroVisible = true, replayKey = 0 }) {
  return (
    <section
      id="page-2"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-transparent pt-6 sm:pt-10"
    >
      {/* Subtle organic watercolor edge wash */}
      <div aria-hidden="true" className="section-wash-left pointer-events-none absolute inset-0 z-0" />

      {/* Faint golden cloud swirl on left edge */}
      <div className="pointer-events-none absolute left-[-10px] top-[34%] z-[2] opacity-55">
        <CloudSwirl className="h-16 w-40 -scale-x-100 sm:h-20 sm:w-52" />
      </div>

      {/* Top Right: Hanging Antique Brass Temple Bells flush at top-0 right-0 */}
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
            className="w-28 select-none object-contain opacity-100 sm:w-40 md:w-48 lg:w-52"
          />
        </div>
      </motion.div>

      {/* Top Center: Sacred Om Emblem */}
      <motion.div
        key={`p2-om-${replayKey}`}
        initial={{ opacity: 0, y: -14, scale: 0.92 }}
        animate={heroVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -14, scale: 0.92 }}
        transition={{ duration: 0.95, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full justify-center pt-2 sm:pt-4"
      >
        <img
          src={config.images.omSymbol}
          alt="Sacred Om symbol"
          className="w-20 select-none object-contain mix-blend-multiply sm:w-28 md:w-32"
        />
      </motion.div>

      {/* Center Typography: Spacious, balanced, unobstructed above clasped hands */}
      <motion.div
        key={`p2-title-${replayKey}`}
        initial={{ opacity: 0, y: 20 }}
        animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mt-2 flex w-full max-w-[600px] flex-col items-center px-6 pb-[30dvh] text-center sm:mt-4 sm:pb-[38dvh] md:pb-[42dvh]"
      >
        <p className="font-serif text-sm font-medium uppercase tracking-[0.28em] text-[#4b3120] sm:text-base md:text-lg">
          {config.copy.heroEyebrow}
        </p>

        <LotusDivider className="my-3 w-[80%] max-w-[300px] sm:my-4 sm:max-w-[360px]" />

        <h1 className="script-ink px-2 font-script text-[3.8rem] leading-[1.08] sm:text-[5rem] md:text-[5.75rem]">
          {config.couple.brideFirst}
        </h1>

        <span className="-my-2 font-script text-4xl text-[#8e6c3d] sm:text-5xl">
          &amp;
        </span>

        <h1 className="script-ink px-2 font-script text-[3.8rem] leading-[1.08] sm:text-[5rem] md:text-[5.75rem]">
          {config.couple.groomFirst}
        </h1>

        <LotusDivider className="mt-3 w-[80%] max-w-[300px] sm:mt-4 sm:max-w-[360px]" />
      </motion.div>

      {/* Bottom Flush Edge-to-Edge Close-Up Hands (SOLID crisp RGBA, zero bleed-through) */}
      <motion.div
        key={`p2-hands-${replayKey}`}
        initial={{ opacity: 0, y: 28 }}
        animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 1.15, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex w-full justify-center"
      >
        <img
          src={config.images.handsClose}
          alt="Close-up of Lord Shiva and Goddess Parvati's hands meeting"
          className="hands-top-fade w-full max-w-[1440px] select-none object-cover object-bottom opacity-100 sm:max-h-[48dvh] md:max-h-[50dvh]"
        />
      </motion.div>
    </section>
  );
}
