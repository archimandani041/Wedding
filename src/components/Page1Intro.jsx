import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BananaLeavesCorner, CloudSwirl } from './Motifs';

const MEET_MS = 1950;
const HOLD_END_MS = 3250;
const FADE_DURATION = 0.95;
const TOTAL_DONE_MS = HOLD_END_MS + FADE_DURATION * 1000;

/**
 * Page 1: Full-Viewport Responsive Opening Handshake Intro (matches video 0:00 – 0:03)
 *
 *   - Uses ONLY the two separate transparent hands (`shiva-hand.png` & `parvati-hand.png`).
 *     No `hands-close.png` red-sleeve image on Page 1.
 *   - Left Hand (Lord Shiva): glides smoothly from top-left reaching down-right.
 *   - Right Hand (Goddess Parvati): glides smoothly from bottom-right/right curving
 *     up-left so her fair mehndi fingers gently meet/rest on Shiva's hand.
 *   - Bottom Center: Bride & Groom gazing upward toward the divine hands.
 */
export default function Page1Intro({ config, replayKey, onTransitionStart, onComplete }) {
  const [united, setUnited] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    setUnited(false);
    setFadingOut(false);

    const meetTimer = setTimeout(() => setUnited(true), MEET_MS);
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
      onTransitionStart?.();
    }, HOLD_END_MS);
    const doneTimer = setTimeout(() => onComplete?.(), TOTAL_DONE_MS);

    return () => {
      clearTimeout(meetTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [replayKey, onTransitionStart, onComplete]);

  const handleSkip = () => {
    if (fadingOut) return;
    setFadingOut(true);
    onTransitionStart?.();
    setTimeout(() => onComplete?.(), FADE_DURATION * 1000);
  };

  return (
    <motion.section
      id="page-1"
      key={`intro-wrap-${replayKey}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: FADE_DURATION, ease: [0.4, 0, 0.2, 1] }}
      className="parchment-canvas fixed inset-0 z-40 h-[100dvh] w-full overflow-hidden"
      style={{ pointerEvents: fadingOut ? 'none' : 'auto' }}
    >
      {/* Continuous watercolor paper grain */}
      <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-[1]" />

      {/* Subtle floating golden bokeh & stardust motes across entire viewport */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        {[
          { l: '8%', t: '14%', d: 0.0, s: 7, o: 0.36 },
          { l: '22%', t: '24%', d: 0.5, s: 4, o: 0.48 },
          { l: '82%', t: '12%', d: 0.3, s: 6, o: 0.5 },
          { l: '68%', t: '18%', d: 0.9, s: 9, o: 0.24 },
          { l: '18%', t: '58%', d: 0.6, s: 6, o: 0.36 },
          { l: '78%', t: '52%', d: 0.2, s: 5, o: 0.44 },
          { l: '48%', t: '9%', d: 0.8, s: 6, o: 0.42 },
          { l: '60%', t: '66%', d: 0.4, s: 4, o: 0.46 },
          { l: '34%', t: '46%', d: 0.3, s: 5, o: 0.35 },
          { l: '91%', t: '34%', d: 0.7, s: 7, o: 0.28 },
          { l: '12%', t: '76%', d: 0.1, s: 5, o: 0.32 },
          { l: '86%', t: '74%', d: 0.55, s: 4, o: 0.38 },
        ].map((m, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.08, y: 12, scale: 0.8 }}
            animate={{ opacity: [0.12, m.o, 0.2], y: -28, scale: [0.85, 1.2, 0.9] }}
            transition={{ duration: 4.5, delay: m.d, ease: 'easeInOut' }}
            style={{ left: m.l, top: m.t, width: m.s, height: m.s }}
            className="absolute rounded-full bg-[#e3c278] shadow-[0_0_12px_rgba(227,194,120,0.85)]"
          />
        ))}
      </div>

      {/* Soft golden cloud line motifs matching the uploaded video */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 0.75, x: 0 }}
        transition={{ duration: 1.4, delay: 0.1, ease: 'easeOut' }}
        className="pointer-events-none absolute right-[-8px] top-[10%] z-[4]"
      >
        <CloudSwirl className="h-16 w-40 sm:h-20 sm:w-52 md:h-24 md:w-64" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 0.72, x: 0 }}
        transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
        className="pointer-events-none absolute bottom-[26%] left-[-12px] z-[4]"
      >
        <CloudSwirl className="h-16 w-44 -scale-x-100 sm:h-20 sm:w-56 md:h-24 md:w-64" />
      </motion.div>

      {/* Main Responsive Stage: Hands reach across full width harmoniously */}
      <motion.div
        animate={fadingOut ? { scale: 1.03, y: -8 } : { scale: 1, y: 0 }}
        transition={{ duration: FADE_DURATION, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        {/* Locked-aspect hands stage so Shiva & Parvati's hands meet cleanly on EVERY screen size */}
        <div className="pointer-events-none absolute inset-x-0 top-[7%] z-20 flex h-[54dvh] items-center justify-center px-2 sm:top-[6%] sm:h-[58dvh] sm:px-0">
          <div className="relative aspect-square w-full max-w-[360px] max-h-[54dvh] sm:h-full sm:w-auto sm:max-h-[540px] sm:max-w-full">
            {/* Soft golden divine aura blooming once hands unite */}
            <div className="pointer-events-none absolute left-[52%] top-[42%] z-[15] -translate-x-1/2 -translate-y-1/2">
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.45 }}
                animate={
                  united
                    ? { opacity: 0.85, scale: 1.2 }
                    : { opacity: 0, scale: 0.45 }
                }
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="divine-aura h-60 w-72 rounded-full sm:h-72 sm:w-[22rem]"
              />
            </div>

            {/* Golden sparkle stars blooming around the meeting point */}
            {united && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[35]">
                {[
                  { l: '42%', t: '28%', dy: -28, s: 6, d: 0.0 },
                  { l: '56%', t: '22%', dy: -36, s: 7, d: 0.1 },
                  { l: '64%', t: '34%', dy: -24, s: 5, d: 0.18 },
                  { l: '36%', t: '38%', dy: -22, s: 5, d: 0.06 },
                  { l: '50%', t: '16%', dy: -32, s: 6, d: 0.22 },
                  { l: '29%', t: '24%', dy: -18, s: 4, d: 0.12 },
                  { l: '71%', t: '26%', dy: -20, s: 4, d: 0.15 },
                ].map((sp, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.3, y: 0 }}
                    animate={{ opacity: [0, 0.95, 0], scale: [0.3, 1.35, 0.4], y: sp.dy }}
                    transition={{ duration: 1.35, delay: sp.d, ease: 'easeOut' }}
                    style={{ left: sp.l, top: sp.t, width: sp.s, height: sp.s }}
                    className="absolute rounded-full bg-[#fff3c8] shadow-[0_0_12px_rgba(242,200,107,0.95)]"
                  />
                ))}
              </div>
            )}

            {/* Left Hand — Lord Shiva: continuous smooth glide from TOP-LEFT down & right */}
            <motion.div
              animate={united ? { y: 3 } : { y: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 z-20"
            >
              <motion.img
                key={`shiva-${replayKey}`}
                src={config.images.shivaHand}
                alt="Lord Shiva's blue-grey hand with rudraksha beads and vibhuti lines"
                initial={{ x: '-36%', y: '-16%', rotate: -26 }}
                animate={{ x: '0%', y: '0%', rotate: -20 }}
                transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute left-[-18%] top-[4%] w-[86%] select-none object-contain opacity-100 will-change-transform"
              />
            </motion.div>

            {/* Right Hand — Goddess Parvati: curved glide from RIGHT/BOTTOM-RIGHT to meet Shiva's hand */}
            <motion.div
              animate={united ? { y: 3 } : { y: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 z-30"
            >
              <motion.img
                key={`parvati-${replayKey}`}
                src={config.images.parvatiHand}
                alt="Goddess Parvati's fair mehndi-covered hand with gold bangles and jasmine garland"
                initial={{ x: '54%', y: '56%', rotate: 34 }}
                animate={{ x: '0%', y: '0%', rotate: 54 }}
                transition={{
                  x: { duration: 2.05, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 2.05, ease: [0.06, 0.85, 0.22, 1] },
                  rotate: { duration: 2.05, ease: [0.18, 0.9, 0.3, 1] },
                }}
                className="pointer-events-none absolute left-[42%] top-[5%] w-[78%] select-none object-contain opacity-100 drop-shadow-[0_10px_14px_rgba(58,38,24,0.2)] will-change-transform"
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom-left botanical banana leaves flush at bottom-left corner */}
        <motion.div
          initial={{ opacity: 0, x: -16, rotate: -2 }}
          animate={fadingOut ? { opacity: 0, x: -10 } : { opacity: 0.85, x: 0, rotate: 0 }}
          transition={{ duration: fadingOut ? FADE_DURATION * 0.85 : 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 left-[-14px] z-[6]"
        >
          <BananaLeavesCorner side="left" className="h-28 w-28 min-[400px]:h-32 min-[400px]:w-32 sm:h-52 sm:w-52 md:h-60 md:w-60" />
        </motion.div>

        {/* Bottom-left elephant-on-table / pot vignette flush at bottom-left corner */}
        <motion.img
          src={config.images.elephantTable}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, x: -12, y: 12 }}
          animate={fadingOut ? { opacity: 0, y: 10 } : { opacity: 1, x: 0, y: 0 }}
          transition={{
            duration: fadingOut ? FADE_DURATION * 0.85 : 1.2,
            delay: 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute bottom-[-4px] left-0 z-[8] w-20 select-none object-contain opacity-100 min-[400px]:w-24 sm:w-40 md:w-48"
        />

        {/* Bottom-right tall banana leaves flush at bottom-right corner */}
        <motion.div
          initial={{ opacity: 0, x: 16, rotate: 2 }}
          animate={fadingOut ? { opacity: 0, x: 10 } : { opacity: 0.92, x: 0, rotate: 0 }}
          transition={{
            duration: fadingOut ? FADE_DURATION * 0.85 : 1.2,
            delay: 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute bottom-0 right-[-14px] z-[8]"
        >
          <BananaLeavesCorner side="right" className="h-28 w-28 min-[400px]:h-36 min-[400px]:w-36 sm:h-56 sm:w-56 md:h-64 md:w-64" />
        </motion.div>

        {/* Bride & Groom anchored flush BOTTOM-CENTER gazing upward */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-center">
          <motion.img
            key={`couple-${replayKey}`}
            src={config.images.couple}
            alt="Bride and groom looking up toward the divine hands"
            initial={{ opacity: 0.94, y: 18 }}
            animate={fadingOut ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            transition={{
              duration: fadingOut ? FADE_DURATION * 0.85 : 1.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none relative z-10 w-[138px] origin-bottom select-none object-contain object-bottom will-change-transform min-[390px]:w-[158px] min-[430px]:w-[175px] sm:w-[235px] md:w-[265px]"
          />
        </div>

        {/* Subtle tap-to-skip pill button */}
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] z-40 rounded-full border border-[#8e6c3d]/40 bg-[#f7f0e4]/75 px-3.5 py-1.5 font-serif text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c4330] backdrop-blur-sm transition hover:bg-[#f7f0e4] sm:bottom-6 sm:right-6 sm:top-auto"
        >
          Skip
        </button>
      </motion.div>
    </motion.section>
  );
}
