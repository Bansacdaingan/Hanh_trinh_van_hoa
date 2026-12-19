import React, { useEffect, useRef } from 'react';
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { resolveAssetUrl } from '../utils/assetUrl';

export type BackdropSceneId =
  | 'dawn-panorama'
  | 'deep-forest'
  | 'village-hearth'
  | 'brocade-gold'
  | 'waterfall-night';

interface CinematicBackdropStageProps {
  scene: BackdropSceneId;
  ethnicAccentHex?: string;
  fixed?: boolean;
  paused?: boolean;
  className?: string;
}

interface SceneConfig {
  imageSrc: string;
  imageOpacity: string;
  fallbackGradient: string;
  scrimClass: string;
  sunbeamColor: string;
  particleHue: 'gold' | 'firefly' | 'ember' | 'mist';
  ridgeFar: string;
  ridgeMid: string;
  showWaterfallAccent?: boolean;
}

const SCENE_CONFIGS: Record<BackdropSceneId, SceneConfig> = {
  'dawn-panorama': {
    imageSrc: '/src/assets/images/bg_highland_dawn_1796909610506.jpg',
    imageOpacity: 'opacity-45',
    fallbackGradient: 'linear-gradient(160deg, #161412 0%, #241C16 48%, #101A17 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#141210]/70 via-[#181512]/58 to-[#12100E]/92',
    sunbeamColor: 'rgba(251, 191, 36, 0.22)',
    particleHue: 'gold',
    ridgeFar: '#1E2823',
    ridgeMid: '#141B17'
  },
  'deep-forest': {
    imageSrc: '/src/assets/images/bg_deep_forest_1796909611327.jpg',
    imageOpacity: 'opacity-36',
    fallbackGradient: 'linear-gradient(170deg, #0E1713 0%, #151E19 52%, #141210 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#101412]/78 via-[#121614]/72 to-[#10110F]/94',
    sunbeamColor: 'rgba(217, 249, 157, 0.16)',
    particleHue: 'firefly',
    ridgeFar: '#14241C',
    ridgeMid: '#0D1712',
    showWaterfallAccent: true
  },
  'village-hearth': {
    imageSrc: '/src/assets/images/bg_village_hearth_1796909610111.jpg',
    imageOpacity: 'opacity-38',
    fallbackGradient: 'linear-gradient(165deg, #1C1410 0%, #241913 50%, #12100E 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#161210]/76 via-[#1B1511]/72 to-[#12100E]/94',
    sunbeamColor: 'rgba(245, 158, 11, 0.24)',
    particleHue: 'ember',
    ridgeFar: '#261C15',
    ridgeMid: '#181310'
  },
  'brocade-gold': {
    imageSrc: '/src/assets/images/bg_highland_dawn_1796909610506.jpg',
    imageOpacity: 'opacity-20',
    fallbackGradient: 'radial-gradient(circle at 50% 25%, #2D2114 0%, #181411 55%, #110F0D 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#171310]/82 via-[#191512]/80 to-[#110F0D]/95',
    sunbeamColor: 'rgba(245, 158, 11, 0.20)',
    particleHue: 'gold',
    ridgeFar: '#251E16',
    ridgeMid: '#181410'
  },
  'waterfall-night': {
    imageSrc: '/src/assets/images/bg_waterfall_night_1796909610232.jpg',
    imageOpacity: 'opacity-42',
    fallbackGradient: 'linear-gradient(175deg, #0D191B 0%, #112224 48%, #0C1213 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#0E1618]/72 via-[#101C1E]/68 to-[#0B1214]/94',
    sunbeamColor: 'rgba(103, 232, 249, 0.14)',
    particleHue: 'mist',
    ridgeFar: '#122628',
    ridgeMid: '#0B1719',
    showWaterfallAccent: true
  }
};

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  alphaMax: number;
  isCoolAccent: boolean;
}

export const CinematicBackdropStage: React.FC<CinematicBackdropStageProps> = ({
  scene,
  ethnicAccentHex = '#D97706',
  fixed = true,
  paused = false,
  className = ''
}) => {
  const { mode } = useVisualEffects();
  const cfg = SCENE_CONFIGS[scene];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const farRidgeRef = useRef<HTMLDivElement | null>(null);
  const midRidgeRef = useRef<HTMLDivElement | null>(null);

  // On-demand GPU-only pointer & scroll parallax in cinematic desktop mode
  useEffect(() => {
    if (mode !== 'cinematic' || paused) {
      if (farRidgeRef.current) farRidgeRef.current.style.transform = 'translate3d(0,0,0)';
      if (midRidgeRef.current) midRidgeRef.current.style.transform = 'translate3d(0,0,0)';
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let targetScroll = Math.min(28, (window.scrollY || 0) * 0.035);
    let currentX = 0;
    let currentY = 0;
    let currentScroll = targetScroll;
    let rafId = 0;

    const scheduleTick = () => {
      if (rafId || document.visibilityState === 'hidden') return;
      rafId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      rafId = 0;
      if (document.visibilityState === 'hidden') return;

      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const ds = targetScroll - currentScroll;

      currentX += dx * 0.08;
      currentY += dy * 0.08;
      currentScroll += ds * 0.12;

      if (farRidgeRef.current) {
        farRidgeRef.current.style.transform = `translate3d(${(-currentX * 8).toFixed(2)}px, ${(-currentY * 4 - currentScroll * 0.35).toFixed(2)}px, 0)`;
      }
      if (midRidgeRef.current) {
        midRidgeRef.current.style.transform = `translate3d(${(-currentX * 15).toFixed(2)}px, ${(-currentY * 7 - currentScroll * 0.65).toFixed(2)}px, 0)`;
      }

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002 || Math.abs(ds) > 0.05) {
        scheduleTick();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      scheduleTick();
    };

    const onScroll = () => {
      targetScroll = Math.min(28, (window.scrollY || 0) * 0.035);
      scheduleTick();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [mode, paused]);

  // Lightweight 2D Canvas atmospheric motes (pre-rendered sprites avoid per-frame gradient GC)
  useEffect(() => {
    if (mode === 'minimal' || paused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const createGlowSprite = (rgb: string): HTMLCanvasElement => {
      const spriteSize = 32;
      const off = document.createElement('canvas');
      off.width = spriteSize;
      off.height = spriteSize;
      const octx = off.getContext('2d');
      if (octx) {
        const half = spriteSize / 2;
        const grad = octx.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, `rgba(${rgb}, 1)`);
        grad.addColorStop(0.55, `rgba(${rgb}, 0.32)`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        octx.fillStyle = grad;
        octx.fillRect(0, 0, spriteSize, spriteSize);
      }
      return off;
    };

    const primaryRgb =
      cfg.particleHue === 'firefly'
        ? '253, 224, 71'
        : cfg.particleHue === 'ember'
          ? '253, 230, 138'
          : cfg.particleHue === 'mist'
            ? '253, 230, 138'
            : '253, 230, 138';
    const accentRgb =
      cfg.particleHue === 'firefly'
        ? '190, 242, 100'
        : cfg.particleHue === 'ember'
          ? '251, 146, 60'
          : cfg.particleHue === 'mist'
            ? '165, 243, 252'
            : '253, 230, 138';

    const primarySprite = createGlowSprite(primaryRgb);
    const accentSprite = createGlowSprite(accentRgb);

    const particleCount = mode === 'cinematic' ? 22 : 10;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let resizeTimer = 0;
    let isHidden = document.visibilityState === 'hidden';

    const resize = () => {
      const parent = containerRef.current;
      const nextW = parent ? parent.clientWidth : window.innerWidth;
      const nextH = parent ? parent.clientHeight : window.innerHeight;
      if (nextW <= 0 || nextH <= 0) return;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };

    resize();

    const motes: Mote[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * Math.max(320, width),
      y: Math.random() * Math.max(320, height),
      vx: (Math.random() - 0.35) * (cfg.particleHue === 'ember' ? 0.22 : 0.16),
      vy:
        cfg.particleHue === 'ember'
          ? -(0.18 + Math.random() * 0.28)
          : (Math.random() - 0.5) * 0.14 - 0.04,
      radius: 1.1 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      alphaMax: 0.26 + Math.random() * 0.36,
      isCoolAccent: idx % 4 === 0
    }));

    let lastTime = performance.now();

    const render = (now: number) => {
      if (isHidden) {
        rafId = 0;
        return;
      }
      if (width > 0 && height > 0) {
        const dt = Math.min(48, Math.max(0, now - lastTime));
        lastTime = now;
        const step = dt / 16.67;

        ctx.clearRect(0, 0, width, height);

        for (const m of motes) {
          m.x += m.vx * step;
          m.y += m.vy * step;
          m.phase += 0.02 * step;

          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;
          if (m.y < -12) m.y = height + 12;
          if (m.y > height + 12) m.y = -12;

          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(m.phase));
          const alpha = m.alphaMax * twinkle;
          const size = m.radius * 6.2;
          const sprite = m.isCoolAccent ? accentSprite : primarySprite;

          ctx.globalAlpha = alpha;
          ctx.drawImage(sprite, m.x - size / 2, m.y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      isHidden = document.visibilityState === 'hidden';
      if (!isHidden) {
        if (!rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(render);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (!isHidden) {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode, cfg.particleHue, paused]);

  const positionClass = fixed ? 'fixed inset-0' : 'absolute inset-0';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`${positionClass} pointer-events-none overflow-hidden select-none z-0 ${className}`}
      style={{ background: cfg.fallbackGradient }}
    >
      {/* Plane 1: Real Central Highlands Scenery + Measured Dark Scrim */}
      <img
        src={resolveAssetUrl(cfg.imageSrc)}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${cfg.imageOpacity}`}
      />
      <div className={`absolute inset-0 ${cfg.scrimClass}`} />

      {/* Subtle Ethnic Accent Radial Tint (follows active chapter/ethnic group) */}
      <div
        className="absolute inset-0 opacity-20 transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 78% 18%, ${ethnicAccentHex}44 0%, transparent 52%)`
        }}
      />

      {/* Brocade Gold Woven Lattice Overlay for Achievements / Grand Finale */}
      {scene === 'brocade-gold' && (
        <div className="absolute inset-0 opacity-25">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <pattern id="bg-brocade-diamond" width="48" height="48" patternUnits="userSpaceOnUse">
                <polygon
                  points="24,4 44,24 24,44 4,24"
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="0.7"
                  strokeOpacity="0.45"
                />
                <polygon
                  points="24,14 34,24 24,34 14,24"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="0.5"
                  strokeOpacity="0.3"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#bg-brocade-diamond)" />
          </svg>
        </div>
      )}

      {/* Plane 2: 2.5D Parallax Highland Mountain Silhouettes */}
      <div
        ref={farRidgeRef}
        className="absolute inset-x-[-4%] bottom-0 h-[55%] transition-transform duration-150 ease-out"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="w-full h-full opacity-55"
        >
          <path
            d="M 0 280 L 160 190 L 340 235 L 540 135 L 760 210 L 980 115 L 1220 195 L 1440 148 L 1440 420 L 0 420 Z"
            fill={cfg.ridgeFar}
          />
          {cfg.showWaterfallAccent && (
            <path
              d="M 975 118 C 972 195, 964 275, 956 365 L 992 365 C 988 275, 984 195, 982 118 Z"
              fill="#A5F3FC"
              fillOpacity="0.09"
            />
          )}
        </svg>
      </div>

      <div
        ref={midRidgeRef}
        className="absolute inset-x-[-5%] bottom-[-4%] h-[42%] transition-transform duration-150 ease-out"
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="w-full h-full opacity-75"
        >
          <path
            d="M 0 215 Q 190 140 380 195 T 780 165 T 1180 185 T 1440 145 L 1440 320 L 0 320 Z"
            fill={cfg.ridgeMid}
          />
        </svg>
      </div>

      {/* Subtle Swaying Edge Forest Fronds (Left & Right bottom corners) */}
      {mode !== 'minimal' && (
        <>
          <svg
            viewBox="0 0 240 220"
            className="hidden sm:block absolute -left-8 -bottom-6 w-52 h-48 opacity-35 animate-canopy-sway"
          >
            <path
              d="M 10 220 C 35 160, 82 108, 155 55 C 122 102, 102 148, 95 220 Z"
              fill="#0B1310"
            />
            <path
              d="M 0 220 C 12 142, 48 82, 102 22 C 80 86, 65 142, 58 220 Z"
              fill="#111F19"
            />
          </svg>
          <svg
            viewBox="0 0 240 220"
            className="hidden sm:block absolute -right-8 -bottom-6 w-52 h-48 opacity-35 animate-canopy-sway-right"
          >
            <path
              d="M 230 220 C 205 160, 158 108, 85 55 C 118 102, 138 148, 145 220 Z"
              fill="#0B1310"
            />
            <path
              d="M 240 220 C 228 142, 192 82, 138 22 C 160 86, 175 142, 182 220 Z"
              fill="#111F19"
            />
          </svg>
        </>
      )}

      {/* Plane 3: Slow Drifting Horizontal Mist & Dawn Sunbeams */}
      <div
        className="absolute inset-x-[-15%] bottom-[16%] h-[42%] opacity-40 animate-mist-slow"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 35% 55%, rgba(231, 224, 211, 0.14) 0%, transparent 72%), radial-gradient(ellipse 55% 42% at 74% 48%, rgba(214, 206, 190, 0.11) 0%, transparent 70%)'
        }}
      />
      <div
        className="absolute inset-x-[-15%] bottom-[4%] h-[34%] opacity-35 animate-mist-reverse"
        style={{
          background:
            'radial-gradient(ellipse 60% 42% at 58% 60%, rgba(231, 224, 211, 0.12) 0%, transparent 74%)'
        }}
      />

      {/* Diagonal Sunbeam / Hearth Light Glow */}
      <div
        className="absolute -top-[18%] left-[12%] w-[78%] h-[78%] animate-sunbeam-breathe"
        style={{
          background: `conic-gradient(from 148deg at 32% 0%, transparent 0deg, ${cfg.sunbeamColor} 18deg, transparent 42deg, ${cfg.sunbeamColor} 58deg, transparent 84deg)`
        }}
      />

      {/* Plane 4: Lightweight Atmospheric Motes Canvas */}
      {mode !== 'minimal' && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      )}
    </div>
  );
};
