import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import {
  GaneshaIcon,
  GoldenLanternIcon,
  LotusDivider,
  MangoLeavesCorner,
  SwirlFlourish,
  WeddingRingsIcon,
} from './Motifs';

/**
 * Page 5: Wedding Celebrations Timeline (Exact match to video frames 00:10 – 00:11)
 *   - Full-width responsive layout
 *   - Top Corners: Hanging mango leaves & gold beaded strands
 *   - Header: Ganesha emblem / "Wedding Celebrations" script / LotusDivider
 *   - Vertical Timeline: Wedding & Wedding Reception & Dinner with Get Directions pills
 *   - Bottom Center: Standing brass Nilavilakku diya lamp flanked by swirls
 */
export default function Page5Celebrations({ config }) {
  return (
    <section
      id="page-5"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-transparent px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14"
    >
      {/* Subtle warm watercolor wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Top Corners: Hanging mango leaves & gold beaded strands */}
      <MangoLeavesCorner
        side="left"
        className="absolute left-0 top-0 z-10 h-32 w-32 opacity-90 sm:h-44 sm:w-44 md:h-52 md:w-52"
      />
      <MangoLeavesCorner
        side="right"
        className="absolute right-0 top-0 z-10 h-32 w-32 opacity-85 sm:h-44 sm:w-44 md:h-52 md:w-52"
      />

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-col items-center text-center"
      >
        <GaneshaIcon className="h-12 w-12 text-[#5b412d] sm:h-14 sm:w-14 md:h-16 md:w-16" />

        <h2 className="script-ink mt-2 px-2 font-script text-[3.1rem] leading-[1.12] sm:text-[4rem] md:text-[4.5rem]">
          {config.copy.celebrationsHeading}
        </h2>

        <LotusDivider className="mt-2 w-[78%] max-w-[280px] sm:max-w-[340px]" />
      </motion.div>

      {/* Vertical Event Timeline — clean centered container on tablet & desktop */}
      <div className="relative z-20 mx-auto my-8 w-full max-w-[460px] sm:my-10 sm:max-w-[540px] md:max-w-[580px]">
        {/* Dotted vertical connecting line centered behind the medallion icons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 left-[31px] top-16 border-l border-dashed border-[#8e6c3d]/70 sm:left-[35px]"
        />

        <div className="flex flex-col gap-10 sm:gap-12">
          {config.events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-start gap-4 sm:gap-6"
            >
              {/* Circular Medallion Icon */}
              <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#8e6c3d]/55 bg-[#f7f0e4]/92 shadow-[0_6px_16px_-8px_rgba(58,38,24,0.28)] sm:h-[72px] sm:w-[72px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1 rounded-full border border-[#b89246]/32"
                />
                {event.iconType === 'rings' ? (
                  <WeddingRingsIcon className="h-11 w-11 sm:h-12 sm:w-12" />
                ) : (
                  <GoldenLanternIcon className="h-11 w-11 sm:h-12 sm:w-12" />
                )}
              </div>

              {/* Event Text Details */}
              <div className="flex flex-1 flex-col items-start text-left">
                <h3 className="script-ink font-script text-[2rem] leading-snug sm:text-[2.45rem]">
                  {event.title}
                </h3>

                <p className="mt-1 inline-flex items-center gap-2 font-serif text-base font-semibold text-[#3a2618] sm:text-lg md:text-xl">
                  <Calendar className="h-4 w-4 shrink-0 text-[#8a6838] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
                  <span>{event.dateTime}</span>
                </p>

                <p className="mt-1 inline-flex items-start gap-2 font-serif text-base text-[#5c4330] sm:text-lg">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#7d2a26] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
                  <span>{event.venue}</span>
                </p>

                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-outline mt-3.5 inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-serif text-sm font-medium tracking-[0.06em] sm:px-6 sm:py-2.5 sm:text-base"
                >
                  <MapPin className="h-3.5 w-3.5 text-maroon sm:h-4 sm:w-4" strokeWidth={1.8} />
                  <span>{event.buttonLabel || 'Get Directions'}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Bottom Center: Standing Brass Nilavilakku Diya Lamp flanked by swirls */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="relative z-20 flex items-end justify-center gap-3 sm:gap-5"
      >
        <SwirlFlourish className="mb-8 h-9 w-16 text-[#8e6c3d]/75 sm:mb-12 sm:h-11 sm:w-24 md:w-28" />
        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="animate-diya-glow pointer-events-none absolute top-4 h-28 w-28 rounded-full bg-[#ffd375]/38 blur-xl sm:h-32 sm:w-32"
          />
          <img
            src={config.images.standingDiya}
            alt="Standing brass Nilavilakku diya lamp surrounded by white jasmine and red petals"
            className="relative w-40 select-none object-contain sm:w-52 md:w-56"
          />
        </div>
        <SwirlFlourish flip className="mb-8 h-9 w-16 text-[#8e6c3d]/75 sm:mb-12 sm:h-11 sm:w-24 md:w-28" />
      </motion.div>
    </section>
  );
}
