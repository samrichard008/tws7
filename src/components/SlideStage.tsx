import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Layers,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import {
  AudioSegment,
  COVER_HERO_ALT,
  COVER_HERO_IMAGE,
  LanguageMode,
  PHASE_MEDIA,
  PHASES,
  SalvationSlide,
} from '../data/salvationData';
import { SlideVisualDiagram } from './SlideVisualDiagram';
import { ResilientImage } from './ResilientImage';

interface SlideStageProps {
  slide: SalvationSlide;
  languageMode: LanguageMode;
  activeSegmentId: string | null;
  isPlaying: boolean;
  onPlaySegment: (segment: AudioSegment) => void;
  onBeginGuide: () => void;
  onJumpToSlide?: (index: number) => void;
  onOpenSupport?: () => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  isCompleted: boolean;
  onToggleComplete: (slideId: string) => void;
  isPresentation?: boolean;
}

export const SlideStage: React.FC<SlideStageProps> = ({
  slide,
  languageMode,
  activeSegmentId,
  isPlaying,
  onPlaySegment,
  onBeginGuide,
  onJumpToSlide,
  onOpenSupport,
  onPrevSlide,
  onNextSlide,
  isCompleted,
  onToggleComplete,
  isPresentation = false,
}) => {
  const [activePointId, setActivePointId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showAssuranceAnswer, setShowAssuranceAnswer] = useState(true);
  const [prayedConfirmed, setPrayedConfirmed] = useState(false);
  const [mobileDiagramOpen, setMobileDiagramOpen] = useState(true);
  const [visualMode, setVisualMode] = useState<'diagram' | 'scene'>('diagram');

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const showEn = languageMode === 'all' || languageMode === 'en';
  const showTa = languageMode === 'all' || languageMode === 'ta';
  const showSi = languageMode === 'all' || languageMode === 'si';

  const phaseMedia = PHASE_MEDIA[slide.phase];

  const handleCopy = (key: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        onNextSlide();
      } else {
        onPrevSlide();
      }
    }
  };

  // SLIDE 1: EDITORIAL PHOTOGRAPHIC COVER + 4-PHASE VISUAL CHAPTER STRIP
  if (slide.id === 'cover') {
    const introSeg = slide.audioSegments[0];
    const isIntroPlaying = isPlaying && activeSegmentId === introSeg?.id;

    return (
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="space-y-5"
      >
        <section
          aria-label="Cover: The Way of Salvation"
          className={`relative w-full rounded-[28px] bg-[#0F1E37] text-white m3-card overflow-hidden ${
            isPresentation
              ? 'min-h-[76vh] flex items-center justify-center'
              : 'min-h-[440px] sm:min-h-[480px] flex items-center justify-center'
          }`}
        >
          {/* Full-Bleed Editorial Hero Photograph */}
          <ResilientImage
            src={COVER_HERO_IMAGE}
            alt={COVER_HERO_ALT}
            fallbackColor="#12233F"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
          />

          {/* Measured Editorial Navy Gradient Scrim (>= 7:1 contrast for white & gold text) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0C1A30]/80 via-[#0E1E38]/74 to-[#0A1529]/92"
          />

          <div className="relative z-10 w-full max-w-4xl mx-auto px-5 py-10 sm:px-12 sm:py-14 text-center flex flex-col items-center">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#F3D179]">
              <span>Gen 1:1 God</span>
              {showTa && (
                <>
                  <span aria-hidden="true" className="mx-2 text-white/40">·</span>
                  <span className="font-tamil normal-case tracking-normal">ஆதியாகமம் 1:1 தேவன்</span>
                </>
              )}
              {showSi && (
                <>
                  <span aria-hidden="true" className="mx-2 text-white/40">·</span>
                  <span className="font-sinhala normal-case tracking-normal">උත්පත්ති 1:1 දෙවියන්වහන්සේ</span>
                </>
              )}
            </p>

            {showEn && (
              <h1
                className="mt-4 sm:mt-5 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-xs"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                {slide.titleEn}
              </h1>
            )}

            {showTa && (
              <p
                className={`${
                  showEn ? 'mt-3 sm:mt-4 text-2xl sm:text-4xl' : 'mt-5 text-3xl sm:text-5xl'
                } font-bold text-[#F5D684] font-tamil`}
              >
                {slide.titleTa}
              </p>
            )}

            {showSi && (
              <p
                className={`${
                  showEn || showTa ? 'mt-2 sm:mt-2.5 text-xl sm:text-3xl' : 'mt-5 text-3xl sm:text-5xl'
                } font-bold text-[#F5D684] font-sinhala`}
              >
                {slide.titleSi}
              </p>
            )}

            <p className="mt-5 sm:mt-6 text-xs sm:text-base text-slate-200 max-w-2xl">
              Complete 10-Point Trilingual Discipleship &amp; Evangelism Guide
            </p>

            {/* Primary & Secondary Flutter M3 Stadium Actions */}
            <div className="mt-7 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <button
                type="button"
                onClick={onBeginGuide}
                className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full bg-[#D1A040] px-7 py-3 text-sm font-semibold text-[#0F1E37] hover:bg-[#DFB155] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D179]"
              >
                <span>Begin 10-Point Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {introSeg && (
                <button
                  type="button"
                  onClick={() => onPlaySegment(introSeg)}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-[#0F1E37]/55 backdrop-blur-sm px-6 py-3 text-sm font-medium text-white hover:bg-[#0F1E37]/75 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isIntroPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isIntroPlaying ? 'Pause Tamil Intro' : 'Listen to Tamil Intro'}</span>
                </button>
              )}
            </div>

            {/* Grounded Scripture Footer Strip */}
            {slide.keyScripture && (
              <div className="mt-8 sm:mt-10 pt-5 border-t border-white/15 w-full max-w-3xl space-y-1 text-xs sm:text-sm text-slate-200/95">
                {showEn && (
                  <p className="font-medium">
                    “{slide.keyScripture.en}”{' '}
                    <span className="text-[#F3D179] font-semibold">— {slide.keyScripture.ref}</span>
                  </p>
                )}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-slate-300">
                  {showTa && <span className="font-tamil">{slide.keyScripture.ta}</span>}
                  {showTa && showSi && (
                    <span aria-hidden="true" className="hidden sm:inline text-white/30">|</span>
                  )}
                  {showSi && <span className="font-sinhala">{slide.keyScripture.si}</span>}
                </div>
              </div>
            )}

            <p className="mt-5 text-[11px] text-slate-300/80 sm:hidden">
              Swipe left to begin reading
            </p>
          </div>
        </section>

        {/* 4-Phase Illustrated Chapter Strip (Non-Presentation Mode) */}
        {!isPresentation && (
          <div
            aria-label="Four phases of the guide"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {PHASES.map((phase) => (
              <button
                key={phase.id}
                type="button"
                onClick={() =>
                  onJumpToSlide ? onJumpToSlide(phase.firstSlideIndex) : onBeginGuide()
                }
                className="group relative rounded-[24px] overflow-hidden bg-[#12233F] text-left m3-card border border-[#DCE3EE] aspect-[16/10] sm:aspect-[16/10] active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12233F]"
              >
                <ResilientImage
                  src={phase.imageUrl}
                  alt={phase.imageAlt}
                  fallbackColor={phase.accentHex}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B172B]/92 via-[#0E1E38]/48 to-[#0E1E38]/15"
                />
                <div className="relative z-10 h-full p-3.5 sm:p-4 flex flex-col justify-between">
                  <span
                    className="self-start inline-flex items-center justify-center rounded-xl px-2.5 py-1 text-[11px] font-mono font-bold text-white"
                    style={{ backgroundColor: phase.accentHex }}
                  >
                    {phase.number}
                  </span>
                  <div>
                    <h2 className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                      {phase.shortTitle}
                    </h2>
                    <p className="mt-0.5 text-[11px] text-slate-200/90 line-clamp-1">
                      Slides {phase.slides[0]}–{phase.slides[phase.slides.length - 1]}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // SLIDES 2–16: ASYMMETRIC PHOTOGRAPHIC EDITORIAL HEADER + FLUTTER M3 WORKSPACE
  return (
    <article
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="w-full rounded-[28px] bg-white border border-[#E2E7F0] m3-card overflow-hidden"
    >
      {/* Editorial Split Photographic Header */}
      <div
        className="relative bg-[#12233F] text-white overflow-hidden"
        style={{
          borderTop: `4px solid ${slide.accentHex}`,
        }}
      >
        {/* Mobile Top Image Banner (< lg) */}
        <div className="lg:hidden relative h-36 sm:h-44 w-full overflow-hidden">
          <ResilientImage
            src={phaseMedia.imageUrl}
            alt={phaseMedia.imageAlt}
            fallbackColor={slide.accentHex}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E1D36]/55 via-[#0E1D36]/20 to-[#12233F]"
          />
          <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2">
            <div
              className="inline-flex items-center justify-center rounded-2xl px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm"
              style={{ backgroundColor: slide.accentHex }}
            >
              {slide.badge}
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(slide.id)}
              className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-full border backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.97] whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'border-emerald-300/60 bg-emerald-600/80 text-white'
                  : 'border-white/30 bg-[#0F1E37]/60 text-white'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
            </button>
          </div>
        </div>

        {/* Desktop Asymmetric Split + Mobile Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 relative z-10 px-4 pt-2 pb-5 sm:px-7 sm:py-6 flex flex-col justify-center">
            <div className="hidden lg:flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="inline-flex items-center justify-center rounded-2xl px-4 py-1.5 text-xs font-bold tracking-wide text-white shrink-0"
                  style={{ backgroundColor: slide.accentHex }}
                >
                  {slide.badge}
                </div>
                <span className="text-xs font-medium text-slate-300 truncate">
                  {phaseMedia.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(slide.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-100'
                    : 'border-white/25 bg-white/10 text-slate-100 hover:bg-white/15'
                }`}
                title="Mark this point as taught or reviewed"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
              </button>
            </div>

            <div className="min-w-0 space-y-1.5">
              {showEn && (
                <h1
                  className="text-xl sm:text-2xl lg:text-[26px] font-bold leading-snug text-white"
                  style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                >
                  {slide.titleEn}
                </h1>
              )}
              <div className="flex flex-col gap-0.5">
                {showTa && (
                  <p className="text-[15px] sm:text-base font-semibold text-[#F3DFB0] font-tamil">
                    {slide.titleTa}
                  </p>
                )}
                {showSi && (
                  <p className="text-[15px] sm:text-base font-medium text-slate-300 font-sinhala">
                    {slide.titleSi}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Right-Side Blended Editorial Photograph */}
          <div className="hidden lg:block lg:col-span-4 relative min-h-[160px] overflow-hidden">
            <ResilientImage
              src={phaseMedia.imageUrl}
              alt={phaseMedia.imageAlt}
              fallbackColor={slide.accentHex}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#12233F] via-[#12233F]/35 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#12233F]/40 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Body with Clean Flutter Tonal Surface Containers */}
      <div className="p-4 sm:p-6 lg:p-7 bg-[#F5F7FB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT COLUMN (Visual Stage with Diagram/Scene Switch + Key Scripture / Assurance Card) */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div className="rounded-3xl bg-white border border-[#E3E8F1] p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                {/* Flutter M3 Segmented View Switch: Diagram vs Artwork */}
                <div
                  role="group"
                  aria-label="Visual display mode"
                  className="inline-flex items-center p-0.5 rounded-full bg-[#EDF1F7]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setVisualMode('diagram');
                      setMobileDiagramOpen(true);
                    }}
                    className={`min-h-[34px] sm:min-h-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                      visualMode === 'diagram'
                        ? 'bg-white text-[#12233F] shadow-xs'
                        : 'text-slate-600 hover:text-[#12233F]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Diagram</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVisualMode('scene');
                      setMobileDiagramOpen(true);
                    }}
                    className={`min-h-[34px] sm:min-h-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                      visualMode === 'scene'
                        ? 'bg-white text-[#12233F] shadow-xs'
                        : 'text-slate-600 hover:text-[#12233F]'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Artwork</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileDiagramOpen((v) => !v)}
                  className="lg:hidden min-h-[36px] inline-flex items-center gap-1 rounded-full bg-[#EDF1F7] px-3 text-xs font-semibold text-[#12233F] shrink-0 active:scale-[0.97] transition-transform"
                  aria-expanded={mobileDiagramOpen}
                >
                  <span>{mobileDiagramOpen ? 'Hide' : 'Show'}</span>
                  {mobileDiagramOpen ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className={`${mobileDiagramOpen ? 'block mt-3.5' : 'hidden lg:block lg:mt-3.5'}`}>
                {visualMode === 'diagram' ? (
                  <>
                    <div className="rounded-2xl bg-[#EEF2F8] p-2.5 sm:p-3">
                      <div className="max-w-[340px] lg:max-w-none mx-auto">
                        <SlideVisualDiagram slide={slide} activePointId={activePointId} />
                      </div>
                    </div>
                    <p className="mt-2.5 text-center text-xs text-slate-500">
                      Tap any teaching point to highlight its connection
                    </p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#12233F]">
                      <ResilientImage
                        src={phaseMedia.imageUrl}
                        alt={phaseMedia.imageAlt}
                        fallbackColor={slide.accentHex}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="space-y-1 px-0.5">
                      {showEn && (
                        <p className="text-xs font-medium text-[#1E293B] leading-relaxed">
                          {phaseMedia.captionEn}
                        </p>
                      )}
                      {showTa && (
                        <p className="text-xs text-slate-600 font-tamil">
                          {phaseMedia.captionTa}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Key Scripture Card (Warm Editorial Parchment Surface) */}
            {slide.keyScripture && (
              <div
                className="rounded-3xl bg-[#FBF4E4] p-5 flex-1 flex flex-col justify-between"
                style={{ border: `1px solid ${slide.accentBorderHex}` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9DEC4]">
                    <div className="text-xs font-semibold text-[#3C3322] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>Key Scripture</span>
                      {showTa && (
                        <>
                          <span aria-hidden="true" className="text-[#A89A7C]">·</span>
                          <span className="font-tamil">முக்கிய வசனம்</span>
                        </>
                      )}
                      {showSi && (
                        <>
                          <span aria-hidden="true" className="text-[#A89A7C]">·</span>
                          <span className="font-sinhala">ප්‍රධාන ශුද්ධ ලියවිල්ල</span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `key-${slide.id}`,
                          `${slide.keyScripture!.ref}\n${slide.keyScripture!.en}\n${slide.keyScripture!.ta}\n${slide.keyScripture!.si}`
                        )
                      }
                      className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#4A3E28] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedKey === `key-${slide.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p
                    className="mt-3 text-base font-bold"
                    style={{ color: slide.accentHex }}
                  >
                    {slide.keyScripture.ref}
                  </p>

                  <div className="mt-2.5 space-y-2.5">
                    {showEn && (
                      <p className="text-[15px] font-medium text-[#1E293B] leading-relaxed">
                        {slide.keyScripture.en}
                      </p>
                    )}
                    {showTa && (
                      <p className="text-[15px] text-[#283548] font-tamil">
                        {slide.keyScripture.ta}
                      </p>
                    )}
                    {showSi && (
                      <p className="text-[15px] text-[#334155] font-sinhala">
                        {slide.keyScripture.si}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Point 9 Assurance Question Card */}
            {slide.prayer && (
              <div
                className="rounded-3xl bg-[#FBF4E4] p-5 flex-1 flex flex-col justify-between"
                style={{ border: `1px solid ${slide.accentBorderHex}` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9DEC4]">
                    <div className="text-xs font-semibold text-[#3C3322]">
                      Ask After Prayer · {slide.prayer.assuranceRef}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAssuranceAnswer((v) => !v)}
                      className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#4A3E28] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                    >
                      {showAssuranceAnswer ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Reveal</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {showEn && (
                      <div>
                        <p className="text-base font-bold text-[#12233F]">
                          {slide.prayer.questionEn}
                        </p>
                        {showAssuranceAnswer && (
                          <p
                            className="mt-0.5 text-base font-bold"
                            style={{ color: slide.accentHex }}
                          >
                            {slide.prayer.answerEn}
                          </p>
                        )}
                      </div>
                    )}
                    {showTa && (
                      <div className="font-tamil">
                        <p className="text-[15px] font-semibold text-[#1E293B]">
                          {slide.prayer.questionTa}{' '}
                          {showAssuranceAnswer && (
                            <span style={{ color: slide.accentHex }}>
                              {slide.prayer.answerTa}
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                    {showSi && (
                      <div className="font-sinhala">
                        <p className="text-[15px] font-semibold text-[#1E293B]">
                          {slide.prayer.questionSi}{' '}
                          {showAssuranceAnswer && (
                            <span style={{ color: slide.accentHex }}>
                              {slide.prayer.answerSi}
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {slide.audioSegments[1] && (
                  <button
                    type="button"
                    onClick={() => onPlaySegment(slide.audioSegments[1])}
                    className="mt-5 min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#D4C39F] px-5 py-2.5 text-xs font-semibold text-[#12233F] hover:bg-[#FDFBF7] active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    {isPlaying && activeSegmentId === slide.audioSegments[1].id ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                    <span>Listen to Tamil Assurance Guidance</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (Teaching Points Deck OR Acceptance Prayer Cards) */}
          <div className="lg:col-span-7 flex flex-col">
            {slide.points && (
              <div className="rounded-3xl bg-white border border-[#E3E8F1] p-4 sm:p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EEF2F7]">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Scriptural Teaching Points
                  </h2>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {slide.points.length} {slide.points.length === 1 ? 'verse' : 'verses'}
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  {slide.points.map((point) => {
                    const isSelected = activePointId === point.id;
                    const matchedSeg = point.audioSegmentId
                      ? slide.audioSegments.find((s) => s.id === point.audioSegmentId)
                      : undefined;
                    const isPointAudioPlaying =
                      matchedSeg && isPlaying && activeSegmentId === matchedSeg.id;

                    return (
                      <div
                        key={point.id}
                        onMouseEnter={() => setActivePointId(point.id)}
                        onMouseLeave={() => setActivePointId(null)}
                        onClick={() =>
                          setActivePointId((curr) => (curr === point.id ? null : point.id))
                        }
                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer active:scale-[0.995] ${
                          isSelected
                            ? 'bg-[#EEF4FC] border-[#BFD1E8]'
                            : 'bg-[#F8FAFD] border-[#ECEFF5] hover:bg-[#F1F5FB]'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                          {/* Verse Reference Squircle + Inline Listen Tonal Pill */}
                          <div className="flex items-center justify-between gap-2 sm:block sm:w-32 shrink-0">
                            <div
                              className="inline-flex sm:flex items-center justify-center rounded-xl px-3 py-1.5 text-xs font-semibold text-white tracking-wide whitespace-nowrap"
                              style={{ backgroundColor: slide.accentHex }}
                            >
                              {point.ref}
                            </div>

                            {matchedSeg && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onPlaySegment(matchedSeg);
                                }}
                                className={`min-h-[38px] sm:min-h-0 sm:mt-2 inline-flex sm:w-full items-center justify-center gap-1.5 rounded-full border px-3.5 sm:px-2.5 py-1.5 sm:py-1 text-xs sm:text-[11px] font-semibold transition-all active:scale-[0.96] whitespace-nowrap ${
                                  isPointAudioPlaying
                                    ? 'border-[#12233F] bg-[#12233F] text-white'
                                    : 'border-[#D5DCE6] bg-white text-[#283B57] hover:border-[#12233F] hover:text-[#12233F]'
                                }`}
                                title={`Play Tamil teaching: ${matchedSeg.labelEn}`}
                              >
                                {isPointAudioPlaying ? (
                                  <>
                                    <Pause className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                                    <span>Playing</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                                    <span>Listen</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          {/* Trilingual Point Content */}
                          <div className="min-w-0 flex-1 space-y-1.5">
                            {showEn && (
                              <p className="text-[15px] sm:text-base font-semibold text-[#12233F] leading-snug">
                                {point.en}
                              </p>
                            )}
                            {showTa && (
                              <p className="text-[15px] text-[#283548] font-tamil">
                                {point.ta}
                              </p>
                            )}
                            {showSi && (
                              <p className="text-[15px] text-[#475569] font-sinhala">
                                {point.si}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Point 9 Prayer Cards (Material 3 rounded-3xl surfaces) */}
            {slide.prayer && (
              <div className="flex flex-col gap-4 flex-1">
                {showEn && (
                  <div className="rounded-3xl bg-white border border-[#D4DDE9] p-5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-100">
                      <h2 className="text-sm font-bold text-[#12233F]">
                        English Acceptance Prayer
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleCopy('prayer-en', slide.prayer!.prayerEn)}
                        className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1 rounded-full bg-[#F1F4F9] px-3 py-1 text-xs font-semibold text-[#12233F] hover:bg-[#E4EAF3] whitespace-nowrap"
                      >
                        {copiedKey === 'prayer-en' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[15px] sm:text-base leading-relaxed text-[#1E293B]">
                      {slide.prayer.prayerEn}
                    </p>
                  </div>
                )}

                {showTa && (
                  <div className="rounded-3xl bg-white border border-[#E4AEBB] p-5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#F7E6EA]">
                      <h2 className="text-sm font-bold text-[#A62642] font-tamil">
                        தமிழ் ஏற்றுக்கொள்ளும் ஜெபம்
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleCopy('prayer-ta', slide.prayer!.prayerTa)}
                        className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1 rounded-full bg-[#FAEBEE] px-3 py-1 text-xs font-semibold text-[#A62642] hover:bg-[#F4DCE1] whitespace-nowrap"
                      >
                        {copiedKey === 'prayer-ta' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[15px] sm:text-base text-[#1E293B] font-tamil">
                      {slide.prayer.prayerTa}
                    </p>
                  </div>
                )}

                {showSi && (
                  <div className="rounded-3xl bg-white border border-[#9ECFB3] p-5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E7F4EC]">
                      <h2 className="text-sm font-bold text-[#1E7245] font-sinhala">
                        සිංහල පිළිගැනීමේ යාච්ඤාව
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleCopy('prayer-si', slide.prayer!.prayerSi)}
                        className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1 rounded-full bg-[#EAF5EF] px-3 py-1 text-xs font-semibold text-[#1E7245] hover:bg-[#DCF0E4] whitespace-nowrap"
                      >
                        {copiedKey === 'prayer-si' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[15px] sm:text-base text-[#1E293B] font-sinhala">
                      {slide.prayer.prayerSi}
                    </p>
                  </div>
                )}

                <div className="rounded-3xl bg-[#E9F0FA] border border-[#CAD8ED] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-[#1E3352]">
                    {prayedConfirmed ? (
                      <span className="font-semibold text-[#1E7245]">
                        Decision recorded — Welcome into God’s family (John 1:12). Proceed to Point 10 or connect with our church team for prayer and fellowship.
                      </span>
                    ) : (
                      <span>
                        Pray together aloud in English, Tamil, or Sinhala, then confirm the assurance question.
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                    {onOpenSupport && (
                      <button
                        type="button"
                        onClick={onOpenSupport}
                        className="min-h-[46px] rounded-full border border-[#12233F]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#12233F] hover:bg-[#F5F8FC] active:scale-[0.98] transition-all whitespace-nowrap"
                      >
                        Contact Church / Prayer
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setPrayedConfirmed(true);
                        if (!isCompleted) onToggleComplete(slide.id);
                      }}
                      className={`min-h-[46px] rounded-full px-6 py-2.5 text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap ${
                        prayedConfirmed
                          ? 'bg-[#1E7245] text-white'
                          : 'bg-[#12233F] text-white hover:bg-[#1D355C]'
                      }`}
                    >
                      {prayedConfirmed ? 'Prayer Completed' : 'Confirm Prayer'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Slide Footer */}
      <div className="px-5 py-3 sm:px-7 bg-[#EFF2F7] border-t border-[#E2E7F0] flex items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex items-center gap-2 truncate">
          <span>The Way of Salvation</span>
          <span aria-hidden="true">·</span>
          <span className="font-tamil">இரட்சிப்பின் வழி</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="font-sinhala hidden sm:inline">ගැලවීමේ මාර්ගය</span>
        </div>
        <span className="font-mono font-semibold text-[#12233F] tabular-nums shrink-0">
          {slide.pageNumber} / 16
        </span>
      </div>
    </article>
  );
};
