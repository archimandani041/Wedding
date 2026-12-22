import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import weddingConfig from './config/weddingConfig';
import GoldenDustCanvas from './components/GoldenDustCanvas';
import AudioControl from './components/AudioControl';
import Page1Intro from './components/Page1Intro';
import Page2HeroTitle from './components/Page2HeroTitle';
import Page3FormalInvite from './components/Page3FormalInvite';
import Page4SaveTheDate from './components/Page4SaveTheDate';
import Page5Celebrations from './components/Page5Celebrations';
import Page6ThankYou from './components/Page6ThankYou';
import Toast from './components/Toast';

export default function App() {
  const [replayKey, setReplayKey] = useState(0);
  // 'playing' -> Page 1 plays | 'revealing' -> Page 1 dissolves while Page 2 blossoms | 'done' -> Page 1 unmounted
  const [introPhase, setIntroPhase] = useState('playing');
  const [toastMessage, setToastMessage] = useState('');
  const [showExitOverlay, setShowExitOverlay] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Lock page scroll while the opening handshake intro plays
  useEffect(() => {
    if (introPhase !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introPhase]);

  const handleTransitionStart = useCallback(() => {
    setIntroPhase('revealing');
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroPhase('done');
  }, []);

  const handleReplay = useCallback(() => {
    setShowExitOverlay(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setReplayKey((prev) => prev + 1);
      setIntroPhase('playing');
    }, 320);
  }, []);

  const handleShare = useCallback(async () => {
    const shareUrl = weddingConfig.share.url || window.location.href;
    const shareData = {
      title: weddingConfig.share.title,
      text: weddingConfig.share.text,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Invitation link copied to clipboard');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('Invitation link copied to clipboard');
      } catch {
        showToast('Copy this URL from your address bar to share');
      }
      document.body.removeChild(textarea);
    }
  }, [showToast]);

  const handleClose = useCallback(() => {
    setShowExitOverlay(true);
  }, []);

  const handleReopen = useCallback(() => {
    setShowExitOverlay(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="parchment-canvas relative min-h-screen w-full overflow-x-clip text-[#3a2618]">
      {/* Seamless fixed cold-press watercolor paper grain across the entire document */}
      <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-[5]" />

      {/* Subtle golden dust & sparkle motes */}
      <GoldenDustCanvas />

      {/* Floating top-left audio toggle visible across all 6 pages */}
      <AudioControl audioConfig={weddingConfig.audio} onToast={showToast} />

      {/* Page 1 Opening Overlay — smoothly cross-dissolves in sync with Page 2 reveal */}
      {introPhase !== 'done' && (
        <Page1Intro
          config={weddingConfig}
          replayKey={replayKey}
          onTransitionStart={handleTransitionStart}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Full-width responsive Pages 2–6 matching the edge-to-edge tablet/web presentation in the video */}
      <main className="relative z-10 min-h-screen w-full">
        <Page2HeroTitle
          config={weddingConfig}
          heroVisible={introPhase !== 'playing'}
          replayKey={replayKey}
        />
        <Page3FormalInvite config={weddingConfig} />
        <Page4SaveTheDate config={weddingConfig} onToast={showToast} />
        <Page5Celebrations config={weddingConfig} />
        <Page6ThankYou
          config={weddingConfig}
          onReplay={handleReplay}
          onShare={handleShare}
          onClose={handleClose}
        />
      </main>

      {/* Graceful Exit Overlay */}
      <AnimatePresence>
        {showExitOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="parchment-canvas fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
            role="dialog"
            aria-modal="true"
            aria-label="Closing blessing"
          >
            <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0" />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-w-md flex-col items-center"
            >
              <img
                src={weddingConfig.images.omSymbol}
                alt="Sacred Om symbol"
                className="mb-4 w-20 object-contain mix-blend-multiply sm:w-24"
              />
              <h2 className="script-ink font-script text-5xl sm:text-6xl">
                With Blessings
              </h2>
              <p className="mt-3 font-serif text-base italic leading-relaxed text-[#5b412e] sm:text-lg">
                We look forward to celebrating with you on {weddingConfig.date.displayDate}.
              </p>
              <p className="mt-4 font-serif text-xs font-semibold uppercase tracking-[0.26em] text-maroon">
                {weddingConfig.couple.brideFull} &amp; {weddingConfig.couple.groomFull}
              </p>
              <button
                type="button"
                onClick={handleReopen}
                className="pill-outline mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 font-serif text-base font-medium tracking-[0.08em]"
              >
                <RotateCcw className="h-4 w-4 text-maroon" strokeWidth={1.8} />
                <span>Reopen Invitation</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toast message={toastMessage} />
    </div>
  );
}
