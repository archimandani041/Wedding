import React from 'react';
import { motion } from 'framer-motion';
import { DiamondDivider, FloralToranTassels, GaneshaIcon } from './Motifs';

/**
 * Page 3: Formal Invitation Card
 *   - Uses the natural, unstretched, full-height `temple-pillar.png` across EVERY dimension.
 *   - On mobile/tablet (<1024px), the outer left half tucks smoothly past the left screen border
 *     so the carved ornate edge frames the full height cleanly without stretching or floating.
 *   - On desktop (>=1024px), the entire carved pillar stands flush inside the left edge.
 */
export default function Page3FormalInvite({ config }) {
  return (
    <section
      id="page-3"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-transparent pb-[clamp(96px,18vw,175px)] pt-[clamp(56px,8svh,88px)]"
    >
      {/* Subtle organic warm wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Left Pillar: ALWAYS natural unstretched full-height proportions */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 h-full"
      >
        <img
          src={config.images.templePillar}
          alt="Carved wooden Hindu temple pillar"
          className="h-full w-auto max-w-none -translate-x-[42%] select-none object-contain object-left opacity-95 md:-translate-x-[26%] lg:translate-x-0"
        />
      </motion.div>

      {/* Top Right: Hanging floral toran tassels */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="pointer-events-none absolute right-[clamp(6px,1.8vw,28px)] top-0 z-20"
      >
        <FloralToranTassels className="h-auto w-[clamp(42px,8.5vw,108px)]" />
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
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-[clamp(104px,min(26vw,26svh),290px)] select-none object-contain opacity-92"
      />

      {/* Centered Invitation Text Block with clean clearance from the carved pillar shaft */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-[780px] flex-col items-center pl-[clamp(68px,18vw,96px)] pr-[clamp(18px,5vw,44px)] text-center md:pl-[clamp(165px,24vw,220px)] md:pr-12 lg:pl-[clamp(200px,19vw,240px)] xl:px-10"
      >
        <GaneshaIcon className="h-[clamp(44px,8vw,72px)] w-[clamp(44px,8vw,72px)] text-[#5b412d]" />

        <DiamondDivider className="my-[clamp(12px,2.2svh,22px)] w-[min(84%,320px)]" />

        <p className="break-words font-serif text-[clamp(1rem,3.6vw,1.5rem)] font-semibold tracking-[0.02em] text-[#3a2618]">
          {config.parents.bride.names}
        </p>

        <p className="mt-[clamp(12px,2svh,20px)] max-w-[440px] font-serif text-[clamp(0.95rem,3.2vw,1.25rem)] font-medium leading-relaxed text-[#4f3827]">
          {config.copy.formalInviteLine}
        </p>

        <h2 className="script-ink mt-[clamp(18px,3svh,32px)] px-2 font-script text-[clamp(2.9rem,11.5vw,5rem)] leading-[1.08]">
          {config.couple.brideFirst}
        </h2>

        <p className="my-1 font-serif text-[clamp(1rem,3.2vw,1.4rem)] italic text-[#6d4f38]">
          {config.copy.withLabel}
        </p>

        <h2 className="script-ink px-2 font-script text-[clamp(2.9rem,11.5vw,5rem)] leading-[1.08]">
          {config.couple.groomFirst}
        </h2>

        <p className="mt-[clamp(18px,3svh,32px)] break-words font-serif text-[clamp(1rem,3.6vw,1.5rem)] font-semibold tracking-[0.02em] text-[#3a2618]">
          <span className="font-normal italic text-[#6d4f38]">{config.parents.groom.prefix} </span>
          {config.parents.groom.names}
        </p>

        <DiamondDivider className="mt-[clamp(20px,3.2svh,34px)] w-[min(84%,320px)]" />
      </motion.div>
    </section>
  );
}
