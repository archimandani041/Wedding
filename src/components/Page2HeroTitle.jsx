import React from 'react';
import { motion } from 'framer-motion';
import { CloudSwirl, HeroLotusDivider } from './Motifs';

/**
 * Page 2: Hero Title Reveal
 *   - Keeps original Om emblem, temple bells, and clasped hands untouched
 *   - Center Typography & two lotus divider lines matched to the reference image:
 *       THE WEDDING OF
 *       ── ❀ ──  (HeroLotusDivider)
 *       Princy
 *       &
 *       Parthiv
 *       ── ❀ ──  (HeroLotusDivider)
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
            className="w-24 select-none object-contain opacity-100 min-[400px]:w-28 sm:w-40 md:w-48 lg:w-52"
          />
        </div>
      </motion.div>

      {/* Top Center: Sacred Om Emblem (original asset) */}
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
          className="w-[74px] select-none object-contain mix-blend-multiply min-[390px]:w-20 sm:w-28 md:w-32"
        />
      </motion.div>

      {/* Center Typography: matched to reference image (THE WEDDING OF + two fine-line lotus dividers) */}
      <motion.div
        key={`p2-title-${replayKey}`}
        initial={{ opacity: 0, y: 20 }}
        animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mt-2 flex w-full max-w-[460px] flex-col items-center px-4 pb-[26dvh] text-center min-[390px]:mt-3 min-[390px]:px-6 min-[390px]:pb-[28dvh] sm:mt-5 sm:pb-[35dvh] md:mt-6 md:pb-[39dvh]"
      >
        <p className="font-serif text-[0.94rem] font-bold uppercase leading-none tracking-[0.22em] text-[#3a1f12] min-[390px]:text-[1.06rem] min-[390px]:tracking-[0.26em] sm:text-[1.28rem] sm:tracking-[0.28em] md:text-[1.45rem]">
          {config.copy.heroEyebrow}
        </p>

        <HeroLotusDivider className="mb-4 mt-2 w-[142px] min-[390px]:mb-5 min-[390px]:w-[158px] sm:mb-7 sm:mt-2.5 sm:w-[190px] md:mb-8 md:w-[215px]" />

        <h1 className="px-2 font-script text-[3.35rem] font-normal leading-[1.02] tracking-[0.01em] text-[#4d1f14] [text-shadow:0_1px_0_rgba(255,248,232,0.45)] min-[390px]:text-[3.8rem] sm:text-[5rem] md:text-[5.7rem]">
          {config.couple.brideFirst}
        </h1>

        <span className="my-0.5 font-serif text-[1.45rem] font-medium italic leading-none text-[#4d1f14] min-[390px]:text-[1.65rem] sm:text-[2rem] md:text-[2.2rem]">
          &amp;
        </span>

        <h1 className="px-2 font-script text-[3.35rem] font-normal leading-[1.02] tracking-[0.01em] text-[#4d1f14] [text-shadow:0_1px_0_rgba(255,248,232,0.45)] min-[390px]:text-[3.8rem] sm:text-[5rem] md:text-[5.7rem]">
          {config.couple.groomFirst}
        </h1>

        <HeroLotusDivider className="mt-4 w-[142px] min-[390px]:mt-5 min-[390px]:w-[158px] sm:mt-7 sm:w-[190px] md:mt-8 md:w-[215px]" />
      </motion.div>

      {/* Bottom Flush Edge-to-Edge Close-Up Hands (original asset) */}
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
          className="hands-top-fade max-h-[38dvh] w-full max-w-[1440px] select-none object-contain object-bottom opacity-100 sm:max-h-[48dvh] sm:object-cover md:max-h-[50dvh]"
        />
      </motion.div>
    </section>
  );
}
