import React from 'react';
import { motion } from 'framer-motion';
import { DiamondDivider, FloralToranTassels, GaneshaIcon } from './Motifs';

/**
 * Page 3: Formal Invitation Card (Exact match to video frames 00:06 – 00:07)
 *   - Full-width responsive layout
 *   - Left Edge: Carved wooden temple pillar spanning full height flush left
 *   - Top Right: Hanging floral toran tassels flush right
 *   - Bottom Right: Watercolor pink lotus cluster flush bottom-right
 *   - Centered Invitation Block: Ganesha / DiamondDivider / Parents of Bride /
 *     Formal line / Aswathy / with / Vishnu / S/o Parents of Groom / DiamondDivider
 */
export default function Page3FormalInvite({ config }) {
  return (
    <section
      id="page-3"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-transparent pb-24 pt-12 sm:py-16"
    >
      {/* Subtle organic warm wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Left Pillar: full height flush left edge */}
      <motion.img
        src={config.images.templePillar}
        alt="Carved wooden Hindu temple pillar"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 h-full w-auto max-w-[52px] select-none object-cover object-right opacity-95 min-[390px]:max-w-[64px] sm:max-w-[125px] md:max-w-[155px] lg:max-w-[175px]"
      />

      {/* Top Right: Hanging floral toran tassels */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="pointer-events-none absolute right-2 top-0 z-20 sm:right-5 md:right-8"
      >
        <FloralToranTassels className="h-24 w-11 min-[390px]:h-28 min-[390px]:w-12 sm:h-48 sm:w-24 md:h-56 md:w-28" />
      </motion.div>

      {/* Bottom Right: Scaled pink lotus cluster flush at bottom-0 right-0 */}
      <motion.img
        src={config.images.lotusCorner}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        whileInView={{ opacity: 0.98, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, delay: 0.12 }}
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-28 select-none object-contain opacity-85 min-[390px]:w-32 sm:w-60 sm:opacity-95 md:w-72 lg:w-80"
      />

      {/* Centered Invitation Text Block with safe clearance from left pillar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto my-auto flex w-full max-w-[680px] flex-col items-center pl-[62px] pr-4 text-center min-[390px]:pl-[74px] min-[390px]:pr-6 sm:pl-[124px] sm:pr-10 md:px-10"
      >
        <GaneshaIcon className="h-12 w-12 text-[#5b412d] min-[390px]:h-14 min-[390px]:w-14 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]" />

        <DiamondDivider className="my-3.5 w-[86%] max-w-[230px] min-[390px]:my-4 min-[390px]:max-w-[260px] sm:my-5 sm:max-w-[320px]" />

        <p className="break-words font-serif text-base font-semibold tracking-[0.02em] text-[#3a2618] min-[390px]:text-lg min-[390px]:tracking-[0.03em] sm:text-xl md:text-2xl">
          {config.parents.bride.names}
        </p>

        <p className="mt-3 max-w-[340px] font-serif text-[0.95rem] font-medium leading-relaxed text-[#4f3827] min-[390px]:mt-4 min-[390px]:text-base sm:mt-5 sm:max-w-[440px] sm:text-lg md:text-xl">
          {config.copy.formalInviteLine}
        </p>

        <h2 className="script-ink mt-5 px-2 font-script text-[2.95rem] leading-[1.1] min-[390px]:mt-6 min-[390px]:text-[3.35rem] sm:mt-8 sm:text-[4.4rem] md:text-[5rem]">
          {config.couple.brideFirst}
        </h2>

        <p className="my-0.5 font-serif text-base italic text-[#6d4f38] min-[390px]:my-1 min-[390px]:text-lg sm:text-xl md:text-2xl">
          {config.copy.withLabel}
        </p>

        <h2 className="script-ink px-2 font-script text-[2.95rem] leading-[1.1] min-[390px]:text-[3.35rem] sm:text-[4.4rem] md:text-[5rem]">
          {config.couple.groomFirst}
        </h2>

        <p className="mt-5 break-words font-serif text-base font-semibold tracking-[0.02em] text-[#3a2618] min-[390px]:mt-6 min-[390px]:text-lg sm:mt-8 sm:text-xl md:text-2xl">
          <span className="font-normal italic text-[#6d4f38]">{config.parents.groom.prefix} </span>
          {config.parents.groom.names}
        </p>

        <DiamondDivider className="mt-6 w-[86%] max-w-[230px] min-[390px]:mt-7 min-[390px]:max-w-[260px] sm:mt-9 sm:max-w-[320px]" />
      </motion.div>
    </section>
  );
}
