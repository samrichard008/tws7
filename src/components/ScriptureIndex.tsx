import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Search } from 'lucide-react';
import { LanguageMode, SALVATION_SLIDES } from '../data/salvationData';

interface ScriptureEntry {
  id: string;
  ref: string;
  slideIndex: number;
  slideBadge: string;
  slideTitle: string;
  accentHex: string;
  isKey: boolean;
  en: string;
  ta: string;
  si: string;
}

interface ScriptureIndexProps {
  languageMode: LanguageMode;
  onJumpToSlide: (slideIndex: number) => void;
}

export const ScriptureIndex: React.FC<ScriptureIndexProps> = ({
  languageMode,
  onJumpToSlide,
}) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'key'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const showEn = languageMode === 'all' || languageMode === 'en';
  const showTa = languageMode === 'all' || languageMode === 'ta';
  const showSi = languageMode === 'all' || languageMode === 'si';

  const entries = useMemo<ScriptureEntry[]>(() => {
    const list: ScriptureEntry[] = [];
    SALVATION_SLIDES.forEach((slide, idx) => {
      if (slide.keyScripture) {
        list.push({
          id: `key-${slide.id}`,
          ref: slide.keyScripture.ref,
          slideIndex: idx,
          slideBadge: slide.badge,
          slideTitle: slide.shortTitleEn,
          accentHex: slide.accentHex,
          isKey: true,
          en: slide.keyScripture.en,
          ta: slide.keyScripture.ta,
          si: slide.keyScripture.si,
        });
      }
      if (slide.points) {
        slide.points.forEach((pt) => {
          list.push({
            id: `pt-${pt.id}`,
            ref: pt.ref,
            slideIndex: idx,
            slideBadge: slide.badge,
            slideTitle: slide.shortTitleEn,
            accentHex: slide.accentHex,
            isKey: false,
            en: pt.en,
            ta: pt.ta,
            si: pt.si,
          });
        });
      }
    });
    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (filterType === 'key' && !item.isKey) return false;
      if (!q) return true;
      return (
        item.ref.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.ta.toLowerCase().includes(q) ||
        item.si.toLowerCase().includes(q) ||
        item.slideBadge.toLowerCase().includes(q)
      );
    });
  }, [entries, filterType, query]);

  const handleCopy = (item: ScriptureEntry) => {
    const text = `${item.ref}\n${item.en}\n${item.ta}\n${item.si}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section aria-label="Trilingual Scripture Reference Index" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E2DFD7]">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-bold text-[#142238]"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Trilingual Scripture Index
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Search all Bible references across English, Tamil, and Sinhala from the 10-point guide.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-initial">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search verse, topic, Tamil or Sinhala..."
              className="min-h-[46px] w-full md:w-72 rounded-full border border-[#DCE2EC] bg-white m3-card pl-10 pr-4 py-2 text-sm text-[#12233F] placeholder:text-slate-400 focus:outline-none focus:border-[#12233F]"
            />
          </div>

          <div className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-full bg-[#E5EBF4]">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`min-h-[40px] sm:min-h-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                filterType === 'all'
                  ? 'bg-white text-[#12233F] shadow-xs'
                  : 'text-slate-600 hover:text-[#12233F]'
              }`}
            >
              All Verses ({entries.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterType('key')}
              className={`min-h-[40px] sm:min-h-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                filterType === 'key'
                  ? 'bg-white text-[#12233F] shadow-xs'
                  : 'text-slate-600 hover:text-[#12233F]'
              }`}
            >
              Key Scriptures
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E2E7F0] m3-card p-10 text-center">
          <p className="text-sm text-slate-600">
            No scriptures matched "{query}". Try searching for "John", "Gen", "Rom", or clear the filter.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#E2E7F0] m3-card divide-y divide-[#EEF1F6] overflow-hidden">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-4 hover:bg-[#F7F9FC] transition-colors"
            >
              <div className="sm:w-40 shrink-0 flex items-center justify-between sm:block gap-2">
                <p
                  className="text-sm font-bold"
                  style={{ color: item.accentHex }}
                >
                  {item.ref}
                </p>
                <p className="text-xs text-slate-500">
                  {item.slideBadge} {item.isKey ? '· Key Scripture' : ''}
                </p>
              </div>

              <div className="flex-1 min-w-0 space-y-1.5">
                {showEn && (
                  <p className="text-[15px] font-semibold text-[#12233F]">
                    {item.en}
                  </p>
                )}
                {showTa && (
                  <p className="text-[15px] sm:text-sm text-[#283548] font-tamil">{item.ta}</p>
                )}
                {showSi && (
                  <p className="text-[15px] sm:text-sm text-slate-600 font-sinhala">{item.si}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-stretch sm:self-start pt-1 sm:pt-0">
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="min-h-[42px] sm:min-h-0 flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F1F4F9] px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#E4EAF3] whitespace-nowrap"
                >
                  {copiedId === item.id ? (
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
                <button
                  type="button"
                  onClick={() => onJumpToSlide(item.slideIndex)}
                  className="min-h-[42px] sm:min-h-0 flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full bg-[#12233F] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E365C] whitespace-nowrap"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
