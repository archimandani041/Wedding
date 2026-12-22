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
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-transparent px-4 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-14"
    >
      {/* Subtle warm watercolor wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Top Corners: Hanging mango leaves & gold beaded strands */}
      <MangoLeavesCorner
        side="left"
        className="absolute left-0 top-0 z-10 h-20 w-20 opacity-90 min-[390px]:h-24 min-[390px]:w-24 sm:h-44 sm:w-44 md:h-52 md:w-52"
      />
      <MangoLeavesCorner
        side="right"
        className="absolute right-0 top-0 z-10 h-20 w-20 opacity-85 min-[390px]:h-24 min-[390px]:w-24 sm:h-44 sm:w-44 md:h-52 md:w-52"
      />

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-col items-center text-center"
      >
        <GaneshaIcon className="h-11 w-11 text-[#5b412d] min-[390px]:h-12 min-[390px]:w-12 sm:h-14 sm:w-14 md:h-16 md:w-16" />

        <h2 className="script-ink mt-2 px-2 font-script text-[2.45rem] leading-[1.12] min-[390px]:text-[2.85rem] sm:text-[4rem] md:text-[4.5rem]">
          {config.copy.celebrationsHeading}
        </h2>

        <LotusDivider className="mt-2 w-[78%] max-w-[240px] min-[390px]:max-w-[280px] sm:max-w-[340px]" />
      </motion.div>

      {/* Vertical Event Timeline — clean centered container on tablet & desktop */}
      <div className="relative z-20 mx-auto my-7 w-full max-w-[460px] min-[390px]:my-8 sm:my-10 sm:max-w-[540px] md:max-w-[580px]">
        {/* Dotted vertical connecting line centered behind the medallion icons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-14 left-[27px] top-14 border-l border-dashed border-[#8e6c3d]/70 min-[390px]:bottom-16 min-[390px]:left-[31px] min-[390px]:top-16 sm:left-[35px]"
        />

        <div className="flex flex-col gap-8 min-[390px]:gap-10 sm:gap-12">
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
              className="flex items-start gap-3.5 min-[390px]:gap-4 sm:gap-6"
            >
              {/* Circular Medallion Icon */}
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#8e6c3d]/55 bg-[#f7f0e4]/92 shadow-[0_6px_16px_-8px_rgba(58,38,24,0.28)] min-[390px]:h-16 min-[390px]:w-16 sm:h-[72px] sm:w-[72px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1 rounded-full border border-[#b89246]/32"
                />
                {event.iconType === 'rings' ? (
                  <WeddingRingsIcon className="h-9 w-9 min-[390px]:h-11 min-[390px]:w-11 sm:h-12 sm:w-12" />
                ) : (
                  <GoldenLanternIcon className="h-9 w-9 min-[390px]:h-11 min-[390px]:w-11 sm:h-12 sm:w-12" />
                )}
              </div>

              {/* Event Text Details */}
              <div className="flex min-w-0 flex-1 flex-col items-start text-left">
                <h3 className="script-ink break-words font-script text-[1.72rem] leading-snug min-[390px]:text-[2rem] sm:text-[2.45rem]">
                  {event.title}
                </h3>

                <p className="mt-1 inline-flex items-start gap-1.5 font-serif text-[0.95rem] font-semibold text-[#3a2618] min-[390px]:gap-2 min-[390px]:text-base sm:text-lg md:text-xl">
                  <Calendar className="mt-1 h-3.5 w-3.5 shrink-0 text-[#8a6838] min-[390px]:h-4 min-[390px]:w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
                  <span className="break-words">{event.dateTime}</span>
                </p>

                <p className="mt-1 inline-flex items-start gap-1.5 font-serif text-[0.95rem] text-[#5c4330] min-[390px]:gap-2 min-[390px]:text-base sm:text-lg">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-[#7d2a26] min-[390px]:h-4 min-[390px]:w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
                  <span className="break-words">{event.venue}</span>
                </p>

                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-outline mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-serif text-xs font-medium tracking-[0.06em] min-[390px]:mt-3.5 min-[390px]:px-5 min-[390px]:text-sm sm:px-6 sm:py-2.5 sm:text-base"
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
        className="relative z-20 flex items-end justify-center gap-2 min-[390px]:gap-3 sm:gap-5"
      >
        <SwirlFlourish className="mb-7 h-8 w-12 text-[#8e6c3d]/75 min-[390px]:mb-8 min-[390px]:h-9 min-[390px]:w-16 sm:mb-12 sm:h-11 sm:w-24 md:w-28" />
        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="animate-diya-glow pointer-events-none absolute top-4 h-24 w-24 rounded-full bg-[#ffd375]/38 blur-xl min-[390px]:h-28 min-[390px]:w-28 sm:h-32 sm:w-32"
          />
          <img
            src={config.images.standingDiya}
            alt="Standing brass Nilavilakku diya lamp surrounded by white jasmine and red petals"
            className="relative w-32 select-none object-contain min-[390px]:w-36 sm:w-52 md:w-56"
          />
        </div>
        <SwirlFlourish flip className="mb-7 h-8 w-12 text-[#8e6c3d]/75 min-[390px]:mb-8 min-[390px]:h-9 min-[390px]:w-16 sm:mb-12 sm:h-11 sm:w-24 md:w-28" />
      </motion.div>
    </section>
  );
}
