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
 * Page 5: Fluid Responsive Wedding Celebrations Timeline
 *   - Uses `--medallion` CSS variable so the dashed timeline line stays mathematically centered
 *     behind the medallion icons at EVERY viewport width.
 */
export default function Page5Celebrations({ config }) {
  return (
    <section
      id="page-5"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-transparent px-[clamp(16px,4vw,32px)] pb-[clamp(16px,3svh,30px)] pt-[clamp(28px,4.5svh,48px)]"
    >
      {/* Subtle warm watercolor wash */}
      <div aria-hidden="true" className="section-wash-right pointer-events-none absolute inset-0 z-0" />

      {/* Top Corners: Hanging mango leaves & gold beaded strands */}
      <MangoLeavesCorner
        side="left"
        className="absolute left-0 top-0 z-10 h-auto w-[clamp(72px,17vw,205px)] opacity-90"
      />
      <MangoLeavesCorner
        side="right"
        className="absolute right-0 top-0 z-10 h-auto w-[clamp(72px,17vw,205px)] opacity-85"
      />

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-col items-center text-center"
      >
        <GaneshaIcon className="h-[clamp(42px,8vw,64px)] w-[clamp(42px,8vw,64px)] text-[#5b412d]" />

        <h2 className="script-ink mt-2 px-2 font-script text-[clamp(2.35rem,9vw,4.5rem)] leading-[1.12]">
          {config.copy.celebrationsHeading}
        </h2>

        <LotusDivider className="mt-2 w-[min(80%,340px)]" />
      </motion.div>

      {/* Vertical Event Timeline */}
      <div
        className="relative z-20 mx-auto my-[clamp(10px,2svh,20px)] w-full max-w-[560px]"
        style={{ '--medallion': 'clamp(50px, 11vw, 66px)' }}
      >
        <div className="flex flex-col">
          {config.events.map((event, index) => {
            const isLast = index === config.events.length - 1;
            return (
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
                className={`relative flex items-start gap-[clamp(14px,3.5vw,24px)] ${isLast ? '' : 'pb-[clamp(18px,2.8svh,28px)]'}`}
              >
                {/* Dotted connector strictly BETWEEN medallions (never dangles below last item) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    style={{
                      left: 'calc(var(--medallion) / 2 - 0.5px)',
                      top: 'var(--medallion)',
                    }}
                    className="pointer-events-none absolute bottom-0 border-l border-dashed border-[#8e6c3d]/70"
                  />
                )}

                {/* Circular Medallion Icon */}
                <div
                  style={{ width: 'var(--medallion)', height: 'var(--medallion)' }}
                  className="relative z-10 flex shrink-0 items-center justify-center rounded-full border border-[#8e6c3d]/55 bg-[#f7f0e4]/92 shadow-[0_6px_16px_-8px_rgba(58,38,24,0.28)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-[#b89246]/32"
                  />
                  {event.iconType === 'rings' ? (
                    <WeddingRingsIcon className="h-[66%] w-[66%]" />
                  ) : (
                    <GoldenLanternIcon className="h-[66%] w-[66%]" />
                  )}
                </div>

                {/* Event Text Details */}
                <div className="flex min-w-0 flex-1 flex-col items-start text-left">
                  <h3 className="script-ink break-words font-script text-[clamp(1.6rem,5.5vw,2.3rem)] leading-snug">
                    {event.title}
                  </h3>

                  <p className="mt-1 inline-flex items-start gap-2 font-serif text-[clamp(0.9rem,3vw,1.15rem)] font-semibold text-[#3a2618]">
                    <Calendar className="mt-1 h-4 w-4 shrink-0 text-[#8a6838]" strokeWidth={1.7} />
                    <span className="break-words">{event.dateTime}</span>
                  </p>

                  <p className="mt-1 inline-flex items-start gap-2 font-serif text-[clamp(0.9rem,3vw,1.08rem)] text-[#5c4330]">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#7d2a26]" strokeWidth={1.7} />
                    <span className="break-words">{event.venue}</span>
                  </p>

                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-outline mt-3 inline-flex items-center gap-1.5 rounded-full px-[clamp(16px,4vw,24px)] py-2 font-serif text-[clamp(0.8rem,2.8vw,0.95rem)] font-medium tracking-[0.06em]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-maroon sm:h-4 sm:w-4" strokeWidth={1.8} />
                    <span>{event.buttonLabel || 'Get Directions'}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Bottom Center: Standing Brass Nilavilakku Diya Lamp flanked by swirls */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="relative z-20 flex items-end justify-center gap-[clamp(8px,2.5vw,20px)]"
      >
        <SwirlFlourish className="mb-[clamp(18px,4svh,36px)] h-auto w-[clamp(44px,12vw,104px)] text-[#8e6c3d]/75" />
        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="animate-diya-glow pointer-events-none absolute top-4 h-24 w-24 rounded-full bg-[#ffd375]/38 blur-xl sm:h-28 sm:w-28"
          />
          <img
            src={config.images.standingDiya}
            alt="Standing brass Nilavilakku diya lamp surrounded by white jasmine and red petals"
            className="relative w-[clamp(100px,min(24vw,18svh),160px)] select-none object-contain"
          />
        </div>
        <SwirlFlourish flip className="mb-[clamp(18px,4svh,36px)] h-auto w-[clamp(44px,12vw,104px)] text-[#8e6c3d]/75" />
      </motion.div>
    </section>
  );
}
