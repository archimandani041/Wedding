import React from 'react';
import { motion } from 'framer-motion';
import { DiamondDivider, FloralToranTassels, GaneshaIcon } from './Motifs';

/**
 * Page 3: Formal Invitation Card
 *   - Mobile (<768px): Renders the full carved wooden pillar at 100% natural unstretched aspect ratio
 *     anchored bottom-left opposite the pink lotus cluster, keeping invitation copy perfectly centered
 *     and clear of the top-left audio button.
 *   - Tablet/Desktop (>=768px): Classic full-height carved pillar running flush along the left edge
 *     at natural proportions.
 */
export default function Page3FormalInvite({ config }) {
  return (
    <section
      id="page-3"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-transparent pb-[clamp(180px,34svh,240px)] pt-[clamp(56px,8svh,88px)] lg:pb-[clamp(96px,18vw,175px)]"
    >
      {/* Subtle organic warm wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Desktop (>=1024px): Natural full-height carved temple pillar flush left edge */}
      <motion.img
        src={config.images.templePillar}
        alt="Carved wooden Hindu temple pillar"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 0.95, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 hidden h-full w-auto max-w-[clamp(210px,19vw,275px)] select-none object-contain object-left lg:block"
      />

      {/* Mobile / Portrait Tablet (<1024px): Full unstretched, uncut natural pillar grounded bottom-left */}
      <motion.img
        src={config.images.templePillar}
        alt="Carved wooden Hindu temple pillar"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 0.95, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-[clamp(6px,2.5vw,24px)] z-10 block h-[clamp(190px,31svh,360px)] w-auto select-none object-contain object-bottom lg:hidden"
      />

      {/* Top Right: Hanging floral toran tassels */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="pointer-events-none absolute right-[clamp(8px,2vw,28px)] top-0 z-20"
      >
        <FloralToranTassels className="h-auto w-[clamp(44px,9vw,108px)]" />
      </motion.div>

      {/* Bottom Right: Pink lotus cluster flush at bottom-0 right-0 */}
      <motion.img
        src={config.images.lotusCorner}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        whileInView={{ opacity: 0.95, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, delay: 0.12 }}
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-[clamp(112px,min(32vw,24svh),290px)] select-none object-contain opacity-95"
      />

      {/* Centered Invitation Text Block — perfectly centered on mobile, clear of left pillar on tablet/desktop */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-[780px] flex-col items-center px-[clamp(20px,6vw,48px)] text-center lg:pl-[clamp(180px,18vw,220px)] lg:pr-12 xl:px-10"
      >
        <GaneshaIcon className="h-[clamp(44px,8vw,72px)] w-[clamp(44px,8vw,72px)] text-[#5b412d]" />

        <DiamondDivider className="my-[clamp(12px,2.2svh,22px)] w-[min(82%,320px)]" />

        <p className="break-words font-serif text-[clamp(1.02rem,3.8vw,1.5rem)] font-semibold tracking-[0.02em] text-[#3a2618]">
          {config.parents.bride.names}
        </p>

        <p className="mt-[clamp(12px,2svh,20px)] max-w-[440px] font-serif text-[clamp(0.96rem,3.4vw,1.25rem)] font-medium leading-relaxed text-[#4f3827]">
          {config.copy.formalInviteLine}
        </p>

        <h2 className="script-ink mt-[clamp(16px,3svh,32px)] px-2 font-script text-[clamp(3rem,12vw,5rem)] leading-[1.08]">
          {config.couple.brideFirst}
        </h2>

        <p className="my-1 font-serif text-[clamp(1rem,3.4vw,1.4rem)] italic text-[#6d4f38]">
          {config.copy.withLabel}
        </p>

        <h2 className="script-ink px-2 font-script text-[clamp(3rem,12vw,5rem)] leading-[1.08]">
          {config.couple.groomFirst}
        </h2>

        <p className="mt-[clamp(16px,3svh,32px)] break-words font-serif text-[clamp(1.02rem,3.8vw,1.5rem)] font-semibold tracking-[0.02em] text-[#3a2618]">
          <span className="font-normal italic text-[#6d4f38]">{config.parents.groom.prefix} </span>
          {config.parents.groom.names}
        </p>

        <DiamondDivider className="mt-[clamp(18px,3.2svh,34px)] w-[min(82%,320px)]" />
      </motion.div>
    </section>
  );
}
