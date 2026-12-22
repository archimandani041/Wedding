import React, { useEffect, useRef } from 'react';

/**
 * Lightweight HTML5 Canvas overlay rendering subtle drifting golden dust
 * and gentle shimmer sparkles across the viewport.
 */
export default function GoldenDustCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    let animationId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const createParticle = (initial = false) => {
      const isSparkle = Math.random() > 0.72;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + Math.random() * 40,
        radius: isSparkle ? 1.4 + Math.random() * 2.1 : 0.7 + Math.random() * 1.4,
        speedY: 0.14 + Math.random() * 0.32,
        speedX: (Math.random() - 0.5) * 0.22,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 0.25 + Math.random() * 0.55,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.012 + Math.random() * 0.025,
        baseAlpha: isSparkle ? 0.42 + Math.random() * 0.38 : 0.18 + Math.random() * 0.28,
        hue: Math.random() > 0.35 ? '204, 165, 84' : '236, 206, 134',
        isSparkle,
      };
    };

    let particles = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 42 : 68;
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () => createParticle(true));
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) particles.push(createParticle(true));
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.y -= p.speedY;
          p.driftPhase += 0.01;
          p.x += p.speedX + Math.sin(p.driftPhase) * p.driftAmp * 0.25;
          p.twinklePhase += p.twinkleSpeed;

          if (p.y < -20) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x < -15) p.x = width + 10;
          if (p.x > width + 15) p.x = -10;
        }

        const alpha = Math.max(
          0.04,
          p.baseAlpha * (0.58 + 0.42 * Math.sin(p.twinklePhase))
        );

        // Soft warm radial halo
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.4);
        glow.addColorStop(0, `rgba(${p.hue}, ${alpha})`);
        glow.addColorStop(0.5, `rgba(${p.hue}, ${alpha * 0.35})`);
        glow.addColorStop(1, `rgba(${p.hue}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
        ctx.fill();

        // Crisp sparkle star core for larger motes
        if (p.isSparkle && alpha > 0.34) {
          const arm = p.radius * 2.2;
          ctx.strokeStyle = `rgba(255, 242, 198, ${alpha * 0.72})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x - arm, p.y);
          ctx.lineTo(p.x + arm, p.y);
          ctx.moveTo(p.x, p.y - arm);
          ctx.lineTo(p.x, p.y + arm);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
