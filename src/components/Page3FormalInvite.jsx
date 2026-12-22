import React from 'react';
import { motion } from 'framer-motion';
import { DiamondDivider, FloralToranTassels, GaneshaIcon } from './Motifs';

/**
 * Full-bleed uncut wooden temple pillar:
 *   - On mobile/tablet (<1024px), splits seamlessly along the straight fluted shaft (y=560..640)
 *     so the entire lotus capital AND carved pedestal base stay 100% uncut at full viewport height.
 *   - On desktop (>=1024px), renders the natural single full-height image.
 */
function ResponsiveTemplePillar({ src }) {
  return (
    <>
      {/* Mobile / Tablet: 3-band seamless pillar (100% uncut capital & base, full height shaft) */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex h-full w-[clamp(76px,18vw,175px)] select-none flex-col items-stretch opacity-95 lg:hidden"
      >
        {/* Top Capital + Upper Shaft (y: 0..600) */}
        <svg
          viewBox="0 0 338 600"
          preserveAspectRatio="xMidYMin meet"
          className="block w-full shrink-0"
          style={{ aspectRatio: '338 / 600' }}
        >
          <image href={src} x="0" y="0" width="338" height="1100" />
        </svg>

        {/* Seamless Pure Vertical Fluted Shaft (y: 598..642) */}
        <svg
          viewBox="0 598 338 44"
          preserveAspectRatio="none"
          className="-my-[1px] block min-h-0 w-full flex-1"
        >
          <image href={src} x="0" y="0" width="338" height="1100" />
        </svg>

        {/* Lower Shaft + Sage Leaves + Full Pedestal Base (y: 640..1100) */}
        <svg
          viewBox="0 640 338 460"
          preserveAspectRatio="xMidYMax meet"
          className="block w-full shrink-0"
          style={{ aspectRatio: '338 / 460' }}
        >
          <image href={src} x="0" y="0" width="338" height="1100" />
        </svg>
      </div>

      {/* Desktop: natural full-height single image */}
      <img
        src={src}
        alt="Carved wooden Hindu temple pillar"
        className="pointer-events-none hidden h-full w-auto select-none object-contain object-left opacity-95 lg:block"
      />
    </>
  );
}

/**
 * Page 3: Fluid Responsive Formal Invitation Card
 *   - Uses ResponsiveTemplePillar so NO part of the lotus capital or base is ever cut off on mobile.
 */
export default function Page3FormalInvite({ config }) {
  return (
    <section
      id="page-3"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-transparent pb-[clamp(96px,18vw,175px)] pt-[clamp(56px,8svh,88px)]"
    >
      {/* Subtle organic warm wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Left Pillar: full height flush left edge, completely uncut on every screen */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 h-full"
      >
        <ResponsiveTemplePillar src={config.images.templePillar} />
      </motion.div>

      {/* Top Right: Hanging floral toran tassels */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="pointer-events-none absolute right-[clamp(4px,1.5vw,28px)] top-0 z-20"
      >
        <FloralToranTassels className="h-auto w-[clamp(40px,8vw,108px)]" />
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
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-[clamp(96px,min(24vw,28svh),290px)] select-none object-contain opacity-90"
      />

      {/* Centered Invitation Text Block with guaranteed clearance from left pillar across ALL widths */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-[780px] flex-col items-center pl-[clamp(74px,18vw,190px)] pr-[clamp(16px,5vw,64px)] text-center xl:px-10"
      >
        <GaneshaIcon className="h-[clamp(44px,8vw,72px)] w-[clamp(44px,8vw,72px)] text-[#5b412d]" />

        <DiamondDivider className="my-[clamp(12px,2.2svh,22px)] w-[min(85%,320px)]" />

        <p className="break-words font-serif text-[clamp(1rem,3.6vw,1.5rem)] font-semibold tracking-[0.02em] text-[#3a2618]">
          {config.parents.bride.names}
        </p>

        <p className="mt-[clamp(12px,2svh,20px)] max-w-[440px] font-serif text-[clamp(0.95rem,3.2vw,1.25rem)] font-medium leading-relaxed text-[#4f3827]">
          {config.copy.formalInviteLine}
        </p>

        <h2 className="script-ink mt-[clamp(18px,3svh,32px)] px-2 font-script text-[clamp(2.85rem,11vw,5rem)] leading-[1.08]">
          {config.couple.brideFirst}
        </h2>

        <p className="my-1 font-serif text-[clamp(1rem,3.2vw,1.4rem)] italic text-[#6d4f38]">
          {config.copy.withLabel}
        </p>

        <h2 className="script-ink px-2 font-script text-[clamp(2.85rem,11vw,5rem)] leading-[1.08]">
          {config.couple.groomFirst}
        </h2>

        <p className="mt-[clamp(18px,3svh,32px)] break-words font-serif text-[clamp(1rem,3.6vw,1.5rem)] font-semibold tracking-[0.02em] text-[#3a2618]">
          <span className="font-normal italic text-[#6d4f38]">{config.parents.groom.prefix} </span>
          {config.parents.groom.names}
        </p>

        <DiamondDivider className="mt-[clamp(20px,3.2svh,34px)] w-[min(85%,320px)]" />
      </motion.div>
    </section>
  );
}
