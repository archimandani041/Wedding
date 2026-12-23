import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BananaLeavesCorner, CloudSwirl } from './Motifs';

const MEET_MS = 2320;
const HOLD_END_MS = 4950;
const FADE_DURATION = 0.95;
const TOTAL_DONE_MS = HOLD_END_MS + FADE_DURATION * 1000;

/**
 * Page 1: Exact Opening Handshake Intro matching the reference video.
 *   - Shiva's slate-blue hand (extended forearm with saffron tilak & double rudraksha beads)
 *     glides diagonally from the LEFT edge downward toward the lower-center.
 *   - Parvati's slender mehndi hand (dusty-pink gajra, slim gold bangles, crimson alta fingertips)
 *     glides in from the RIGHT side, arcs softly over the upper side of Shiva's hand,
 *     and settles delicately onto his white vibhuti stripes.
 *   - Anchored around a locked proportional coordinate rig so fingers meet identically
 *     across mobile phones, tablets (iPad), and desktop monitors.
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

      {/* Subtle floating golden bokeh & stardust motes matching the video */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        {[
          { l: '8%', t: '14%', d: 0.0, s: 8, o: 0.44 },
          { l: '22%', t: '24%', d: 0.4, s: 5, o: 0.56 },
          { l: '82%', t: '12%', d: 0.2, s: 7, o: 0.52 },
          { l: '68%', t: '18%', d: 0.8, s: 10, o: 0.30 },
          { l: '18%', t: '58%', d: 0.5, s: 7, o: 0.42 },
          { l: '78%', t: '52%', d: 0.2, s: 5, o: 0.50 },
          { l: '48%', t: '9%', d: 0.7, s: 7, o: 0.46 },
          { l: '60%', t: '66%', d: 0.4, s: 4, o: 0.48 },
          { l: '34%', t: '46%', d: 0.3, s: 6, o: 0.40 },
          { l: '91%', t: '34%', d: 0.65, s: 8, o: 0.32 },
          { l: '12%', t: '76%', d: 0.1, s: 5, o: 0.34 },
          { l: '86%', t: '74%', d: 0.55, s: 4, o: 0.40 },
          { l: '54%', t: '28%', d: 0.15, s: 6, o: 0.50 },
          { l: '40%', t: '20%', d: 0.9, s: 5, o: 0.44 },
        ].map((m, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.1, y: 12, scale: 0.85 }}
            animate={{ opacity: [0.16, m.o, 0.22], y: -26, scale: [0.85, 1.25, 0.9] }}
            transition={{ duration: 4.8, delay: m.d, ease: 'easeInOut' }}
            style={{ left: m.l, top: m.t, width: m.s, height: m.s }}
            className="absolute rounded-full bg-[#fff1c6] shadow-[0_0_14px_rgba(242,208,128,0.9)]"
          />
        ))}
      </div>

      {/* Soft golden cloud line motifs */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 0.72, x: 0 }}
        transition={{ duration: 1.4, delay: 0.1, ease: 'easeOut' }}
        className="pointer-events-none absolute right-[-8px] top-[14%] z-[4]"
      >
        <CloudSwirl className="h-auto w-[clamp(115px,22vw,260px)]" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 0.68, x: 0 }}
        transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
        className="pointer-events-none absolute bottom-[26%] left-[-12px] z-[4]"
      >
        <CloudSwirl className="h-auto w-[clamp(120px,24vw,270px)] -scale-x-100" />
      </motion.div>

      {/* Main Fluid Stage */}
      <motion.div
        animate={fadingOut ? { scale: 1.03, y: -8 } : { scale: 1, y: 0 }}
        transition={{ duration: FADE_DURATION, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full w-full flex-col items-center justify-between"
      >
        {/* Full-bleed Hands Zone — anchored independently so couple below is NEVER pushed off-screen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[clamp(90px,16svh,165px)] z-20 flex items-center justify-center overflow-visible">
          <div
            className="relative aspect-[1000/760] w-[max(100vw,min(106vw,1080px))] shrink-0 max-w-none overflow-visible sm:w-[min(106vw,102svh,1040px)]"
            style={{
              transform: 'translateY(clamp(-18px, -1.5svh, 0px))',
            }}
          >
            {/* Soft golden divine aura blooming once Parvati's fingertips touch Shiva's hand */}
            <div className="pointer-events-none absolute left-[46%] top-[36%] z-[15] -translate-x-1/2 -translate-y-1/2">
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={united ? { opacity: 0.92, scale: 1.25 } : { opacity: 0, scale: 0.4 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="divine-aura h-[34%] w-[42%] min-h-[170px] min-w-[220px] rounded-full"
              />
            </div>

            {/* Golden sparkle stars blooming right around the fingertip touch point */}
            {united && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[35]">
                {[
                  { l: '42%', t: '26%', dy: -32, s: 7, d: 0.0 },
                  { l: '53%', t: '22%', dy: -40, s: 8, d: 0.08 },
                  { l: '60%', t: '30%', dy: -26, s: 5, d: 0.16 },
                  { l: '36%', t: '34%', dy: -24, s: 5, d: 0.05 },
                  { l: '48%', t: '18%', dy: -34, s: 6, d: 0.2 },
                  { l: '31%', t: '22%', dy: -20, s: 4, d: 0.12 },
                  { l: '67%', t: '24%', dy: -22, s: 5, d: 0.14 },
                ].map((sp, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.25, y: 0 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.25, 1.4, 0.35], y: sp.dy }}
                    transition={{ duration: 1.45, delay: sp.d, ease: 'easeOut' }}
                    style={{ left: sp.l, top: sp.t, width: sp.s, height: sp.s }}
                    className="absolute rounded-full bg-[#fff5d2] shadow-[0_0_14px_rgba(245,205,112,0.95)]"
                  />
                ))}
              </div>
            )}

            {/* Left Hand — Lord Shiva (BIG video-matching close-up sweeping diagonally from LEFT straight DOWN toward bottom-center) */}
            <motion.div
              animate={united ? { y: 3 } : { y: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className={`pointer-events-none absolute inset-0 z-20 ${united ? 'animate-hand-wave' : ''}`}
            >
              <motion.img
                key={`shiva-${replayKey}`}
                src={config.images.shivaHand}
                alt="Lord Shiva's slate-blue hand with double rudraksha beads, dangling tassels, saffron tilak, and white vibhuti lines"
                initial={{ x: '-48%', y: '-54%', rotate: -14 }}
                animate={{ x: '0%', y: '0%', rotate: -8 }}
                transition={{
                  x: { duration: 2.25, ease: [0.32, 0.06, 0.24, 1] },
                  y: { duration: 2.25, ease: [0.32, 0.06, 0.24, 1] },
                  rotate: { duration: 2.25, ease: [0.3, 0.05, 0.25, 1] },
                }}
                style={{
                  left: '-14.5%',
                  top: '-15.5%',
                  width: '86%',
                  transformOrigin: '50% 50%',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 7%, black 100%)',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 7%, black 100%)',
                }}
                className="pointer-events-none absolute select-none object-contain opacity-100 will-change-transform"
              />
            </motion.div>

            {/* Right Hand — Goddess Parvati (fluid wave-arc up from BOTTOM-RIGHT + flowing waving crimson bridal saree) */}
            <motion.div
              animate={united ? { y: 3 } : { y: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className={`pointer-events-none absolute inset-0 z-30 ${united ? 'animate-hand-wave' : ''}`}
            >
              <motion.div
                key={`parvati-${replayKey}`}
                initial={{ x: '48%', y: '108%', rotate: 18 }}
                animate={{ x: '0%', y: '0%', rotate: 35 }}
                transition={{
                  x: { duration: 2.15, delay: 0.15, ease: [0.32, 0.06, 0.24, 1] },
                  y: { duration: 2.15, delay: 0.15, ease: [0.32, 0.06, 0.24, 1] },
                  rotate: { duration: 2.15, delay: 0.15, ease: [0.3, 0.05, 0.25, 1] },
                }}
                style={{
                  left: '18.5%',
                  top: '-15.8%',
                  width: '75%',
                  aspectRatio: '1 / 1',
                  transformOrigin: '50% 50%',
                }}
                className="pointer-events-none absolute will-change-transform"
              >
                {/* Flowing waving crimson silk saree layer tucked right behind bangles */}
                <img
                  src={config.images.parvatiSareePage1}
                  alt=""
                  aria-hidden="true"
                  style={{
                    transformOrigin: '78% 26%',
                    WebkitMaskImage:
                      'linear-gradient(to left, transparent 0%, black 6%, black 100%)',
                    maskImage:
                      'linear-gradient(to left, transparent 0%, black 6%, black 100%)',
                  }}
                  className="animate-saree-wave pointer-events-none absolute inset-0 h-full w-full select-none object-contain opacity-100"
                />
                {/* Crisp solid hand, mehndi, jasmine gajra & gold bangles layer */}
                <img
                  src={config.images.parvatiHandOnly}
                  alt="Goddess Parvati's fair mehndi-covered hand with gold bangles, white jasmine gajra, pearl tassels, and crimson silk saree"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain opacity-100"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Lower Zone: Bride & Groom pinned flush bottom-center — right as the hands meet, the bride tenderly leans her head onto the groom's shoulder */}
        <div className="pointer-events-none relative z-10 mt-auto flex w-full shrink-0 items-end justify-center">
          <motion.div
            key={`couple-wrap-${replayKey}`}
            initial={{ opacity: 0.94, y: 18 }}
            animate={fadingOut ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            transition={{
              duration: fadingOut ? FADE_DURATION * 0.85 : 1.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-[clamp(108px,min(40vw,24svh),260px)] aspect-[944/1100] origin-bottom select-none"
          >
            {/* Groom layer (stays gently steady, leans very softly inward as hands unite) */}
            <motion.img
              src={config.images.groomPage1}
              alt="Groom looking up toward the divine hands"
              initial={{ x: '0%', rotate: 0 }}
              animate={united ? { x: '-1.2%', rotate: -0.8 } : { x: '0%', rotate: 0 }}
              transition={{ duration: 1.55, delay: united ? 0.12 : 0, ease: [0.37, 0, 0.63, 1] }}
              style={{ transformOrigin: '66% 100%' }}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-contain object-bottom will-change-transform"
            />
            {/* Bride layer (upright while hands approach, tenderly leans her head onto the groom's shoulder once united!) */}
            <motion.img
              src={config.images.bridePage1}
              alt="Bride leaning gently on the groom's shoulder as the divine hands unite"
              initial={{ x: '0%', rotate: 0 }}
              animate={united ? { x: '1%', rotate: 7.5 } : { x: '0%', rotate: 0 }}
              transition={{ duration: 1.55, delay: united ? 0.12 : 0, ease: [0.37, 0, 0.63, 1] }}
              style={{ transformOrigin: '38% 100%' }}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none object-contain object-bottom will-change-transform"
            />
          </motion.div>
        </div>

        {/* Bottom-left botanical banana leaves */}
        <motion.div
          initial={{ opacity: 0, x: -16, rotate: -2 }}
          animate={fadingOut ? { opacity: 0, x: -10 } : { opacity: 0.82, x: 0, rotate: 0 }}
          transition={{ duration: fadingOut ? FADE_DURATION * 0.85 : 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 left-[-14px] z-[6]"
        >
          <BananaLeavesCorner side="left" className="h-auto w-[clamp(105px,24vw,240px)]" />
        </motion.div>

        {/* Bottom-left elephant-on-table vignette */}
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
          className="pointer-events-none absolute bottom-[-4px] left-0 z-[8] w-[clamp(68px,min(22vw,20svh),190px)] select-none object-contain opacity-100"
        />

        {/* Bottom-right tall banana leaves */}
        <motion.div
          initial={{ opacity: 0, x: 16, rotate: 2 }}
          animate={fadingOut ? { opacity: 0, x: 10 } : { opacity: 0.88, x: 0, rotate: 0 }}
          transition={{
            duration: fadingOut ? FADE_DURATION * 0.85 : 1.2,
            delay: 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute bottom-0 right-[-14px] z-[8]"
        >
          <BananaLeavesCorner side="right" className="h-auto w-[clamp(105px,26vw,255px)]" />
        </motion.div>

        {/* Subtle tap-to-skip pill button */}
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] z-40 rounded-full border border-[#8e6c3d]/40 bg-[#f7f0e4]/80 px-3.5 py-1.5 font-serif text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c4330] backdrop-blur-sm transition hover:bg-[#f7f0e4] sm:bottom-6 sm:right-6 sm:top-auto"
        >
          Skip
        </button>
      </motion.div>
    </motion.section>
  );
}
