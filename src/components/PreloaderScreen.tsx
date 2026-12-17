import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {
  FOOTER_PEEKING_AVATAR_URL,
  HERO_CARDS,
  PROFILE,
  PROJECTS,
  SUBPAGE_CUTOUT_URLS,
} from '../data/portfolioData';
import {resolveDriveImageUrl} from '../utils/driveMedia';

interface PreloaderScreenProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

const ORBIT_SHARDS = [
  {num: '01', label: 'ABOUT', accent: true, angleOffset: 0},
  {num: '02', label: 'DEV', accent: false, angleOffset: 90},
  {num: '03', label: 'UI/UX', accent: true, angleOffset: 180},
  {num: '04', label: 'ML', accent: false, angleOffset: 270},
];

export function PreloaderScreen({onRevealStart, onComplete}: PreloaderScreenProps) {
  const prefersReduced = useReducedMotion();

  const assetUrls = useMemo(() => {
    const urls = new Set<string>([
      PROFILE.avatarUrl,
      FOOTER_PEEKING_AVATAR_URL,
      ...Object.values(SUBPAGE_CUTOUT_URLS),
      ...HERO_CARDS.map((c) => c.cardImage),
      ...PROJECTS.map((p) => (p.coverImage ? resolveDriveImageUrl(p.coverImage, 1400) : '')).filter(
        (u): u is string => Boolean(u),
      ),
    ]);
    return Array.from(urls);
  }, []);

  const [loadedCount, setLoadedCount] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'implode' | 'curtain'>('loading');

  const loadedSetRef = useRef<Set<string>>(new Set());
  const loadedCountRef = useRef(0);
  const assetsReadyRef = useRef(false);
  const exitStartedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  // Cleanup any exit timers strictly on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const triggerExitSequence = () => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;

    if (prefersReduced) {
      setPhase('curtain');
      onRevealStartRef.current();
      const doneId = window.setTimeout(() => onCompleteRef.current(), 280);
      timersRef.current.push(doneId);
      return;
    }

    setPhase('implode');

    const curtainId = window.setTimeout(() => {
      setPhase('curtain');
      onRevealStartRef.current();
    }, 240);

    const doneId = window.setTimeout(() => {
      onCompleteRef.current();
    }, 940);

    timersRef.current.push(curtainId, doneId);
  };

  // Real image + font preloader
  useEffect(() => {
    let cancelled = false;
    const total = assetUrls.length;
    let fontsResolved = false;
    let imagesResolved = total === 0;

    const checkAllDone = () => {
      if (!cancelled && fontsResolved && imagesResolved) {
        assetsReadyRef.current = true;
        setAssetsReady(true);
      }
    };

    const fontPromise =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const fontTimeout = window.setTimeout(() => {
      fontsResolved = true;
      checkAllDone();
    }, 2200);

    fontPromise.then(() => {
      window.clearTimeout(fontTimeout);
      fontsResolved = true;
      checkAllDone();
    });

    // Global safety timeout so slow/blocked assets never trap the user
    const hardTimeout = window.setTimeout(() => {
      if (!cancelled) {
        imagesResolved = true;
        fontsResolved = true;
        loadedCountRef.current = total;
        setLoadedCount(total);
        assetsReadyRef.current = true;
        setAssetsReady(true);
      }
    }, 6000);

    const markLoaded = (url: string) => {
      if (cancelled || loadedSetRef.current.has(url)) return;
      loadedSetRef.current.add(url);
      const count = loadedSetRef.current.size;
      loadedCountRef.current = count;
      setLoadedCount(count);
      if (count >= total) {
        imagesResolved = true;
        checkAllDone();
      }
    };

    const imgs: HTMLImageElement[] = [];

    assetUrls.forEach((url) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';

      const finish = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => undefined).finally(() => markLoaded(url));
        } else {
          markLoaded(url);
        }
      };

      img.onload = finish;
      img.onerror = () => markLoaded(url);
      img.src = url;

      if (img.complete) {
        finish();
      }
      imgs.push(img);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fontTimeout);
      window.clearTimeout(hardTimeout);
      imgs.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [assetUrls]);

  // Reduced-motion fast path
  useEffect(() => {
    if (!prefersReduced) return;
    const pct = assetUrls.length === 0 ? 100 : Math.round((loadedCount / assetUrls.length) * 100);
    setDisplayProgress(assetsReady ? 100 : pct);
    if (assetsReady) {
      triggerExitSequence();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, assetsReady, loadedCount, assetUrls.length]);

  // Single continuous rAF progress counter; triggers exit directly when hitting 100%
  useEffect(() => {
    if (prefersReduced) return;

    const minDuration = 1600;
    const startTime = performance.now();
    let rafId = 0;
    let progress = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeFraction = Math.min(1, elapsed / minDuration);
      const easedTime = 1 - Math.pow(1 - timeFraction, 2.3);

      const ready = assetsReadyRef.current;
      const realFraction = assetUrls.length === 0 ? 1 : loadedCountRef.current / assetUrls.length;
      const target = ready
        ? easedTime * 100
        : Math.min(94, Math.max(realFraction * 92, easedTime * 88));

      progress = progress + (target - progress) * 0.22;

      if (ready && timeFraction >= 1 && progress >= 99) {
        setDisplayProgress(100);
        triggerExitSequence();
        return;
      }

      setDisplayProgress(progress);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assetUrls.length, prefersReduced]);

  const roundedPct = Math.min(100, Math.max(0, Math.round(displayProgress)));
  const progressRatio = roundedPct / 100;
  const splitOffset = (1 - progressRatio) * 5.5;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio visuals: ${roundedPct}%`}
      className="fixed inset-0 z-[100] overflow-hidden select-none pointer-events-auto"
    >
      {/* Top Split Curtain */}
      <motion.div
        aria-hidden="true"
        initial={{y: '0%'}}
        animate={phase === 'curtain' ? {y: '-102%'} : {y: '0%'}}
        transition={{duration: 0.68, ease: [0.77, 0, 0.175, 1]}}
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#09090B] transition-colors duration-200 ${
          phase === 'curtain'
            ? 'border-b border-[#F26522]/65 shadow-[0_8px_36px_rgba(242,101,34,0.35)]'
            : 'border-b border-transparent'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(242,101,34,0.14),transparent_65%)]" />
      </motion.div>

      {/* Bottom Split Curtain */}
      <motion.div
        aria-hidden="true"
        initial={{y: '0%'}}
        animate={phase === 'curtain' ? {y: '102%'} : {y: '0%'}}
        transition={{duration: 0.68, ease: [0.77, 0, 0.175, 1]}}
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#09090B] transition-colors duration-200 ${
          phase === 'curtain'
            ? 'border-t border-[#F26522]/65 shadow-[0_-8px_36px_rgba(242,101,34,0.35)]'
            : 'border-t border-transparent'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(242,101,34,0.14),transparent_65%)]" />
      </motion.div>

      {/* Radial Shockwave Ring at 100% */}
      <AnimatePresence>
        {phase !== 'loading' && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{scale: 0.2, opacity: 0.95}}
            animate={{scale: 3.4, opacity: 0}}
            transition={{duration: 0.72, ease: [0.16, 1, 0.3, 1]}}
            className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FF8A4C] shadow-[0_0_50px_rgba(242,101,34,0.75)]"
          />
        )}
      </AnimatePresence>

      {/* Center Kinetic Gyro + Morphing Stage */}
      <motion.div
        initial={{opacity: 1, scale: 1}}
        animate={
          phase === 'curtain'
            ? {opacity: 0, scale: 1.16}
            : phase === 'implode'
            ? {opacity: 1, scale: 0.9}
            : {opacity: 1, scale: 1}
        }
        transition={{duration: phase === 'curtain' ? 0.34 : 0.22, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* 3D Gyroscopic Orbital Tunnel + 4 Orbiting Glass Cards */}
        <div className="relative flex h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] items-center justify-center [perspective:900px]">
          {/* Outer Precision Degree Ring */}
          {!prefersReduced && (
            <motion.svg
              viewBox="0 0 320 320"
              aria-hidden="true"
              animate={{rotate: 360}}
              transition={{duration: 14, repeat: Infinity, ease: 'linear'}}
              className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
            >
              <circle
                cx="160"
                cy="160"
                r="150"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
                strokeDasharray="3 9"
              />
              <circle
                cx="160"
                cy="160"
                r="134"
                fill="none"
                stroke="#F26522"
                strokeWidth="1.5"
                strokeDasharray="68 200"
                strokeLinecap="round"
              />
            </motion.svg>
          )}

          {/* Counter-Rotating Tilted 3D Gyro Ring */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              animate={{rotateZ: -360}}
              transition={{duration: 8, repeat: Infinity, ease: 'linear'}}
              style={{transformStyle: 'preserve-3d'}}
              className="pointer-events-none absolute inset-5 rounded-full border border-white/15 [transform:rotateX(62deg)]"
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF8A4C] shadow-[0_0_14px_#F26522]" />
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            </motion.div>
          )}

          {/* Tilted Cross-Axis Orange Ring */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              animate={{rotateZ: 360}}
              transition={{duration: 6, repeat: Infinity, ease: 'linear'}}
              className="pointer-events-none absolute inset-8 rounded-full border border-[#F26522]/35 [transform:rotateX(58deg)_rotateY(35deg)]"
            />
          )}

          {/* 4 Orbiting Mini Glass Card Shards */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              animate={
                phase === 'loading'
                  ? {rotate: 360, scale: 1}
                  : {rotate: 405, scale: 0.15, opacity: 0}
              }
              transition={
                phase === 'loading'
                  ? {rotate: {duration: 7.5, repeat: Infinity, ease: 'linear'}}
                  : {duration: 0.24, ease: [0.16, 1, 0.3, 1]}
              }
              className="pointer-events-none absolute inset-0"
            >
              {ORBIT_SHARDS.map((shard) => {
                const rad = (shard.angleOffset * Math.PI) / 180;
                const radius = 122;
                const x = Math.cos(rad) * radius;
                const y = Math.sin(rad) * radius;

                return (
                  <div
                    key={shard.num}
                    style={{
                      transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`,
                    }}
                    className="absolute left-1/2 top-1/2"
                  >
                    <motion.div
                      animate={{rotate: -360}}
                      transition={{duration: 7.5, repeat: Infinity, ease: 'linear'}}
                      className={`flex h-12 w-9 flex-col justify-between rounded-lg border p-1.5 backdrop-blur-sm shadow-[0_10px_24px_rgba(0,0,0,0.65)] ${
                        shard.accent
                          ? 'border-[#F26522]/60 bg-[linear-gradient(155deg,rgba(242,101,34,0.35),rgba(18,18,22,0.95))]'
                          : 'border-white/20 bg-[linear-gradient(155deg,rgba(255,255,255,0.12),rgba(16,16,20,0.95))]'
                      }`}
                    >
                      <span className="font-meta text-[7px] font-bold text-[#FF9E6D] tabular-nums">
                        {shard.num}
                      </span>
                      <span className="font-meta text-[6px] font-semibold text-white/80 tracking-wider">
                        {shard.label}
                      </span>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* Core Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(242,101,34,0.32)_0%,rgba(242,101,34,0.08)_50%,transparent_75%)]"
          />

          {/* Centerpiece Chromatic Split Sculptural Monogram + Live Percentage */}
          <div className="relative z-20 flex flex-col items-center justify-center text-center">
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                style={{transform: `translate3d(${-splitOffset}px, ${splitOffset * 0.35}px, 0)`}}
                className="font-hero absolute text-[4.5rem] sm:text-[5.5rem] leading-none tracking-tight text-[#F26522]/75 mix-blend-screen transition-transform duration-150"
              >
                VP
              </span>
              <span
                style={{transform: `translate3d(${splitOffset * 0.5}px, 0, 0)`}}
                className="font-hero relative text-[4.5rem] sm:text-[5.5rem] leading-none tracking-tight text-white drop-shadow-[0_6px_22px_rgba(242,101,34,0.45)] transition-transform duration-150"
              >
                VP
              </span>
            </div>

            <div className="mt-1 flex items-baseline gap-1 font-meta tabular-nums">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {String(roundedPct).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#F26522]">%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
