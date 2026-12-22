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
 * Page 4: Fluid Responsive Save The Date & Live Countdown
 *   - All corner art scales smoothly via `clamp()` combining `vw` & `svh` so nothing collides
 *     on small phones, tablets, landscape screens, or ultrawide monitors.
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
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-transparent px-[clamp(16px,4vw,32px)] pb-[clamp(108px,20svh,168px)] pt-[clamp(48px,8svh,72px)] text-center lg:pb-[clamp(64px,10svh,110px)]"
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
            className="w-[clamp(70px,min(17vw,22svh),176px)] select-none object-contain opacity-100"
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
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-[clamp(90px,min(22vw,26svh),275px)] select-none object-contain"
      />

      {/* Bottom Right Corner: Delicate Pink Lotus Cluster */}
      <motion.img
        src={config.images.lotusCorner}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 18, y: 14 }}
        whileInView={{ opacity: 0.88, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, delay: 0.14 }}
        className="pointer-events-none absolute bottom-[-10px] right-[-14px] z-10 w-[clamp(80px,min(19vw,23svh),230px)] select-none object-contain"
      />

      {/* Center Content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-[520px] flex-col items-center"
      >
        {/* Top Center Trishul */}
        <img
          src={config.images.trishul}
          alt="Golden Trishul and Damaru motif"
          className="animate-float-gentle mb-2 w-[clamp(74px,min(18vw,15svh),142px)] select-none object-contain"
        />

        {/* SAVE THE DATE Heading */}
        <p className="font-serif text-[clamp(1rem,4vw,1.5rem)] font-medium uppercase tracking-[clamp(0.16em,0.5vw,0.22em)] text-[#4a3120]">
          {config.copy.saveTheDateHeading}
        </p>

        <DiamondDivider className="my-2.5 w-[min(80%,320px)]" />

        {/* Large Day Number */}
        <h2 className="font-serif text-[clamp(3.2rem,14vw,5.5rem)] font-bold leading-none tracking-[0.04em] text-maroon">
          {config.date.dayNumber}
        </h2>

        <p className="mt-1 font-serif text-[clamp(1.25rem,5vw,1.9rem)] font-medium uppercase tracking-[clamp(0.12em,0.4vw,0.16em)] text-[#3a2618]">
          {config.date.monthYear}
        </p>

        <p className="mt-1.5 font-serif text-[clamp(0.9rem,3.2vw,1.2rem)] font-medium tracking-[0.05em] text-[#5b412e]">
          {config.date.displayDayWithTime}
        </p>

        <DiamondDivider className="mt-3 w-[min(80%,320px)]" />

        {/* Italic Countdown Label */}
        <p className="mt-2.5 font-serif text-[clamp(1.1rem,4vw,1.5rem)] italic tracking-[0.05em] text-[#4a3120]">
          {config.copy.countdownLabel}
        </p>

        {/* Responsive 4-Box Countdown Timer */}
        <div
          role="timer"
          aria-live="off"
          aria-label="Countdown to the wedding"
          className="mt-3.5 grid w-full max-w-[min(94vw,440px)] grid-cols-4 gap-[clamp(6px,2vw,14px)]"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#8e6c3d]/28 bg-[#f7f0e4]/65 px-1 py-[clamp(10px,2.5svh,16px)] shadow-[inset_0_1px_0_rgba(255,250,240,0.75)] backdrop-blur-[2px]"
            >
              <span className="font-serif text-[clamp(1.35rem,6vw,2.25rem)] font-bold tabular-nums leading-none text-[#3a2618]">
                {unit.value}
              </span>
              <span className="mt-1 font-serif text-[clamp(0.6rem,2.4vw,0.875rem)] font-medium tracking-[0.04em] text-[#664a34]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Stacked Calendar Pill Buttons */}
        <div className="mt-5 flex w-full max-w-[min(92vw,370px)] flex-col items-center gap-3 sm:mt-7">
          <button
            type="button"
            onClick={handleAppleCalendar}
            className="w-full rounded-full bg-maroon px-5 py-3 font-serif text-[clamp(0.9rem,3.4vw,1.1rem)] font-medium tracking-[0.04em] text-[#f8f2e8] shadow-[0_10px_22px_-10px_rgba(92,29,27,0.55)] transition duration-300 hover:-translate-y-0.5 hover:bg-maroon-dark sm:py-3.5"
          >
            Add to Apple Calendar
          </button>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-outline w-full rounded-full px-5 py-3 font-serif text-[clamp(0.9rem,3.4vw,1.1rem)] font-medium tracking-[0.04em] sm:py-3.5"
          >
            Add to Google Calendar
          </a>
        </div>
      </motion.div>
    </section>
  );
}
