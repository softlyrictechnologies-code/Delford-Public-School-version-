import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/media';
import { SCHOOL_INFO } from '../data/school';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from './layout/Container';
import { Button } from './ui/Button';

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobileOrSaveData, setIsMobileOrSaveData] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const checkCapabilities = () => {
      const mobile = window.innerWidth < 768;
      const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection;
      const saveData = Boolean(navConn?.saveData);
      setIsMobileOrSaveData(mobile || saveData);
    };
    checkCapabilities();
    window.addEventListener('resize', checkCapabilities);
    return () => window.removeEventListener('resize', checkCapabilities);
  }, []);

  // On reduced motion, show static poster slide (index 1); on mobile/data-saver, skip video slide
  const slides = prefersReducedMotion
    ? [HERO_SLIDES[1]]
    : isMobileOrSaveData
    ? HERO_SLIDES.filter((s) => s.type !== 'video')
    : HERO_SLIDES;

  const safeIndex = activeIndex % slides.length;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    if (prefersReducedMotion || !isAutoPlaying || slides.length <= 1) {
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [activeIndex, prefersReducedMotion, isAutoPlaying, slides.length]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (!prefersReducedMotion && !isMobileOrSaveData && activeSlide?.type === 'video') {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {
        // Autoplay may be blocked by browser energy-saver mode
      });
    } else {
      videoEl.pause();
    }
  }, [activeSlide?.type, prefersReducedMotion, isMobileOrSaveData]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-80px)] min-h-[620px] w-full flex-col justify-between overflow-hidden bg-[#0D2C49] text-white"
    >
      {/* Background Media Carousel */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) => {
          const isActive = index === safeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              {slide.type === 'video' ? (
                <video
                  ref={videoRef}
                  src={slide.src}
                  poster={slide.poster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1600}
                  height={900}
                  referrerPolicy="no-referrer"
                  loading={index <= 1 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          );
        })}

        {/* Directional Navy Scrim + Subtle Bottom Vignette (>= 4.5:1 text contrast) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,44,73,0.90) 0%, rgba(18,58,95,0.72) 52%, rgba(13,44,73,0.34) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D2C49]/80 via-[#0D2C49]/30 to-transparent" />
      </div>

      {/* Left-Aligned 7-Column Content Block */}
      <Container className="relative z-10 flex flex-1 flex-col justify-between pb-8 pt-14 md:pb-10 md:pt-20 lg:pb-12 lg:pt-24">
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="max-w-[640px] lg:col-span-7">
            <p className="dps-eyebrow text-[#E8B64A]">
              {SCHOOL_INFO.shortLocation} · {SCHOOL_INFO.educationLevels}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 text-[clamp(2.5rem,4.6vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-white"
            >
              Together, We
              <br />
              Inspire Role Models!
            </h1>

            <p className="mt-5 max-w-[54ch] text-base font-normal leading-[1.65] text-white/90 sm:text-[17px]">
              {SCHOOL_INFO.coreMessage} A warm, grounded school community helping every
              child{' '}
              <span className="font-semibold text-[#E8B64A]">Learn</span>,{' '}
              <span className="font-semibold text-[#E8B64A]">Lead</span>, and{' '}
              <span className="font-semibold text-[#E8B64A]">Grow</span>.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="gold"
                size="lg"
                onClick={onOpenEnquiry}
                className="!rounded-2xl px-6"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                variant="ghost-light"
                size="lg"
                to="/academics"
                className="!rounded-2xl border-white/30 bg-[#0D2C49]/35 px-6 hover:bg-white/15"
              >
                <span>Explore Academics</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        {/* Hairline-Divided Bottom Control Bar */}
        {slides.length > 1 && (
          <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tracking-wide text-[#E8B64A] tabular-nums">
                0{safeIndex + 1} / 0{slides.length}
              </span>
              <span aria-hidden="true" className="text-white/45">
                ·
              </span>
              <p className="text-xs font-medium text-white/90 sm:text-sm">
                {activeSlide.caption}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="mr-1.5 flex items-center gap-1.5"
                role="tablist"
                aria-label="Hero slides"
              >
                {slides.map((slide, index) => {
                  const selected = index === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        selected
                          ? 'w-6 bg-[#E8B64A]'
                          : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  );
                })}
              </div>

              {activeSlide.type === 'video' && (
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  aria-label={isMuted ? 'Unmute campus video' : 'Mute campus video'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={
                  isAutoPlaying ? 'Pause background carousel' : 'Play background carousel'
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
              >
                {isAutoPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
