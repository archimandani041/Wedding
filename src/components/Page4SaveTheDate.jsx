import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { buildGoogleCalendarUrl, downloadAppleCalendarIcs } from '../utils/calendar';
import { DiamondDivider } from './Motifs';

function computeTimeLeft(targetISO) {
  const targetMs = new Date(targetISO).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: diff === 0,
  };
}

function padTwo(val) {
  return String(val).padStart(2, '0');
}

/**
 * Page 4: Save The Date & Live Countdown (Exact match to video frames 00:08 – 00:09)
 *   - Full-width responsive layout
 *   - Top Right: Hanging brass temple bells flush right
 *   - Top Center: Golden Trishul & Damaru motif
 *   - Center: SAVE THE DATE / 24 / DECEMBER 2026 / Thursday | 11:00 AM - 2:00 PM /
 *     Wedding in / 4-box live countdown / Add to Apple Calendar / Add to Google Calendar
 *   - Bottom Left: Brass Kalash with coconut & jasmine garland
 *   - Bottom Right: Soft pink lotus cluster peek matching video frame 00:09
 */
export default function Page4SaveTheDate({ config, onToast }) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(config.date.countdownTargetISO));

  useEffect(() => {
    const tick = () => setTimeLeft(computeTimeLeft(config.date.countdownTargetISO));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [config.date.countdownTargetISO]);

  const googleCalendarUrl = useMemo(
    () => buildGoogleCalendarUrl(config.calendar),
    [config.calendar]
  );

  const handleAppleCalendar = () => {
    downloadAppleCalendarIcs(config.calendar);
    onToast?.('Apple Calendar (.ics) file downloaded');
  };

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="page-4"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-transparent px-4 pb-32 pt-14 text-center min-[390px]:px-5 min-[390px]:pb-36 sm:px-8 sm:pb-28 sm:pt-12"
    >
      {/* Subtle warm watercolor wash */}
      <div aria-hidden="true" className="section-wash-left pointer-events-none absolute inset-0 z-0" />

      {/* Top Right: Hanging Brass Temple Bells flush top-0 right-0 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute right-0 top-0 z-10"
      >
        <div className="hanging-pivot animate-bell-sway-slow">
          <img
            src={config.images.templeBells}
            alt="Hanging antique brass temple bells"
            className="w-20 select-none object-contain opacity-100 min-[390px]:w-24 sm:w-36 md:w-44"
          />
        </div>
      </motion.div>

      {/* Bottom Left Corner: Sacred Kalash */}
      <motion.img
        src={config.images.kalash}
        alt="Sacred brass Kalash with coconut, mango leaves, and jasmine garland"
        initial={{ opacity: 0, x: -20, y: 12 }}
        whileInView={{ opacity: 0.98, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, delay: 0.12 }}
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-28 select-none object-contain min-[390px]:w-32 sm:w-52 md:w-64 lg:w-72"
      />

      {/* Bottom Right Corner: Delicate Pink Lotus Cluster matching video frame 00:09 */}
      <motion.img
        src={config.images.lotusCorner}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 18, y: 14 }}
        whileInView={{ opacity: 0.88, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, delay: 0.14 }}
        className="pointer-events-none absolute bottom-[-10px] right-[-14px] z-10 w-24 select-none object-contain min-[390px]:w-28 sm:bottom-[-12px] sm:right-[-16px] sm:w-44 md:w-52 lg:w-60"
      />

      {/* Center Content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto my-auto flex w-full max-w-[460px] flex-col items-center sm:max-w-[520px]"
      >
        {/* Top Center Trishul */}
        <img
          src={config.images.trishul}
          alt="Golden Trishul and Damaru motif"
          className="animate-float-gentle mb-2 w-20 select-none object-contain min-[390px]:w-24 sm:w-32 md:w-36"
        />

        {/* SAVE THE DATE Heading */}
        <p className="font-serif text-base font-medium uppercase tracking-[0.2em] text-[#4a3120] min-[390px]:text-lg min-[390px]:tracking-[0.22em] sm:text-xl md:text-2xl">
          {config.copy.saveTheDateHeading}
        </p>

        <DiamondDivider className="my-2.5 w-[76%] max-w-[230px] min-[390px]:max-w-[260px] sm:my-3 sm:max-w-[320px]" />

        {/* Large Day Number */}
        <h2 className="font-serif text-5xl font-bold leading-none tracking-[0.04em] text-maroon min-[390px]:text-6xl sm:text-7xl md:text-[5.5rem]">
          {config.date.dayNumber}
        </h2>

        <p className="mt-1 font-serif text-xl font-medium uppercase tracking-[0.14em] text-[#3a2618] min-[390px]:text-2xl min-[390px]:tracking-[0.16em] sm:text-3xl">
          {config.date.monthYear}
        </p>

        <p className="mt-1.5 font-serif text-sm font-medium tracking-[0.05em] text-[#5b412e] min-[390px]:text-base min-[390px]:tracking-[0.06em] sm:text-lg md:text-xl">
          {config.date.displayDayWithTime}
        </p>

        <DiamondDivider className="mt-3 w-[76%] max-w-[230px] min-[390px]:mt-3.5 min-[390px]:max-w-[260px] sm:mt-4 sm:max-w-[320px]" />

        {/* Italic Countdown Label */}
        <p className="mt-2 font-serif text-lg italic tracking-[0.05em] text-[#4a3120] min-[390px]:mt-2.5 min-[390px]:text-xl sm:text-2xl">
          {config.copy.countdownLabel}
        </p>

        {/* Responsive 4-Box Countdown Timer */}
        <div
          role="timer"
          aria-live="off"
          aria-label="Countdown to the wedding"
          className="mt-3.5 grid w-full max-w-[340px] grid-cols-4 gap-1.5 min-[390px]:mt-4 min-[390px]:max-w-[400px] min-[390px]:gap-2.5 sm:max-w-[440px] sm:gap-3.5"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#8e6c3d]/28 bg-[#f7f0e4]/62 px-1 py-2.5 shadow-[inset_0_1px_0_rgba(255,250,240,0.75)] backdrop-blur-[2px] min-[390px]:py-3.5 sm:py-4"
            >
              <span className="font-serif text-2xl font-bold tabular-nums leading-none text-[#3a2618] min-[390px]:text-3xl sm:text-4xl">
                {unit.value}
              </span>
              <span className="mt-1 font-serif text-[10px] font-medium tracking-[0.04em] text-[#664a34] min-[390px]:mt-1.5 min-[390px]:text-xs min-[390px]:tracking-[0.06em] sm:text-sm">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Stacked Calendar Pill Buttons */}
        <div className="mt-5 flex w-full max-w-[290px] flex-col items-center gap-2.5 min-[390px]:mt-6 min-[390px]:max-w-[340px] min-[390px]:gap-3 sm:mt-7 sm:max-w-[380px] sm:gap-3.5">
          <button
            type="button"
            onClick={handleAppleCalendar}
            className="w-full rounded-full bg-maroon px-5 py-3 font-serif text-sm font-medium tracking-[0.04em] text-[#f8f2e8] shadow-[0_10px_22px_-10px_rgba(92,29,27,0.55)] transition duration-300 hover:-translate-y-0.5 hover:bg-maroon-dark min-[390px]:px-6 min-[390px]:py-3.5 min-[390px]:text-base min-[390px]:tracking-[0.05em] sm:text-lg"
          >
            Add to Apple Calendar
          </button>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-outline w-full rounded-full px-5 py-3 font-serif text-sm font-medium tracking-[0.04em] min-[390px]:px-6 min-[390px]:py-3.5 min-[390px]:text-base sm:text-lg"
          >
            Add to Google Calendar
          </a>
        </div>
      </motion.div>
    </section>
  );
}
