import React from 'react';
import { ArrowRight, Check, Volume2 } from 'lucide-react';
import {
  LanguageMode,
  PHASES,
  SALVATION_SLIDES,
} from '../data/salvationData';
import { ResilientImage } from './ResilientImage';

interface OverviewGridProps {
  currentIndex: number;
  completedIds: string[];
  languageMode: LanguageMode;
  onSelectSlide: (index: number) => void;
  onToggleComplete: (slideId: string) => void;
  onResetProgress: () => void;
}

const TEN_POINTS_MAP: { label: string; slideIds: string[] }[] = [
  { label: 'Point 1', slideIds: ['point-1a', 'point-1b'] },
  { label: 'Point 2', slideIds: ['point-2a', 'point-2b'] },
  { label: 'Point 3', slideIds: ['point-3a', 'point-3b'] },
  { label: 'Point 4', slideIds: ['point-4'] },
  { label: 'Point 5', slideIds: ['point-5a', 'point-5b'] },
  { label: 'Point 6', slideIds: ['point-6'] },
  { label: 'Point 7', slideIds: ['point-7'] },
  { label: 'Point 8', slideIds: ['point-8'] },
  { label: 'Point 9', slideIds: ['point-9'] },
  { label: 'Point 10', slideIds: ['point-10'] },
];

export const OverviewGrid: React.FC<OverviewGridProps> = ({
  currentIndex,
  completedIds,
  languageMode,
  onSelectSlide,
  onToggleComplete,
  onResetProgress,
}) => {
  const showEn = languageMode === 'all' || languageMode === 'en';
  const showTa = languageMode === 'all' || languageMode === 'ta';
  const showSi = languageMode === 'all' || languageMode === 'si';

  const teachableSlides = SALVATION_SLIDES.filter((s) => s.id !== 'cover');
  const totalTeachable = teachableSlides.length;
  const completedCount = teachableSlides.filter((s) =>
    completedIds.includes(s.id)
  ).length;
  const overallPercent =
    totalTeachable > 0 ? Math.round((completedCount / totalTeachable) * 100) : 0;

  const completedPointsCount = TEN_POINTS_MAP.filter((pt) =>
    pt.slideIds.every((id) => completedIds.includes(id))
  ).length;

  const nextUnfinishedSlide = teachableSlides.find(
    (s) => !completedIds.includes(s.id)
  );

  // SVG Donut Ring geometry
  const ringRadius = 54;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (overallPercent / 100) * ringCircumference;

  return (
    <section aria-label="10-Point Discipleship Roadmap" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DCE2EC]">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-bold text-[#12233F]"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            10-Point Discipleship Roadmap
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Track your progress through the 16-page trilingual teaching guide and jump directly to any point.
          </p>
        </div>

        {completedCount > 0 && (
          <button
            type="button"
            onClick={onResetProgress}
            className="self-start sm:self-auto min-h-[40px] sm:min-h-0 text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#12233F] transition-colors shrink-0"
          >
            Reset progress
          </button>
        )}
      </div>

      {/* Visual Progress Summary Chart (Circle Graph + 4 Phase Progress Bars) */}
      <div
        aria-label="Study progress summary chart"
        className="rounded-[28px] bg-white border border-[#E2E7F0] m3-card p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Overall Circle Graph */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row items-center gap-5 sm:gap-6 lg:border-r lg:border-[#EBEEF5] lg:pr-6">
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg
                viewBox="0 0 132 132"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label={`${overallPercent}% of the 10-point guide completed`}
              >
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke="#E8EEF6"
                  strokeWidth="12"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke={overallPercent === 100 ? '#1E7245' : '#12233F'}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold font-mono text-[#12233F] tabular-nums">
                  {overallPercent}%
                </span>
                <span className="text-[11px] font-medium text-slate-500 mt-0.5">
                  Complete
                </span>
              </div>
            </div>

            <div className="text-center sm:text-left min-w-0 flex-1">
              <h2 className="text-base font-bold text-[#12233F]">
                Guide Progress
              </h2>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                <span className="font-mono font-semibold text-[#12233F] tabular-nums">
                  {completedPointsCount} / 10
                </span>{' '}
                points completed ·{' '}
                <span className="font-mono font-semibold text-[#12233F] tabular-nums">
                  {completedCount} / {totalTeachable}
                </span>{' '}
                teaching slides
              </p>

              <div className="mt-4">
                {nextUnfinishedSlide ? (
                  <button
                    type="button"
                    onClick={() => onSelectSlide(nextUnfinishedSlide.pageNumber - 1)}
                    className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#12233F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E365C] active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <span>
                      {completedCount === 0
                        ? 'Start with Foundation'
                        : `Continue: ${nextUnfinishedSlide.badge}`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E7245]">
                    <Check className="w-4 h-4" />
                    <span>All 10 points completed</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Per-Phase Progress Bars */}
          <div className="lg:col-span-7 space-y-4">
            {PHASES.map((phase) => {
              const phaseTeachable = phase.slides
                .map((num) => SALVATION_SLIDES.find((s) => s.pageNumber === num))
                .filter(
                  (s): s is NonNullable<typeof s> =>
                    s !== undefined && s.id !== 'cover'
                );
              const phaseDone = phaseTeachable.filter((s) =>
                completedIds.includes(s.id)
              ).length;
              const phaseTotal = phaseTeachable.length;
              const phasePct =
                phaseTotal > 0 ? Math.round((phaseDone / phaseTotal) * 100) : 0;

              return (
                <div key={phase.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-[#12233F] truncate">
                      {phase.title}
                    </span>
                    <span className="font-mono text-slate-600 tabular-nums shrink-0">
                      {phaseDone}/{phaseTotal} ({phasePct}%)
                    </span>
                  </div>
                  <div
                    className="h-2.5 w-full rounded-full bg-[#E8EEF6] overflow-hidden"
                    role="progressbar"
                    aria-valuenow={phasePct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${phase.title}: ${phaseDone} of ${phaseTotal} completed`}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${phasePct}%`,
                        backgroundColor: phase.accentHex,
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* 10-Point Compact Squircle Step Strip */}
            <div className="pt-2.5 border-t border-[#EBEEF5]">
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span>10-Point Mastery Breakdown</span>
                <span className="font-mono tabular-nums">
                  {completedPointsCount} of 10
                </span>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {TEN_POINTS_MAP.map((pt, idx) => {
                  const done = pt.slideIds.every((id) =>
                    completedIds.includes(id)
                  );
                  const partial =
                    !done && pt.slideIds.some((id) => completedIds.includes(id));
                  const firstSlide = SALVATION_SLIDES.find(
                    (s) => s.id === pt.slideIds[0]
                  );

                  return (
                    <button
                      key={pt.label}
                      type="button"
                      onClick={() => {
                        if (firstSlide) onSelectSlide(firstSlide.pageNumber - 1);
                      }}
                      title={`${pt.label}${done ? ' (Completed)' : partial ? ' (In Progress)' : ''}`}
                      className={`min-h-[38px] rounded-xl border font-mono text-xs font-semibold tabular-nums transition-all active:scale-[0.95] ${
                        done
                          ? 'border-[#1E7245] bg-[#1E7245] text-white'
                          : partial
                          ? 'border-[#1D5A9A] bg-[#E5EFFB] text-[#1D5A9A]'
                          : 'border-[#E2E7F0] bg-[#F5F7FB] text-slate-600 hover:border-[#12233F]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Illustrated Phase Sections */}
      <div className="space-y-10">
        {PHASES.map((phase) => {
          const slides = phase.slides
            .map((num) => SALVATION_SLIDES.find((s) => s.pageNumber === num))
            .filter((s): s is NonNullable<typeof s> => Boolean(s));

          const phaseTeachable = slides.filter((s) => s.id !== 'cover');
          const phaseDone = phaseTeachable.filter((s) =>
            completedIds.includes(s.id)
          ).length;
          const phaseTotal = phaseTeachable.length;
          const phasePct =
            phaseTotal > 0 ? Math.round((phaseDone / phaseTotal) * 100) : 0;

          return (
            <div key={phase.id} className="space-y-4">
              {/* Illustrated Editorial Phase Banner */}
              <div className="rounded-[26px] bg-white border border-[#E2E7F0] m3-card overflow-hidden flex flex-col sm:flex-row items-stretch">
                <div className="relative w-full sm:w-56 h-36 sm:h-auto shrink-0 overflow-hidden bg-[#12233F]">
                  <ResilientImage
                    src={phase.imageUrl}
                    alt={phase.imageAlt}
                    fallbackColor={phase.accentHex}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1B33]/75 via-transparent to-transparent"
                  />
                  <span
                    className="absolute bottom-3 left-3 inline-flex items-center justify-center rounded-xl px-2.5 py-1 text-xs font-mono font-bold text-white shadow-xs"
                    style={{ backgroundColor: phase.accentHex }}
                  >
                    PHASE {phase.number}
                  </span>
                </div>

                <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div>
                    <h2
                      className="text-lg sm:text-xl font-bold text-[#12233F]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {phase.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {phase.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-[#E9EEF6] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out"
                        style={{
                          width: `${phasePct}%`,
                          backgroundColor: phase.accentHex,
                        }}
                      />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums shrink-0">
                      {phaseDone}/{phaseTotal} done
                    </span>
                  </div>
                </div>
              </div>

              {/* Slide Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {slides.map((slide) => {
                  const slideIdx = slide.pageNumber - 1;
                  const isCurrent = slideIdx === currentIndex;
                  const isDone = completedIds.includes(slide.id);
                  const isCover = slide.id === 'cover';

                  return (
                    <div
                      key={slide.id}
                      onClick={() => onSelectSlide(slideIdx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectSlide(slideIdx);
                        }
                      }}
                      className={`text-left rounded-3xl bg-white border m3-card p-5 transition-all flex flex-col justify-between gap-4 hover:border-[#12233F] active:scale-[0.985] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12233F] ${
                        isCurrent
                          ? 'border-[#12233F] ring-1 ring-[#12233F]'
                          : 'border-[#E2E7F0]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <div className="flex items-center gap-2">
                            <span
                              className="font-bold"
                              style={{ color: slide.accentHex }}
                            >
                              {slide.badge}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              Slide {String(slide.pageNumber).padStart(2, '0')}
                            </span>
                          </div>

                          {!isCover && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleComplete(slide.id);
                              }}
                              aria-pressed={isDone}
                              className={`min-h-[34px] inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                                isDone
                                  ? 'bg-[#EAF5EF] text-[#1E7245]'
                                  : 'bg-[#F1F4F9] text-slate-600 hover:bg-[#E4EAF3] hover:text-[#12233F]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{isDone ? 'Done' : 'Mark'}</span>
                            </button>
                          )}
                        </div>

                        <div className="mt-3 space-y-1.5">
                          {showEn && (
                            <h3 className="text-base font-bold text-[#12233F] leading-snug">
                              {slide.titleEn}
                            </h3>
                          )}
                          {showTa && (
                            <p className="text-sm text-[#283548] font-tamil">
                              {slide.titleTa}
                            </p>
                          )}
                          {showSi && (
                            <p className="text-sm text-slate-600 font-sinhala">
                              {slide.titleSi}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#EEF1F6] flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="truncate">
                          {slide.keyScripture
                            ? slide.keyScripture.ref
                            : slide.prayer
                            ? slide.prayer.assuranceRef
                            : 'Genesis 1:1'}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0 text-[#1D5A9A] font-medium">
                          <Volume2 className="w-3.5 h-3.5" />
                          <span className="tabular-nums">
                            {slide.audioSegments.length}{' '}
                            {slide.audioSegments.length === 1 ? 'clip' : 'clips'}
                          </span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
