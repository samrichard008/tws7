import React, { useState } from 'react';
import {
  ListMusic,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import {
  AudioSegment,
  formatTime,
  SALVATION_SLIDES,
  SalvationSlide,
} from '../data/salvationData';

interface AudioTeachingBarProps {
  currentSlide: SalvationSlide;
  activeSegment: AudioSegment | null;
  isPlaying: boolean;
  currentTimeSec: number;
  playbackRate: number;
  autoAdvance: boolean;
  isPresentation?: boolean;
  onTogglePlaySlide: () => void;
  onSelectSegment: (slideIndex: number, segment: AudioSegment) => void;
  onSeekRelative: (offsetSec: number) => void;
  onChangeRate: (rate: number) => void;
  onToggleAutoAdvance: () => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  canPrev: boolean;
  canNext: boolean;
}

const RATES = [0.85, 1, 1.25, 1.5];

export const AudioTeachingBar: React.FC<AudioTeachingBarProps> = ({
  currentSlide,
  activeSegment,
  isPlaying,
  currentTimeSec,
  playbackRate,
  autoAdvance,
  isPresentation = false,
  onTogglePlaySlide,
  onSelectSegment,
  onSeekRelative,
  onChangeRate,
  onToggleAutoAdvance,
  onPrevSlide,
  onNextSlide,
  canPrev,
  canNext,
}) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  const displayedSegment = activeSegment ?? currentSlide.audioSegments[0] ?? null;
  const segDuration = displayedSegment
    ? Math.max(1, displayedSegment.endSec - displayedSegment.startSec)
    : 1;
  const segElapsed = displayedSegment
    ? Math.min(segDuration, Math.max(0, currentTimeSec - displayedSegment.startSec))
    : 0;
  const progressPct = Math.min(100, Math.max(0, (segElapsed / segDuration) * 100));

  const nextRate = () => {
    const idx = RATES.indexOf(playbackRate);
    onChangeRate(RATES[(idx + 1) % RATES.length]);
  };

  return (
    <>
      {/* Flutter Material 3 showModalBottomSheet (Mobile) / Elevated Sheet (Desktop) */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:pb-24 md:px-6 bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Audio controls and Tamil voice teaching chapters"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="w-full md:max-w-4xl rounded-t-[28px] md:rounded-[28px] bg-white border border-[#DCE2EC] shadow-2xl overflow-hidden flex flex-col max-h-[84dvh] md:max-h-[72vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Flutter M3 Drag Handle */}
            <div className="md:hidden pt-3 pb-1 flex justify-center bg-[#12233F]">
              <div className="w-9 h-1 rounded-full bg-white/35" />
            </div>

            {/* Header */}
            <div className="px-5 py-4 bg-[#12233F] text-white flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-bold truncate">
                  Tamil Voice Teaching · Slide 1 → 16
                </h2>
                <p className="text-xs text-slate-300 mt-0.5 truncate font-tamil">
                  {displayedSegment
                    ? displayedSegment.labelTa
                    : 'Synchronized 20-minute teaching'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="min-w-[44px] min-h-[44px] -mr-2 rounded-full flex items-center justify-center text-slate-200 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                aria-label="Close audio sheet"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Interactive Player Controls inside Modal Sheet */}
            <div className="md:hidden px-5 py-4 bg-[#F5F7FB] border-b border-[#E2E7F0] space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span className="font-semibold text-[#12233F] truncate pr-2">
                    {displayedSegment?.labelEn ?? 'Audio Track'}
                  </span>
                  <span className="font-mono tabular-nums shrink-0">
                    {formatTime(segElapsed)} / {formatTime(segDuration)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={segDuration}
                  step={0.5}
                  value={segElapsed}
                  onChange={(e) => onSeekRelative(Number(e.target.value))}
                  aria-label="Seek within audio clip"
                  className="w-full h-2 rounded-full accent-[#12233F] cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #12233F ${progressPct}%, #D7DFEC ${progressPct}%)`,
                  }}
                />
              </div>

              {/* Transport row inside sheet */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onPrevSlide}
                  disabled={!canPrev}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white border border-[#DCE2EC] flex items-center justify-center text-[#12233F] disabled:opacity-35"
                  aria-label="Previous slide"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onTogglePlaySlide}
                  className="min-h-[48px] px-7 rounded-full bg-[#12233F] text-white inline-flex items-center gap-2 text-sm font-semibold active:scale-[0.98] transition-transform"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={onNextSlide}
                  disabled={!canNext}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white border border-[#DCE2EC] flex items-center justify-center text-[#12233F] disabled:opacity-35"
                  aria-label="Next slide"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                {/* Speed M3 SegmentedButton */}
                <div className="inline-flex items-center p-1 rounded-full bg-[#E5EBF4]">
                  {RATES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onChangeRate(r)}
                      className={`min-h-[36px] px-2.5 rounded-full font-mono text-xs font-semibold tabular-nums transition-colors ${
                        playbackRate === r
                          ? 'bg-white text-[#12233F] shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {r}x
                    </button>
                  ))}
                </div>

                {/* Auto-Advance Tonal Pill */}
                <button
                  type="button"
                  onClick={onToggleAutoAdvance}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    autoAdvance
                      ? 'border-[#1D5A9A] bg-[#E5EFFB] text-[#1D5A9A]'
                      : 'border-[#DCE2EC] bg-white text-slate-600'
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" />
                  <span>Auto-Next</span>
                </button>
              </div>
            </div>

            {/* Scrollable Chapter List */}
            <div className="overflow-y-auto divide-y divide-[#EEF1F6] pb-safe">
              {SALVATION_SLIDES.map((slide, slideIdx) => (
                <div key={slide.id} className="px-5 py-3.5 bg-white">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2.5">
                    <span className="font-mono tabular-nums">
                      {String(slide.pageNumber).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: slide.accentHex }}>{slide.badge}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#12233F] truncate">{slide.shortTitleEn}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {slide.audioSegments.map((seg) => {
                      const isCurrent = activeSegment?.id === seg.id;
                      const dur = seg.endSec - seg.startSec;
                      return (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => {
                            onSelectSegment(slideIdx, seg);
                            setSheetOpen(false);
                          }}
                          className={`min-h-[42px] inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs transition-all active:scale-[0.98] text-left ${
                            isCurrent
                              ? 'border-[#12233F] bg-[#12233F] text-white'
                              : 'border-[#E2E7F0] bg-[#F7F9FC] text-[#1E293B] hover:border-[#12233F]'
                          }`}
                        >
                          {isCurrent && isPlaying ? (
                            <Pause className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Play className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="font-tamil leading-snug">{seg.labelTa}</span>
                          <span className="font-mono tabular-nums opacity-75 shrink-0">
                            {formatTime(dur)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE FLUTTER MATERIAL 3 FLOATING ACTION BUTTONS (< md) */}
      <div
        className={`md:hidden fixed right-4 z-30 flex items-center gap-2.5 ${
          isPresentation ? 'bottom-5' : 'bottom-[82px]'
        }`}
      >
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="min-w-[48px] min-h-[48px] rounded-2xl bg-[#E8EEF6] border border-[#D4DFEE] text-[#12233F] m3-card flex items-center justify-center active:scale-[0.95] transition-transform"
          aria-label="Open Tamil audio chapters and controls"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onTogglePlaySlide}
          className="min-h-[52px] rounded-2xl bg-[#12233F] text-white pl-4 pr-5 m3-fab inline-flex items-center gap-2.5 active:scale-[0.96] transition-transform"
          aria-label={isPlaying ? 'Pause Tamil audio teaching' : 'Play Tamil audio teaching'}
        >
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: isPlaying ? '#C4963D' : 'rgba(255,255,255,0.16)',
              color: isPlaying ? '#10203A' : '#FFFFFF',
            }}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </span>
          <span className="text-left leading-tight">
            <span className="block text-xs font-semibold whitespace-nowrap">
              {isPlaying ? 'Pause Audio' : 'Tamil Audio'}
            </span>
            <span className="block font-mono text-[10px] text-slate-300 tabular-nums">
              {formatTime(segElapsed)} / {formatTime(segDuration)}
            </span>
          </span>
        </button>
      </div>

      {/* DESKTOP MATERIAL 3 DOCKED AUDIO BAR (md+) */}
      <footer className="hidden md:block fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#DFE5EF]">
        <div className="max-w-7xl mx-auto px-6 py-2.5">
          <div className="flex items-center gap-5">
            {/* Transport Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrevSlide}
                disabled={!canPrev}
                className="p-2.5 rounded-full bg-[#F1F4F9] text-[#12233F] hover:bg-[#E4EAF3] disabled:opacity-35 transition-colors"
                aria-label="Previous slide"
                title="Previous slide (Left Arrow)"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onTogglePlaySlide}
                className="inline-flex items-center gap-2 rounded-full bg-[#12233F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E365C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                aria-label={isPlaying ? 'Pause Tamil audio teaching' : 'Play Tamil audio teaching'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Pause Audio' : 'Play Tamil Audio'}</span>
              </button>

              <button
                type="button"
                onClick={onNextSlide}
                disabled={!canNext}
                className="p-2.5 rounded-full bg-[#F1F4F9] text-[#12233F] hover:bg-[#E4EAF3] disabled:opacity-35 transition-colors"
                aria-label="Next slide"
                title="Next slide (Right Arrow)"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Active Segment Info + Scrubber */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <Volume2 className="w-3.5 h-3.5 text-[#1D5A9A] shrink-0" />
                  <span className="font-semibold text-[#12233F] truncate font-tamil">
                    {displayedSegment
                      ? `${displayedSegment.labelTa} · ${displayedSegment.labelEn}`
                      : 'No audio mapped'}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                  {formatTime(segElapsed)} / {formatTime(segDuration)}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={segDuration}
                step={0.5}
                value={segElapsed}
                onChange={(e) => onSeekRelative(Number(e.target.value))}
                aria-label="Audio segment progress"
                className="w-full h-1.5 rounded-full accent-[#12233F] cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #12233F ${progressPct}%, #E2E7F0 ${progressPct}%)`,
                }}
              />

              {currentSlide.audioSegments.length > 1 && (
                <div className="hidden lg:flex items-center gap-1.5 mt-1.5 overflow-x-auto">
                  {currentSlide.audioSegments.map((seg, i) => {
                    const isSegActive = displayedSegment?.id === seg.id;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() =>
                          onSelectSegment(currentSlide.pageNumber - 1, seg)
                        }
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isSegActive
                            ? 'bg-[#12233F] text-white'
                            : 'bg-[#EEF2F8] text-slate-600 hover:text-[#12233F]'
                        }`}
                      >
                        Clip {i + 1}: {seg.labelEn.split('(')[0].trim()}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={nextRate}
                className="rounded-full bg-[#F1F4F9] px-3 py-2 font-mono text-xs font-semibold text-[#12233F] hover:bg-[#E4EAF3] tabular-nums whitespace-nowrap shrink-0"
                title="Change playback speed"
              >
                {playbackRate}x
              </button>

              <button
                type="button"
                onClick={onToggleAutoAdvance}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  autoAdvance
                    ? 'bg-[#E5EFFB] text-[#1D5A9A]'
                    : 'bg-[#F1F4F9] text-slate-600 hover:bg-[#E4EAF3]'
                }`}
                title="Automatically advance to the next slide when the audio clip finishes"
              >
                <Repeat className="w-3.5 h-3.5" />
                <span>Auto-Advance</span>
              </button>

              <button
                type="button"
                onClick={() => setSheetOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  sheetOpen
                    ? 'bg-[#12233F] text-white'
                    : 'bg-[#F1F4F9] text-[#12233F] hover:bg-[#E4EAF3]'
                }`}
              >
                <ListMusic className="w-3.5 h-3.5" />
                <span>Chapters</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
