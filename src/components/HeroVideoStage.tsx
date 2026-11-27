import {ArrowDown} from 'lucide-react';
import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {LocaleDictionary, ScrollChapter} from '../data/harborluxContent';

interface HeroVideoStageProps {
  copy: LocaleDictionary['hero'];
  reducedMotion: boolean;
  onRegisterSeek?: (seekFn: (scrollStop: number) => void) => void;
}

interface StageMetrics {
  stageWidth: number;
  stageHeight: number;
  wordFontSize: number;
  kickerFontSize: number;
  wordTop: number;
  kickerTop: number;
}

const VIDEO_SRC = '/assets/aistudio/7e048e90-e70d-4299-b13f-0ad2d08e4eb7_4c3ef3dc.mp4';

export default function HeroVideoStage({
  copy,
  reducedMotion,
  onRegisterSeek,
}: HeroVideoStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const measureSpanRef = useRef<HTMLSpanElement>(null);
  const kickerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);

  const [entered, setEntered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [bufferPercent, setBufferPercent] = useState(0);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [metrics, setMetrics] = useState<StageMetrics>({
    stageWidth: 1600,
    stageHeight: 900,
    wordFontSize: 292,
    kickerFontSize: 34.4,
    wordTop: 130,
    kickerTop: 128,
  });

  const targetVideoTimeRef = useRef(0);
  const rawProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const activeChapterIdxRef = useRef(0);

  const measureStage = useCallback(() => {
    const vw = window.innerWidth;
    const vh = Math.max(520, window.innerHeight);

    const stageWidth = Math.max(vw, (vh * 16) / 9);
    const stageHeight = (stageWidth * 9) / 16;
    const stageTop = (vh - stageHeight) / 2;

    const measuredWidth = measureSpanRef.current?.getBoundingClientRect().width || 365;
    const widthPerEm = Math.max(2.2, measuredWidth / 100);

    const navEl = document.querySelector('.hl-nav');
    const fallbackNavBottom =
      vw < 820
        ? 116
        : vh <= 500
          ? 46
          : 100 * Math.min(vw / 1440, vh / 900);
    const navBottom = navEl ? navEl.getBoundingClientRect().bottom : fallbackNavBottom;

    const baselinePct = vh > 1.2 * vw ? 0.362 : 0.43;
    const baselineY = stageTop + stageHeight * baselinePct;

    const maxFromStage = (0.625 * stageWidth) / widthPerEm;
    const maxFromViewport = (0.92 * vw) / widthPerEm;
    const maxFromGap = Math.max(52, (baselineY - (navBottom + 0.035 * vh)) / 0.88);

    const wordFontSize = Math.max(48, Math.min(maxFromStage, maxFromViewport, maxFromGap));
    const kickerFontSize = 0.118 * wordFontSize;

    // Place the giant word box so its typographic baseline sits at baselineY (~0.88em below top)
    const wordTop = baselineY - wordFontSize * 0.88;
    // Kicker sits at baseline minus cap height (0.727em) minus 0.02em gap, anchored by its bottom
    const kickerTop = baselineY - 0.727 * wordFontSize - 0.02 * wordFontSize - kickerFontSize * 1.15;

    setMetrics({
      stageWidth,
      stageHeight,
      wordFontSize,
      kickerFontSize,
      wordTop,
      kickerTop,
    });
  }, []);

  useLayoutEffect(() => {
    measureStage();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measureStage();
      });
    }
    window.addEventListener('resize', measureStage);
    return () => window.removeEventListener('resize', measureStage);
  }, [measureStage]);

  useEffect(() => {
    if (!videoReady) return;
    if (reducedMotion) {
      setEntered(true);
      return;
    }
    const timer = window.setTimeout(() => setEntered(true), 60);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, videoReady]);

  const scrollToChapter = useCallback(
    (scrollStop: number) => {
      const track = trackRef.current;
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetY = trackTop + scrollable * scrollStop;
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion],
  );

  useEffect(() => {
    if (onRegisterSeek) {
      onRegisterSeek(scrollToChapter);
    }
  }, [onRegisterSeek, scrollToChapter]);

  // Video metadata buffering & scrub-readiness tracking
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let settled = false;

    const finalizeReady = () => {
      if (settled) return;
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      settled = true;
      setBufferPercent(100);
      video.pause();
      if (reducedMotion) {
        video.currentTime = Math.min(video.duration - 0.1, video.duration * 0.68);
      } else {
        video.currentTime = 0.01;
      }
      setVideoReady(true);
    };

    const updateBuffer = () => {
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      if (video.buffered.length > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        const pct = Math.min(100, Math.max(0, Math.round((bufferedEnd / duration) * 100)));
        setBufferPercent(pct);
        if (video.readyState >= 3 && pct >= 99) {
          finalizeReady();
        }
      }
    };

    const handleCanPlayThrough = () => {
      finalizeReady();
    };

    const handleCanPlay = () => {
      updateBuffer();
      if (video.readyState >= 4) {
        finalizeReady();
      }
    };

    const handleSeeked = () => {
      if (reducedMotion) return;
      const target = targetVideoTimeRef.current;
      if (Math.abs(video.currentTime - target) > 0.03) {
        video.currentTime = target;
      }
    };

    video.addEventListener('loadedmetadata', updateBuffer);
    video.addEventListener('progress', updateBuffer);
    video.addEventListener('loadeddata', updateBuffer);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('canplaythrough', handleCanPlayThrough);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 4) {
      finalizeReady();
    } else if (video.readyState >= 1) {
      updateBuffer();
    }

    // Safety fallback if browser delays canplaythrough once metadata + current data are loaded
    const failsafeTimer = window.setTimeout(() => {
      if (!settled && video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        finalizeReady();
      }
    }, 5500);

    return () => {
      window.clearTimeout(failsafeTimer);
      video.removeEventListener('loadedmetadata', updateBuffer);
      video.removeEventListener('progress', updateBuffer);
      video.removeEventListener('loadeddata', updateBuffer);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('canplaythrough', handleCanPlayThrough);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [reducedMotion]);

  // Scroll-driven rAF loop
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const updateFromScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const clamped = Math.min(1, Math.max(0, -rect.top / scrollable));
      rawProgressRef.current = clamped;
    };

    const tick = () => {
      const target = rawProgressRef.current;
      const current = smoothProgressRef.current;
      const delta = target - current;
      const next = Math.abs(delta) < 0.0004 ? target : current + delta * 0.14;
      smoothProgressRef.current = next;

      // 1. Scrub video frame smoothly
      const video = videoRef.current;
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        const safeMax = Math.max(0.1, video.duration - 0.04);
        const desiredTime = next * safeMax;
        targetVideoTimeRef.current = desiredTime;
        if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.018) {
          video.currentTime = desiredTime;
        }
      }

      // 2. Drive headline kicker & letters out smoothly as tour advances (0.03 -> 0.24)
      if (kickerRef.current) {
        const kProgress = Math.min(1, Math.max(0, (next - 0.02) / 0.14));
        const kOpacity = 1 - kProgress;
        const kShift = -kProgress * 26;
        kickerRef.current.style.opacity = String(kOpacity);
        kickerRef.current.style.transform = `translate3d(-0.1em, ${kShift}px, 0)`;
      }

      letterRefs.current.forEach((span, idx) => {
        if (!span) return;
        const start = 0.04 + idx * 0.014;
        const lProgress = Math.min(1, Math.max(0, (next - start) / 0.13));
        const eased = 1 - Math.pow(1 - lProgress, 2);
        span.style.opacity = String(1 - eased);
        span.style.transform = `translate3d(0, ${-eased * 0.24}em, 0)`;
      });

      // 3. Scroll prompt fades immediately once user starts scrolling
      if (scrollPromptRef.current) {
        const promptOpacity = Math.max(0, 1 - next / 0.05);
        scrollPromptRef.current.style.opacity = String(promptOpacity);
      }

      // 4. Finale statement rises softly at end of video (0.84 -> 0.98)
      if (finaleRef.current) {
        const fProgress = Math.min(1, Math.max(0, (next - 0.84) / 0.12));
        finaleRef.current.style.opacity = String(fProgress);
        finaleRef.current.style.transform = `translate3d(0, ${(1 - fProgress) * 18}px, 0)`;
      }

      // 5. Progress bar scale
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, next)})`;
      }

      // 6. Discrete active chapter calculation
      const chapters = copy.chapters;
      let nextIdx = 0;
      for (let i = 0; i < chapters.length; i += 1) {
        if (next >= chapters[i].scrollStop - 0.06) {
          nextIdx = i;
        }
      }
      if (nextIdx !== activeChapterIdxRef.current) {
        activeChapterIdxRef.current = nextIdx;
        setActiveChapterIdx(nextIdx);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, {passive: true});
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [copy.chapters, reducedMotion]);

  const letters = copy.word.split('');
  const activeChapter: ScrollChapter = copy.chapters[activeChapterIdx] ?? copy.chapters[0];

  return (
    <section
      id="home"
      ref={trackRef}
      aria-label="Harborlux Residence Tour"
      className={`relative w-full bg-[#0D0A22] ${
        reducedMotion ? 'h-[100svh] min-h-[520px]' : 'h-[540svh]'
      }`}>
      {/* Offscreen exact width measurement element for "Summit" at 100px */}
      <span
        ref={measureSpanRef}
        aria-hidden="true"
        className="pointer-events-none fixed -top-[9999px] left-0 whitespace-nowrap font-bold tracking-[-0.045em]"
        style={{fontSize: '100px', lineHeight: 1}}>
        {copy.word}
      </span>

      {/* Sticky 100svh Stage */}
      <div className="sticky top-0 h-[100svh] min-h-[520px] w-full overflow-hidden isolate bg-[#0D0A22]">
        {/* Centred 16:9 Stage Container */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
          style={{
            width: `${metrics.stageWidth}px`,
            height: `${metrics.stageHeight}px`,
          }}>
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            muted
            playsInline
            preload="auto"
            aria-label="Harborlux waterfront penthouse architectural film"
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Top protective shade for crisp navigation and white headline legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[52%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(13, 8, 40, 0.58) 0%, rgba(13, 8, 40, 0.24) 48%, transparent 100%)',
            }}
          />

          {/* Bottom contrast vignette for chapter readout and scroll cue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
            style={{
              background:
                'linear-gradient(to top, rgba(13, 10, 34, 0.82) 0%, rgba(13, 10, 34, 0.34) 48%, transparent 100%)',
            }}
          />
        </div>

        {/* Viewport-centred Headline Layer */}
        <div className="pointer-events-none absolute inset-0 z-10 w-full">
          {/* Kicker: Claim Your */}
          <div
            ref={kickerRef}
            className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center font-light tracking-[-0.01em] text-white will-change-transform"
            style={{
              top: `${metrics.kickerTop}px`,
              fontSize: `${metrics.kickerFontSize}px`,
              lineHeight: 1.1,
              transform: 'translate3d(-0.1em, 0, 0)',
              textShadow: '0 2px 24px rgba(13, 8, 40, 0.45)',
            }}>
            <span
              className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.2,0.65,0.3,1)] ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-[0.45em] opacity-0'
              }`}>
              {copy.kicker}
            </span>
          </div>

          {/* Giant Display Word: Summit */}
          <h1
            aria-label={`${copy.kicker} ${copy.word}`}
            className="absolute inset-x-0 flex justify-center text-center font-bold tracking-[-0.045em] text-white select-none"
            style={{
              top: `${metrics.wordTop}px`,
              fontSize: `${metrics.wordFontSize}px`,
              lineHeight: 1,
              textShadow: '0 6px 40px rgba(13, 8, 40, 0.35)',
            }}>
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform">
                <span
                  className="inline-block transition-all duration-700 ease-[cubic-bezier(0.2,0.65,0.3,1)]"
                  style={{
                    transitionDelay: reducedMotion ? '0ms' : `${idx * 54}ms`,
                    opacity: entered ? 1 : 0,
                    transform: entered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 0.14em, 0)',
                  }}>
                  {char}
                </span>
              </span>
            ))}
          </h1>
        </div>

        {/* Finale architectural statement at end of scroll tour */}
        {!reducedMotion && (
          <div
            ref={finaleRef}
            style={{opacity: 0}}
            className="pointer-events-none absolute inset-x-0 bottom-24 z-10 flex flex-col items-center px-6 text-center md:bottom-28">
            <p className="max-w-2xl text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              {copy.finaleTitle}
            </p>
            <p className="mt-2.5 max-w-lg text-sm text-white/80 sm:text-base">
              {copy.finaleSubtitle}
            </p>
          </div>
        )}

        {/* Bottom Architectural Chapter Readout & Interactive Chapter Scrubber */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 sm:px-10 sm:pb-8 lg:px-[125px]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            {/* Active Chapter Title */}
            <div className="max-w-md">
              <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] text-white/70 uppercase tabular-nums">
                <span>{activeChapter.indexLabel}</span>
                <span aria-hidden="true">/</span>
                <span>0{copy.chapters.length}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F2B8C0]">{activeChapter.title}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-white/88 sm:text-[15px]">
                {activeChapter.subtitle}
              </p>
            </div>

            {/* Center Initial Scroll Prompt (fades out once scrolling begins) */}
            {!reducedMotion && (
              <div
                ref={scrollPromptRef}
                className="hidden items-center gap-2 text-xs font-medium tracking-[0.14em] text-white/80 uppercase lg:flex">
                <span>{copy.scrollPrompt}</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F2B8C0]" aria-hidden="true" />
              </div>
            )}

            {/* Clickable Chapter Steps */}
            <div
              className="flex flex-wrap items-center gap-1.5 sm:gap-2"
              role="group"
              aria-label="Tour chapters">
              {copy.chapters.map((chapter, idx) => {
                const isCurrent = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => scrollToChapter(chapter.scrollStop)}
                    aria-label={`Jump to chapter ${chapter.indexLabel}: ${chapter.title}`}
                    aria-pressed={isCurrent}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white tabular-nums ${
                      isCurrent
                        ? 'bg-white text-[#180F3C]'
                        : 'bg-white/12 text-white/80 hover:bg-white/22 hover:text-white'
                    }`}>
                    {chapter.indexLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline Scroll Progress Track */}
          <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#F2B8C0] will-change-transform"
              style={{transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0.02)'}}
            />
          </div>
        </div>

        {/* Hero Loading State Overlay (remains visible until video metadata & buffer are ready to scrub) */}
        <div
          role="status"
          aria-live="polite"
          aria-hidden={videoReady}
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0D0A22] px-6 transition-opacity duration-500 ease-out ${
            videoReady ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
          }`}>
          <div className="flex w-full max-w-[260px] flex-col items-center gap-4 text-center">
            <span className="text-xs font-semibold tracking-[0.28em] text-white/90">HARBORLUX</span>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full w-full origin-left bg-[#F2B8C0] transition-transform duration-200 ease-out"
                style={{
                  transform: `scaleX(${Math.max(0.06, bufferPercent / 100)})`,
                }}
              />
            </div>

            <div className="flex w-full items-center justify-between text-xs text-white/65">
              <span>{copy.loadingLabel}</span>
              <span className="font-medium text-white/85 tabular-nums">{bufferPercent}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
