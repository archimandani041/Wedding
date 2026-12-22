import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Floating top-left audio toggle button for `public/audio/wedding-song.mp3`.
 * Gracefully handles browser autoplay restrictions by attempting playback
 * on the first user tap/click/scroll if initially blocked.
 */
export default function AudioControl({ audioConfig, onToast }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioMissing, setAudioMissing] = useState(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = audioConfig.volume ?? 0.45;
    audio.loop = true;

    const tryPlay = async () => {
      if (userPausedRef.current || audioMissing) return false;
      try {
        await audio.play();
        setIsPlaying(true);
        return true;
      } catch {
        setIsPlaying(false);
        return false;
      }
    };

    const handleFirstInteraction = async () => {
      if (!audioConfig.autoStartOnInteraction || userPausedRef.current) return;
      const started = await tryPlay();
      if (started) {
        cleanupListeners();
      }
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    // Attempt muted-free autoplay first (works if browser allows)
    tryPlay().then((started) => {
      if (!started && audioConfig.autoStartOnInteraction) {
        window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
        window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
        window.addEventListener('scroll', handleFirstInteraction, { passive: true });
        window.addEventListener('keydown', handleFirstInteraction);
      }
    });

    return () => {
      cleanupListeners();
    };
  }, [audioConfig.autoStartOnInteraction, audioConfig.volume, audioMissing]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioMissing) {
      onToast?.('Add your music file at public/audio/wedding-song.mp3');
      return;
    }

    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        onToast?.('Tap again after adding public/audio/wedding-song.mp3');
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioConfig.src}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setAudioMissing(true);
          setIsPlaying(false);
        }}
      />

      <motion.button
        type="button"
        onClick={toggleAudio}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
        title={
          audioMissing
            ? 'Drop wedding-song.mp3 into public/audio/'
            : isPlaying
              ? 'Mute music'
              : 'Play music'
        }
        className="fixed left-[max(0.75rem,env(safe-area-inset-left))] top-[max(0.75rem,env(safe-area-inset-top))] z-50 flex h-9 w-9 items-center justify-center rounded-full border border-[#8e6c3d]/45 bg-[#f7f0e4]/80 text-maroon shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-maroon/60 hover:bg-[#f7f0e4] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:left-5 sm:top-5 sm:h-10 sm:w-10"
      >
        {isPlaying && (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full border border-gold/40 opacity-60"
            style={{ animationDuration: '2.6s' }}
          />
        )}
        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-maroon" strokeWidth={1.75} />
        ) : (
          <VolumeX className="h-4 w-4 text-charcoal-muted" strokeWidth={1.75} />
        )}
      </motion.button>
    </>
  );
}
