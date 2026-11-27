/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  HeartHandshake,
  LayoutGrid,
  Maximize2,
  Minimize2,
  PhoneCall,
  ScrollText,
  Share2,
} from 'lucide-react';
import {
  AUDIO_FILE_URL,
  AudioSegment,
  LanguageMode,
  PDF_FILE_URL,
  SALVATION_SLIDES,
} from './data/salvationData';
import { SlideStage } from './components/SlideStage';
import { AudioTeachingBar } from './components/AudioTeachingBar';
import { OverviewGrid } from './components/OverviewGrid';
import { ScriptureIndex } from './components/ScriptureIndex';
import { ChurchPrayerSupport } from './components/ChurchPrayerSupport';

type ActiveTab = 'guide' | 'overview' | 'scriptures' | 'support';

const STORAGE_KEY_COMPLETED = 'way_of_salvation_completed_v1';

function readInitialHashState(): { tab: ActiveTab; slideIndex: number } {
  try {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return { tab: 'guide', slideIndex: 0 };
    const params = new URLSearchParams(raw);
    const tabParam = params.get('tab');
    const slideParam = Number(params.get('slide'));
    const validIndex =
      Number.isInteger(slideParam) &&
      slideParam >= 1 &&
      slideParam <= SALVATION_SLIDES.length
        ? slideParam - 1
        : 0;
    if (tabParam === 'overview' || tabParam === 'scriptures' || tabParam === 'support') {
      return { tab: tabParam, slideIndex: validIndex };
    }
    if (tabParam === 'church') {
      return { tab: 'support', slideIndex: validIndex };
    }
    return { tab: 'guide', slideIndex: validIndex };
  } catch {
    return { tab: 'guide', slideIndex: 0 };
  }
}

export default function App() {
  const initialHash = readInitialHashState();
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialHash.tab);
  const [currentIndex, setCurrentIndex] = useState<number>(initialHash.slideIndex);
  const [languageMode, setLanguageMode] = useState<LanguageMode>('all');
  const [isPresentation, setIsPresentation] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_COMPLETED);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeSegment, setActiveSegment] = useState<AudioSegment | null>(
    SALVATION_SLIDES[0].audioSegments[0] ?? null
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(
    SALVATION_SLIDES[0].audioSegments[0]?.startSec ?? 0
  );
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [audioError, setAudioError] = useState<string | null>(null);

  const currentSlide = SALVATION_SLIDES[currentIndex];

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_COMPLETED,
        JSON.stringify(completedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  // Keep URL hash synced for clean GitHub Pages live-link sharing without 404s
  useEffect(() => {
    try {
      const nextHash =
        activeTab === 'guide'
          ? currentIndex === 0
            ? ''
            : `#slide=${currentIndex + 1}`
          : `#tab=${activeTab === 'support' ? 'church' : activeTab}`;
      if (window.location.hash !== nextHash) {
        const cleanBase = `${window.location.pathname}${window.location.search}`;
        window.history.replaceState(null, '', `${cleanBase}${nextHash}`);
      }
    } catch {
      // Ignore history API restrictions
    }
  }, [activeTab, currentIndex]);

  const handleShareLiveLink = useCallback(async () => {
    const shareUrl = window.location.href;
    const shareTitle = 'The Way of Salvation — இரட்சிப்பின் வழி • ගැලවීමේ මාර්ගය';
    const shareText = `Explore "${currentSlide.titleEn}" in the 10-Point Trilingual Discipleship Guide.`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // User canceled or share unsupported in iframe — fall back to clipboard
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2000);
  }, [currentSlide.titleEn]);

  const toggleComplete = useCallback((slideId: string) => {
    setCompletedIds((prev) =>
      prev.includes(slideId)
        ? prev.filter((id) => id !== slideId)
        : [...prev, slideId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedIds([]);
  }, []);

  const playSegmentNow = useCallback(
    (segment: AudioSegment) => {
      const audio = audioRef.current;
      if (!audio) return;

      setAudioError(null);

      if (activeSegment?.id === segment.id && isPlaying) {
        audio.pause();
        setIsPlaying(false);
        return;
      }

      const startPlayback = () => {
        audio.playbackRate = playbackRate;
        const alreadyInside =
          activeSegment?.id === segment.id &&
          audio.currentTime >= segment.startSec &&
          audio.currentTime < segment.endSec - 0.5;

        if (!alreadyInside) {
          audio.currentTime = segment.startSec;
          setCurrentTimeSec(segment.startSec);
        }

        setActiveSegment(segment);
        const promise = audio.play();
        if (promise !== undefined) {
          promise
            .then(() => {
              setIsPlaying(true);
            })
            .catch(() => {
              setIsPlaying(false);
              setAudioError('Tap Play again to start audio playback.');
            });
        }
      };

      if (audio.readyState >= 1) {
        startPlayback();
      } else {
        const onLoaded = () => {
          audio.removeEventListener('loadedmetadata', onLoaded);
          startPlayback();
        };
        audio.addEventListener('loadedmetadata', onLoaded);
        audio.load();
      }
    },
    [activeSegment, isPlaying, playbackRate]
  );

  const handleSelectSlide = useCallback(
    (index: number, autoPlayAudio = false) => {
      const clamped = Math.max(0, Math.min(SALVATION_SLIDES.length - 1, index));
      setCurrentIndex(clamped);
      setActiveTab('guide');
      const nextSeg = SALVATION_SLIDES[clamped].audioSegments[0] ?? null;

      if (autoPlayAudio && nextSeg) {
        playSegmentNow(nextSeg);
      } else {
        const audio = audioRef.current;
        if (audio && isPlaying) {
          audio.pause();
          setIsPlaying(false);
        }
        setActiveSegment(nextSeg);
        setCurrentTimeSec(nextSeg?.startSec ?? 0);
      }
    },
    [isPlaying, playSegmentNow]
  );

  const handleSelectSegmentWithSlide = useCallback(
    (slideIndex: number, segment: AudioSegment) => {
      setCurrentIndex(slideIndex);
      setActiveTab('guide');
      playSegmentNow(segment);
    },
    [playSegmentNow]
  );

  const handleTogglePlaySlide = useCallback(() => {
    const targetSeg = activeSegment ?? currentSlide.audioSegments[0];
    if (!targetSeg) return;
    playSegmentNow(targetSeg);
  }, [activeSegment, currentSlide, playSegmentNow]);

  const handleSeekRelative = useCallback(
    (offsetSec: number) => {
      const audio = audioRef.current;
      const seg = activeSegment ?? currentSlide.audioSegments[0];
      if (!audio || !seg) return;
      const targetTime = Math.min(
        seg.endSec,
        Math.max(seg.startSec, seg.startSec + offsetSec)
      );
      audio.currentTime = targetTime;
      setCurrentTimeSec(targetTime);
    },
    [activeSegment, currentSlide]
  );

  const handleChangeRate = useCallback((rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTimeSec(audio.currentTime);
      if (!activeSegment || !isPlaying) return;

      if (audio.currentTime >= activeSegment.endSec) {
        const slideSegments = currentSlide.audioSegments;
        const segIdx = slideSegments.findIndex((s) => s.id === activeSegment.id);

        if (autoAdvance) {
          if (segIdx >= 0 && segIdx < slideSegments.length - 1) {
            const nextSeg = slideSegments[segIdx + 1];
            audio.currentTime = nextSeg.startSec;
            setActiveSegment(nextSeg);
            setCurrentTimeSec(nextSeg.startSec);
            return;
          }
          if (currentIndex < SALVATION_SLIDES.length - 1) {
            const nextSlideIndex = currentIndex + 1;
            const nextSlide = SALVATION_SLIDES[nextSlideIndex];
            const firstSeg = nextSlide.audioSegments[0];
            setCurrentIndex(nextSlideIndex);
            if (firstSeg) {
              audio.currentTime = firstSeg.startSec;
              setActiveSegment(firstSeg);
              setCurrentTimeSec(firstSeg.startSec);
              return;
            }
          }
        }

        audio.pause();
        setIsPlaying(false);
        audio.currentTime = activeSegment.startSec;
        setCurrentTimeSec(activeSegment.startSec);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [activeSegment, autoAdvance, currentIndex, currentSlide, isPlaying]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' && activeTab === 'guide') {
        if (currentIndex < SALVATION_SLIDES.length - 1) {
          e.preventDefault();
          handleSelectSlide(currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' && activeTab === 'guide') {
        if (currentIndex > 0) {
          e.preventDefault();
          handleSelectSlide(currentIndex - 1);
        }
      } else if (e.key === 'Escape' && isPresentation) {
        setIsPresentation(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, currentIndex, handleSelectSlide, isPresentation]);

  const progressPercentage = ((currentIndex + 1) / SALVATION_SLIDES.length) * 100;

  const isGuideActive = activeTab === 'guide' && currentSlide.id !== 'point-9';
  const isPrayerActive = activeTab === 'guide' && currentSlide.id === 'point-9';

  return (
    <div className="min-h-screen bg-[#F3F5F9] text-[#12233F] flex flex-col">
      {/* Hidden native audio element pointing to uploaded Tamil voice recording */}
      <audio
        ref={audioRef}
        src={AUDIO_FILE_URL}
        preload="metadata"
        onError={() =>
          setAudioError('Unable to load the Tamil audio recording.')
        }
      />

      {/* Top AppBar: Compact scrolling Flutter AppBar on mobile, strict 3-zone sticky top bar on desktop */}
      {!isPresentation && (
        <header className="relative md:sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E7F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
            {/* Zone 1: Single text element wordmark */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('guide');
                handleSelectSlide(0);
              }}
              className="text-base sm:text-xl font-bold tracking-tight text-[#12233F] whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12233F]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              The Way of Salvation
            </button>

            {/* Zone 2: 4 clean single-line text nav links (Desktop) */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium"
            >
              <button
                type="button"
                onClick={() => setActiveTab('guide')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isGuideActive
                    ? 'border-[#12233F] text-[#12233F]'
                    : 'border-transparent text-slate-600 hover:text-[#12233F]'
                }`}
              >
                Guide
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  activeTab === 'overview'
                    ? 'border-[#12233F] text-[#12233F]'
                    : 'border-transparent text-slate-600 hover:text-[#12233F]'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('scriptures')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  activeTab === 'scriptures'
                    ? 'border-[#12233F] text-[#12233F]'
                    : 'border-transparent text-slate-600 hover:text-[#12233F]'
                }`}
              >
                Scriptures
              </button>
              <button
                type="button"
                onClick={() => handleSelectSlide(14)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isPrayerActive
                    ? 'border-[#A62642] text-[#A62642]'
                    : 'border-transparent text-slate-600 hover:text-[#12233F]'
                }`}
              >
                Prayer
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('support')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  activeTab === 'support'
                    ? 'border-[#1E7245] text-[#1E7245]'
                    : 'border-transparent text-slate-600 hover:text-[#12233F]'
                }`}
              >
                Church
              </button>
            </nav>

            {/* Zone 3: 1 Primary CTA (Flutter Stadium Button) */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('guide');
                  setIsPresentation(true);
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[#12233F] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1E365C] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Present</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Presentation Mode Top Bar */}
      {isPresentation && (
        <div className="bg-[#12233F] text-white px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-slate-300 min-w-0">
            <span className="font-semibold text-white truncate">Present</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">
              {currentSlide.pageNumber} / {SALVATION_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-white/10">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'en', label: 'EN' },
                  { id: 'ta', label: 'தமிழ்' },
                  { id: 'si', label: 'සිංහල' },
                ] as const
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setLanguageMode(lang.id)}
                  className={`min-h-[36px] sm:min-h-0 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    languageMode === lang.id
                      ? 'bg-white text-[#12233F]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsPresentation(false)}
              className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main
        className={`flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 ${
          isPresentation ? 'py-4 sm:py-5 pb-28' : 'py-4 sm:py-6 pb-40 md:pb-32'
        }`}
      >
        {/* Flutter Material 3 SegmentedButton Toolbar + Slide Stepper */}
        {!isPresentation && (
          <div className="mb-4 sm:mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Language SegmentedButton (Stadium M3 shape) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
              <div
                role="group"
                aria-label="Display language"
                className="grid grid-cols-4 sm:inline-flex items-center p-1 rounded-full bg-[#E5EBF4]"
              >
                {(
                  [
                    { id: 'all', mobileLabel: 'All 3', desktopLabel: 'All (EN · தமிழ் · සිංහල)' },
                    { id: 'en', mobileLabel: 'EN', desktopLabel: 'English' },
                    { id: 'ta', mobileLabel: 'தமிழ்', desktopLabel: 'தமிழ்' },
                    { id: 'si', mobileLabel: 'සිංහල', desktopLabel: 'සිංහල' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLanguageMode(item.id)}
                    className={`min-h-[40px] sm:min-h-0 px-2 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      languageMode === item.id
                        ? 'bg-white text-[#12233F] shadow-xs'
                        : 'text-slate-600 hover:text-[#12233F]'
                    }`}
                  >
                    <span className="sm:hidden">{item.mobileLabel}</span>
                    <span className="hidden sm:inline">{item.desktopLabel}</span>
                  </button>
                ))}
              </div>

              <div className="hidden sm:inline-flex items-center gap-2 shrink-0">
                <a
                  href={PDF_FILE_URL}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE2EC] px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#12233F] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Original PDF</span>
                </a>

                <button
                  type="button"
                  onClick={handleShareLiveLink}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE2EC] px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#12233F] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
                >
                  {shareCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E7245]" />
                      <span className="text-[#1E7245]">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Slide Step Controls (Flutter Circular IconButtons + Rounded Selector) */}
            {activeTab === 'guide' && (
              <div className="flex items-center gap-2 w-full lg:w-auto">
                <button
                  type="button"
                  onClick={() => handleSelectSlide(currentIndex - 1)}
                  disabled={currentIndex === 0}
                  className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center gap-1 rounded-full border border-[#DCE2EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#12233F] hover:bg-[#EDF2F8] active:scale-[0.96] disabled:opacity-40 transition-all whitespace-nowrap shrink-0"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <label className="sr-only" htmlFor="slide-jump-select">
                  Jump to slide
                </label>
                <select
                  id="slide-jump-select"
                  value={currentIndex}
                  onChange={(e) => handleSelectSlide(Number(e.target.value))}
                  className="min-h-[44px] sm:min-h-0 flex-1 lg:flex-initial min-w-0 rounded-full border border-[#DCE2EC] bg-white px-4 py-1.5 text-xs font-semibold text-[#12233F] focus:outline-none focus:border-[#12233F] lg:max-w-[270px] truncate"
                >
                  {SALVATION_SLIDES.map((s, idx) => (
                    <option key={s.id} value={idx}>
                      {String(s.pageNumber).padStart(2, '0')} · {s.badge} — {s.shortTitleEn}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => handleSelectSlide(currentIndex + 1)}
                  disabled={currentIndex === SALVATION_SLIDES.length - 1}
                  className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center gap-1 rounded-full border border-[#DCE2EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#12233F] hover:bg-[#EDF2F8] active:scale-[0.96] disabled:opacity-40 transition-all whitespace-nowrap shrink-0"
                  aria-label="Next slide"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>

                <a
                  href={PDF_FILE_URL}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#DCE2EC] bg-white text-[#12233F] active:scale-[0.96] transition-transform shrink-0"
                  aria-label="Download original PDF"
                  title="Download Original PDF"
                >
                  <Download className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleShareLiveLink}
                  className="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#DCE2EC] bg-white text-[#12233F] active:scale-[0.96] transition-transform shrink-0"
                  aria-label="Share live link"
                  title={shareCopied ? 'Link copied!' : 'Share Live Link'}
                >
                  {shareCopied ? (
                    <Check className="w-4 h-4 text-[#1E7245]" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Slim Continuous Progress Rail for Guide View */}
        {activeTab === 'guide' && (
          <div className="mb-3.5 sm:mb-4">
            <div className="h-1.5 w-full rounded-full bg-[#E1E7F0] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPercentage}%`,
                  backgroundColor: currentSlide.accentHex,
                }}
              />
            </div>
          </div>
        )}

        {audioError && (
          <div className="mb-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
            {audioError}
          </div>
        )}

        {/* Active View Content */}
        {activeTab === 'guide' && (
          <SlideStage
            slide={currentSlide}
            languageMode={languageMode}
            activeSegmentId={activeSegment?.id ?? null}
            isPlaying={isPlaying}
            onPlaySegment={playSegmentNow}
            onBeginGuide={() => handleSelectSlide(1)}
            onJumpToSlide={(idx) => handleSelectSlide(idx)}
            onOpenSupport={() => setActiveTab('support')}
            onPrevSlide={() => handleSelectSlide(currentIndex - 1)}
            onNextSlide={() => handleSelectSlide(currentIndex + 1)}
            isCompleted={completedIds.includes(currentSlide.id)}
            onToggleComplete={toggleComplete}
            isPresentation={isPresentation}
          />
        )}

        {activeTab === 'overview' && (
          <OverviewGrid
            currentIndex={currentIndex}
            completedIds={completedIds}
            languageMode={languageMode}
            onSelectSlide={(idx) => handleSelectSlide(idx)}
            onToggleComplete={toggleComplete}
            onResetProgress={resetProgress}
          />
        )}

        {activeTab === 'scriptures' && (
          <ScriptureIndex
            languageMode={languageMode}
            onJumpToSlide={(idx) => handleSelectSlide(idx)}
          />
        )}

        {activeTab === 'support' && (
          <ChurchPrayerSupport
            languageMode={languageMode}
            onJumpToAcceptancePrayer={() => handleSelectSlide(14)}
          />
        )}
      </main>

      {/* Flutter Floating Action Buttons (Mobile) + Docked Audio Player (Desktop) */}
      <AudioTeachingBar
        currentSlide={currentSlide}
        activeSegment={activeSegment}
        isPlaying={isPlaying}
        currentTimeSec={currentTimeSec}
        playbackRate={playbackRate}
        autoAdvance={autoAdvance}
        isPresentation={isPresentation}
        onTogglePlaySlide={handleTogglePlaySlide}
        onSelectSegment={handleSelectSegmentWithSlide}
        onSeekRelative={handleSeekRelative}
        onChangeRate={handleChangeRate}
        onToggleAutoAdvance={() => setAutoAdvance((v) => !v)}
        onPrevSlide={() => handleSelectSlide(currentIndex - 1)}
        onNextSlide={() => handleSelectSlide(currentIndex + 1)}
        canPrev={currentIndex > 0}
        canNext={currentIndex < SALVATION_SLIDES.length - 1}
      />

      {/* Signature Flutter Material 3 Bottom NavigationBar (Mobile < md) */}
      {!isPresentation && (
        <nav
          aria-label="Mobile bottom navigation"
          className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E2E7F0] pb-safe"
        >
          <div className="grid grid-cols-5 h-16 items-center px-1">
            {[
              {
                id: 'guide',
                label: 'Guide',
                icon: BookOpen,
                active: isGuideActive,
                tone: 'navy' as const,
                onClick: () => setActiveTab('guide'),
              },
              {
                id: 'overview',
                label: 'Overview',
                icon: LayoutGrid,
                active: activeTab === 'overview',
                tone: 'navy' as const,
                onClick: () => setActiveTab('overview'),
              },
              {
                id: 'scriptures',
                label: 'Scriptures',
                icon: ScrollText,
                active: activeTab === 'scriptures',
                tone: 'navy' as const,
                onClick: () => setActiveTab('scriptures'),
              },
              {
                id: 'prayer',
                label: 'Prayer',
                icon: HeartHandshake,
                active: isPrayerActive,
                tone: 'crimson' as const,
                onClick: () => handleSelectSlide(14),
              },
              {
                id: 'support',
                label: 'Church',
                icon: PhoneCall,
                active: activeTab === 'support',
                tone: 'green' as const,
                onClick: () => setActiveTab('support'),
              },
            ].map((item) => {
              const Icon = item.icon;
              const pillClasses = item.active
                ? item.tone === 'crimson'
                  ? 'bg-[#F8DFE5] text-[#A62642]'
                  : item.tone === 'green'
                  ? 'bg-[#DCF0E4] text-[#1E7245]'
                  : 'bg-[#DCE6F5] text-[#12233F]'
                : 'text-slate-500';
              const labelClasses = item.active
                ? item.tone === 'crimson'
                  ? 'font-bold text-[#A62642]'
                  : item.tone === 'green'
                  ? 'font-bold text-[#1E7245]'
                  : 'font-bold text-[#12233F]'
                : 'font-medium text-slate-500';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 active:scale-[0.95] transition-transform"
                  aria-current={item.active ? 'page' : undefined}
                >
                  <span
                    className={`w-12 h-8 rounded-full flex items-center justify-center transition-colors ${pillClasses}`}
                  >
                    <Icon className="w-[19px] h-[19px]" strokeWidth={item.active ? 2.25 : 1.8} />
                  </span>
                  <span className={`text-[10px] sm:text-[11px] leading-none tracking-tight ${labelClasses}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
