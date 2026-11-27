import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Shield,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { LanguageMode, PHASE_MEDIA } from '../data/salvationData';
import { ResilientImage } from './ResilientImage';

interface ChurchPrayerSupportProps {
  languageMode: LanguageMode;
  onJumpToAcceptancePrayer: () => void;
}

type PrayerCategory =
  | 'salvation'
  | 'healing'
  | 'family'
  | 'peace'
  | 'guidance'
  | 'thanksgiving';

type PrayerStatus = 'submitted' | 'prayed' | 'answered';

interface PrayerRequestItem {
  id: string;
  name: string;
  isAnonymous: boolean;
  contact: string;
  preferredLang: 'English' | 'தமிழ்' | 'සිංහල';
  category: PrayerCategory;
  confidential: boolean;
  message: string;
  createdAt: string;
  status: PrayerStatus;
  amenCount: number;
}

interface ChurchProfile {
  churchName: string;
  pastorOrTeam: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  sundayService: string;
  prayerHours: string;
}

const STORAGE_KEY_REQUESTS = 'way_of_salvation_prayer_requests_v1';
const STORAGE_KEY_CHURCH = 'way_of_salvation_church_profile_v1';

const DEFAULT_CHURCH_PROFILE: ChurchProfile = {
  churchName: 'Local Fellowship & Discipleship Church',
  pastorOrTeam: 'Pastoral & Online Prayer Care Team',
  phone: '',
  whatsapp: '',
  email: '',
  address: 'Update with your local church address & meeting location',
  sundayService: 'Sundays · 9:00 AM (Trilingual Worship — EN / தமிழ் / සිංහල)',
  prayerHours: 'Daily Online Prayer Support · 6:00 AM – 10:00 PM',
};

const PRAYER_CATEGORIES: {
  id: PrayerCategory;
  en: string;
  ta: string;
  si: string;
}[] = [
  {
    id: 'salvation',
    en: 'New Believer / Salvation',
    ta: 'புதிய விசுவாசி / இரட்சிப்பு',
    si: 'නව ඇදහිලිවන්තයා / ගැලවීම',
  },
  {
    id: 'healing',
    en: 'Health & Healing',
    ta: 'சுகம் & ஆரோக்கியம்',
    si: 'සුවය සහ සෞඛ්‍යය',
  },
  {
    id: 'family',
    en: 'Family & Relationships',
    ta: 'குடும்பம் & உறவுகள்',
    si: 'පවුල සහ සබඳතා',
  },
  {
    id: 'peace',
    en: 'Peace & Comfort',
    ta: 'சமாதானம் & ஆறுதல்',
    si: 'සමාදානය සහ සැනසීම',
  },
  {
    id: 'guidance',
    en: 'Work & Guidance',
    ta: 'வேலை & வழிநடத்துதல்',
    si: 'රැකියාව සහ මගපෙන්වීම',
  },
  {
    id: 'thanksgiving',
    en: 'Praise & Thanksgiving',
    ta: 'துதி & நன்றி',
    si: 'ප්‍රශංසාව සහ ස්තුතිය',
  },
];

const GUIDED_PRAYER_PROMPTS: {
  id: string;
  ref: string;
  titleEn: string;
  titleTa: string;
  titleSi: string;
  promptEn: string;
  promptTa: string;
  promptSi: string;
}[] = [
  {
    id: 'comfort',
    ref: 'Matthew 11:28',
    titleEn: 'When Feeling Burdened',
    titleTa: 'மனப் பாரம் இருக்கும்போது',
    titleSi: 'මනසට බරක් දැනෙන විට',
    promptEn:
      'Lord Jesus, I bring every worry and heavy burden to You today. Fill my heart with Your calm peace and renew my strength.',
    promptTa:
      'ஆண்டவராகிய இயேசுவே, என் எல்லா கவலைகளையும் பாரங்களையும் இன்று உம்மிடம் ஒப்புக்கொடுக்கிறேன். என் இருதயத்தை உமது சமாதானத்தால் நிரப்பும்.',
    promptSi:
      'ස්වාමීනි යේසුස්වහන්ස, මගේ සියලු කනස්සල්ල හා බර අද ඔබ වෙත ගෙන එමි. මගේ හදවත ඔබගේ සමාදානයෙන් පුරවන්න.',
  },
  {
    id: 'healing',
    ref: 'Jeremiah 17:14',
    titleEn: 'Prayer for Healing',
    titleTa: 'சுகத்திற்கான ஜெபம்',
    titleSi: 'සුවය සඳහා යාච්ඤාව',
    promptEn:
      'Loving Father, stretch out Your healing hand over body and mind. Grant full recovery, comfort, and daily protection.',
    promptTa:
      'அன்புள்ள பிதாவே, சரீரத்திற்கும் மனதிற்கும் உமது சுகமளிக்கும் கரத்தை நீட்டி, பூரண ஆரோக்கியத்தையும் பாதுகாப்பையும் தாரும்.',
    promptSi:
      'ආදරණීය පියාණෙනි, ශරීරයටත් මනසටත් ඔබගේ සුව කරන හස්තය දිගු කර, සම්පූර්ණ සුවය සහ ආරක්ෂාව ලබා දෙන්න.',
  },
  {
    id: 'family',
    ref: 'Joshua 24:15',
    titleEn: 'Blessing for Family',
    titleTa: 'குடும்ப ஆசீர்வாத ஜெபம்',
    titleSi: 'පවුලේ ආශීර්වාද යාච්ඤාව',
    promptEn:
      'Lord, watch over our home and every family member. Unite us in love, guard our steps, and let Your presence dwell with us.',
    promptTa:
      'ஆண்டவரே, எங்கள் இல்லத்தையும் குடும்பத்தின் ஒவ்வொருவரையும் காத்தருளும். அன்பிலும் ஒற்றுமையிலும் எங்களை வழிநடத்தும்.',
    promptSi:
      'ස්වාමීනි, අපගේ නිවසත් පවුලේ සෑම කෙනෙකුමත් රැකබලා ගන්න. ප්‍රේමයෙන් හා සමගියෙන් අපව මගපෙන්වන්න.',
  },
];

function cleanDigits(input: string): string {
  return input.replace(/[^\d]/g, '');
}

export const ChurchPrayerSupport: React.FC<ChurchPrayerSupportProps> = ({
  languageMode,
  onJumpToAcceptancePrayer,
}) => {
  const showEn = languageMode === 'all' || languageMode === 'en';
  const showTa = languageMode === 'all' || languageMode === 'ta';
  const showSi = languageMode === 'all' || languageMode === 'si';

  const [activeView, setActiveView] = useState<'prayer' | 'church'>('prayer');

  // Church profile state (editable by church leader)
  const [churchProfile, setChurchProfile] = useState<ChurchProfile>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_CHURCH);
      return saved
        ? { ...DEFAULT_CHURCH_PROFILE, ...(JSON.parse(saved) as Partial<ChurchProfile>) }
        : DEFAULT_CHURCH_PROFILE;
    } catch {
      return DEFAULT_CHURCH_PROFILE;
    }
  });
  const [isEditingChurch, setIsEditingChurch] = useState(false);
  const [draftProfile, setDraftProfile] = useState<ChurchProfile>(churchProfile);

  // Prayer requests stored locally in browser
  const [requests, setRequests] = useState<PrayerRequestItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_REQUESTS);
      return saved ? (JSON.parse(saved) as PrayerRequestItem[]) : [];
    } catch {
      return [];
    }
  });

  // Form state
  const [name, setName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [contact, setContact] = useState('');
  const [preferredLang, setPreferredLang] = useState<'English' | 'தமிழ்' | 'සිංහල'>('தமிழ்');
  const [category, setCategory] = useState<PrayerCategory>('peace');
  const [confidential, setConfidential] = useState(true);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<PrayerRequestItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Church direct inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryTopic, setInquiryTopic] = useState('Visit Sunday Service');
  const [inquiryNote, setInquiryNote] = useState('');
  const [inquiryReadyText, setInquiryReadyText] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CHURCH, JSON.stringify(churchProfile));
    } catch {
      // ignore storage errors
    }
  }, [churchProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify(requests));
    } catch {
      // ignore storage errors
    }
  }, [requests]);

  const copyText = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const formatPrayerForSharing = (item: PrayerRequestItem): string => {
    const cat = PRAYER_CATEGORIES.find((c) => c.id === item.category);
    const sender = item.isAnonymous ? 'Anonymous' : item.name || 'Friend';
    const lines = [
      'Online Prayer Request — The Way of Salvation',
      `From: ${sender}`,
      `Category: ${cat ? `${cat.en} / ${cat.ta}` : item.category}`,
      `Preferred Language: ${item.preferredLang}`,
      `Privacy: ${item.confidential ? 'Pastoral Team Only (Confidential)' : 'Church Prayer Team'}`,
      item.contact ? `Contact: ${item.contact}` : null,
      '',
      `Prayer Request:\n${item.message}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const buildWhatsAppHref = (text: string): string => {
    const digits = cleanDigits(churchProfile.whatsapp || churchProfile.phone);
    const encoded = encodeURIComponent(text);
    return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  };

  const buildMailtoHref = (subject: string, body: string): string => {
    const recipient = churchProfile.email.trim();
    return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmitPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      setFormError('Please share your prayer need before submitting.');
      return;
    }
    setFormError(null);

    const newItem: PrayerRequestItem = {
      id: `pr-${Date.now()}`,
      name: isAnonymous ? 'Anonymous' : name.trim() || 'Friend',
      isAnonymous,
      contact: contact.trim(),
      preferredLang,
      category,
      confidential,
      message: trimmed,
      createdAt: new Date().toLocaleString(),
      status: 'submitted',
      amenCount: 1,
    };

    setRequests((prev) => [newItem, ...prev]);
    setLastSubmitted(newItem);
    setMessage('');
    setName('');
    setContact('');
  };

  const handleCycleStatus = (id: string) => {
    setRequests((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus: PrayerStatus =
          item.status === 'submitted'
            ? 'prayed'
            : item.status === 'prayed'
            ? 'answered'
            : 'submitted';
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleIncrementAmen = (id: string) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, amenCount: item.amenCount + 1 } : item
      )
    );
  };

  const handleDeleteRequest = (id: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    if (lastSubmitted?.id === id) {
      setLastSubmitted(null);
    }
  };

  const handleSaveChurchProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setChurchProfile(draftProfile);
    setIsEditingChurch(false);
  };

  const handlePrepareInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryNote.trim()) return;
    const text = [
      `Church Contact Message — ${churchProfile.churchName}`,
      `From: ${inquiryName.trim() || 'Visitor'}`,
      `Topic: ${inquiryTopic}`,
      '',
      inquiryNote.trim(),
    ].join('\n');
    setInquiryReadyText(text);
  };

  const hasPhone = Boolean(churchProfile.phone.trim());
  const hasWhatsapp = Boolean(cleanDigits(churchProfile.whatsapp || churchProfile.phone));
  const hasEmail = Boolean(churchProfile.email.trim());

  return (
    <section aria-label="Contact Church and Online Prayer Support" className="space-y-6">
      {/* Editorial Photographic Banner */}
      <div className="relative rounded-[28px] overflow-hidden bg-[#12233F] text-white m3-card">
        <ResilientImage
          src={PHASE_MEDIA.response.imageUrl}
          alt="Warm sunlit open church doorway welcoming visitors into peaceful fellowship"
          fallbackColor="#12233F"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E1D36]/92 via-[#12233F]/84 to-[#12233F]/65"
        />

        <div className="relative z-10 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F3D179]">
              Pastoral Care &amp; Fellowship
            </p>
            {showEn && (
              <h1
                className="text-2xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                Online Prayer Support &amp; Contact Church
              </h1>
            )}
            <div className="flex flex-col gap-0.5">
              {showTa && (
                <p className="text-base sm:text-lg font-semibold text-[#F5D684] font-tamil">
                  ஆன்லைன் ஜெப உதவி &amp; திருச்சபை தொடர்பு
                </p>
              )}
              {showSi && (
                <p className="text-sm sm:text-base font-medium text-slate-200 font-sinhala">
                  මාර්ගගත යාච්ඤා උපකාරය සහ සභාව සම්බන්ධ කර ගැනීම
                </p>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed pt-1">
              Share a confidential prayer need, pray through comforting scriptures, or connect directly with our church team for Bible study and fellowship.
            </p>
          </div>

          {/* Flutter Material 3 Segmented Mode Switch */}
          <div
            role="tablist"
            aria-label="Support section"
            className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'prayer'}
              onClick={() => setActiveView('prayer')}
              className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeView === 'prayer'
                  ? 'bg-white text-[#12233F] shadow-sm'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              Online Prayer Support
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'church'}
              onClick={() => setActiveView('church')}
              className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeView === 'church'
                  ? 'bg-white text-[#12233F] shadow-sm'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              Contact Church
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: ONLINE PRAYER SUPPORT */}
      {activeView === 'prayer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Columns: Prayer Request Form + Confirmation Share Panel */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-[28px] bg-white border border-[#E2E7F0] m3-card p-5 sm:p-6">
              <div className="pb-4 mb-5 border-b border-[#EEF1F6]">
                <h2
                  className="text-lg sm:text-xl font-bold text-[#12233F]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Submit a Prayer Request
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs sm:text-sm text-slate-600">
                  {showTa && <span className="font-tamil">உங்கள் ஜெப விண்ணப்பத்தைப் பகிரவும்</span>}
                  {showTa && showSi && <span aria-hidden="true">·</span>}
                  {showSi && <span className="font-sinhala">ඔබගේ යාච්ඤා ඉල්ලීම බෙදාගන්න</span>}
                </div>
              </div>

              <form onSubmit={handleSubmitPrayer} className="space-y-4">
                {/* Category Selection Chips */}
                <div>
                  <label className="block text-xs font-semibold text-[#12233F] mb-2">
                    Prayer Category {showTa ? '· ஜெப வகை' : ''}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PRAYER_CATEGORIES.map((cat) => {
                      const selected = category === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategory(cat.id)}
                          className={`min-h-[44px] rounded-2xl border px-3 py-2 text-left transition-all active:scale-[0.98] ${
                            selected
                              ? 'border-[#12233F] bg-[#12233F] text-white'
                              : 'border-[#DCE2EC] bg-[#F8FAFD] text-[#12233F] hover:border-[#12233F]/50'
                          }`}
                        >
                          <div className="text-xs font-semibold leading-tight">{cat.en}</div>
                          {showTa && (
                            <div
                              className={`text-[11px] font-tamil mt-0.5 leading-tight ${
                                selected ? 'text-[#F5D684]' : 'text-slate-600'
                              }`}
                            >
                              {cat.ta}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name + Anonymous Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="prayer-name"
                      className="block text-xs font-semibold text-[#12233F] mb-1.5"
                    >
                      Your Name {showTa ? '· பெயர்' : ''}
                    </label>
                    <input
                      id="prayer-name"
                      type="text"
                      disabled={isAnonymous}
                      value={isAnonymous ? 'Anonymous' : name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full min-h-[44px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#12233F] placeholder:text-slate-400 focus:bg-white focus:border-[#12233F] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prayer-contact"
                      className="block text-xs font-semibold text-[#12233F] mb-1.5"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="prayer-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="For pastoral follow-up"
                      className="w-full min-h-[44px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#12233F] placeholder:text-slate-400 focus:bg-white focus:border-[#12233F] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Preferred Language + Privacy Options */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-600 mr-1">Language:</span>
                    {(['English', 'தமிழ்', 'සිංහල'] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setPreferredLang(lang)}
                        className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          preferredLang === lang
                            ? 'bg-[#DCE6F5] text-[#12233F]'
                            : 'bg-[#F1F4F9] text-slate-600 hover:text-[#12233F]'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#12233F]"
                      />
                      <span>Keep anonymous</span>
                    </label>

                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={confidential}
                        onChange={(e) => setConfidential(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#12233F]"
                      />
                      <span className="inline-flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5 text-[#1D5A9A]" />
                        <span>Pastoral team only</span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Prayer Request Textarea */}
                <div>
                  <label
                    htmlFor="prayer-message"
                    className="block text-xs font-semibold text-[#12233F] mb-1.5"
                  >
                    How can we pray for you today? {showTa ? '· உங்களுக்காக எவ்வாறு ஜெபிக்கலாம்?' : ''}
                  </label>
                  <textarea
                    id="prayer-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Write your prayer request in English, Tamil (தமிழ்), or Sinhala (සිංහල)..."
                    className="w-full rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-4 py-3 text-sm text-[#12233F] placeholder:text-slate-400 focus:bg-white focus:border-[#12233F] focus:outline-none leading-relaxed"
                  />
                  {formError && (
                    <p className="mt-1.5 text-xs font-medium text-[#A62642]">{formError}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-slate-500">
                    Saved in your prayer journal with one-tap send to WhatsApp or Email.
                  </p>
                  <button
                    type="submit"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#12233F] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E365C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Save &amp; Prepare Request</span>
                  </button>
                </div>
              </form>

              {/* Post-Submission Instant Send Options */}
              {lastSubmitted && (
                <div className="mt-5 rounded-3xl bg-[#EAF5EF] border border-[#A5D3B8] p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#155734]">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Prayer request saved — send directly to our prayer team:</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLastSubmitted(null)}
                      aria-label="Dismiss confirmation"
                      className="text-slate-500 hover:text-[#12233F] p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppHref(formatPrayerForSharing(lastSubmitted))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-[#1E7245] px-4 py-2 text-xs font-semibold text-white hover:bg-[#175C37] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoHref(
                        'Online Prayer Request — The Way of Salvation',
                        formatPrayerForSharing(lastSubmitted)
                      )}
                      className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-white border border-[#B8D7C5] px-4 py-2 text-xs font-semibold text-[#12233F] hover:bg-[#F5FBF7] transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        copyText('last-sub', formatPrayerForSharing(lastSubmitted))
                      }
                      className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-white border border-[#B8D7C5] px-4 py-2 text-xs font-semibold text-[#12233F] hover:bg-[#F5FBF7] transition-colors whitespace-nowrap"
                    >
                      {copiedId === 'last-sub' ? (
                        <>
                          <Check className="w-4 h-4 text-[#1E7245]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Personal Prayer Journal / Submitted Requests List */}
            <div className="rounded-[28px] bg-white border border-[#E2E7F0] m3-card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#EEF1F6]">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#12233F]">
                    Prayer Journal &amp; Requests
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Track requests on this device, mark answered prayers, or forward to your church team.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#12233F] bg-[#EDF2F8] rounded-full px-3 py-1 tabular-nums shrink-0">
                  {requests.length} {requests.length === 1 ? 'request' : 'requests'}
                </span>
              </div>

              {requests.length === 0 ? (
                <div className="rounded-2xl bg-[#F6F8FC] border border-dashed border-[#CFD8E6] p-6 text-center space-y-1.5">
                  <p className="text-sm font-semibold text-[#12233F]">
                    No prayer requests saved yet
                  </p>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Use the form above to record a prayer request. You can keep track of prayers answered and share them anytime with your pastor or fellowship group.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {requests.map((item) => {
                    const cat = PRAYER_CATEGORIES.find((c) => c.id === item.category);
                    const statusLabel =
                      item.status === 'answered'
                        ? 'Answered'
                        : item.status === 'prayed'
                        ? 'Prayed For'
                        : 'Requested';
                    const statusStyle =
                      item.status === 'answered'
                        ? 'bg-[#EAF5EF] text-[#1E7245] border-[#B2DEC5]'
                        : item.status === 'prayed'
                        ? 'bg-[#E9F1FB] text-[#1D5A9A] border-[#BDD3EE]'
                        : 'bg-[#FBF4E4] text-[#8B6218] border-[#E7D3A4]';

                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-[#F8FAFD] border border-[#E6ECF5] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-[#12233F]">
                              {item.isAnonymous ? 'Anonymous' : item.name}
                            </span>
                            <span aria-hidden="true" className="text-slate-400">·</span>
                            <span className="font-medium text-slate-600">
                              {cat?.en ?? item.category}
                            </span>
                            <span aria-hidden="true" className="text-slate-400">·</span>
                            <span className="text-slate-500">{item.preferredLang}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCycleStatus(item.id)}
                            title="Tap to update prayer status"
                            className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${statusStyle}`}
                          >
                            {statusLabel}
                          </button>
                        </div>

                        <p className="text-sm text-[#1E293B] leading-relaxed whitespace-pre-line">
                          {item.message}
                        </p>

                        <div className="pt-2.5 border-t border-[#EAEFF6] flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-[11px] text-slate-500">{item.createdAt}</span>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleIncrementAmen(item.id)}
                              className="min-h-[34px] inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE2EC] px-3 py-1 text-xs font-semibold text-[#A62642] hover:bg-[#FAEBEE] transition-colors"
                            >
                              <Heart className="w-3.5 h-3.5" />
                              <span className="tabular-nums">Amen ({item.amenCount})</span>
                            </button>

                            <a
                              href={buildWhatsAppHref(formatPrayerForSharing(item))}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[34px] inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE2EC] px-3 py-1 text-xs font-semibold text-[#1E7245] hover:bg-[#EAF5EF] transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>WhatsApp</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => copyText(item.id, formatPrayerForSharing(item))}
                              className="min-h-[34px] inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE2EC] px-3 py-1 text-xs font-semibold text-slate-700 hover:text-[#12233F] transition-colors"
                            >
                              {copiedId === item.id ? (
                                <Check className="w-3.5 h-3.5 text-[#1E7245]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                              <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteRequest(item.id)}
                              aria-label="Delete prayer request"
                              className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-full bg-white border border-[#DCE2EC] text-slate-500 hover:text-[#A62642] hover:border-[#E4AEBB] transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Columns: Instant Guided Prayers & Acceptance Prayer Shortcut */}
          <div className="lg:col-span-5 space-y-5">
            {/* Quick Acceptance Prayer Callout */}
            <div className="rounded-[28px] bg-[#FBF4E4] border border-[#DFC793] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6114]">
                <Sparkles className="w-4 h-4" />
                <span>Ready to Receive Christ?</span>
              </div>
              <p className="text-sm font-semibold text-[#12233F] leading-snug">
                Follow the Point 9 Trilingual Acceptance Prayer together aloud and confirm your assurance of salvation.
              </p>
              {showTa && (
                <p className="text-xs text-[#3C3322] font-tamil">
                  இயேசு கிறிஸ்துவை உங்கள் சொந்த இரட்சகராக ஏற்றுக்கொள்ள 9-வது குறிப்பு ஜெபத்தைச் சேர்ந்து ஜெபியுங்கள்.
                </p>
              )}
              <button
                type="button"
                onClick={onJumpToAcceptancePrayer}
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#12233F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E365C] active:scale-[0.98] transition-all"
              >
                <span>Open Point 9 Acceptance Prayer</span>
              </button>
            </div>

            {/* Guided Short Prayers for Today */}
            <div className="rounded-[28px] bg-white border border-[#E2E7F0] m3-card p-5 space-y-4">
              <div className="pb-3 border-b border-[#EEF1F6]">
                <h2 className="text-base font-bold text-[#12233F]">
                  Guided Prayers for Right Now
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Read aloud or share with someone who needs encouragement today.
                </p>
              </div>

              <div className="space-y-3.5">
                {GUIDED_PRAYER_PROMPTS.map((card) => {
                  const combined = `${card.titleEn} (${card.ref})\n${card.promptEn}\n\n${card.promptTa}\n\n${card.promptSi}`;
                  return (
                    <div
                      key={card.id}
                      className="rounded-2xl bg-[#F8FAFD] border border-[#E7ECF5] p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-[#12233F]">{card.titleEn}</h3>
                          <span className="text-[11px] font-semibold text-[#1D5A9A]">
                            {card.ref}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(`guide-${card.id}`, combined)}
                          className="min-h-[34px] inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE2EC] px-3 py-1 text-xs font-semibold text-slate-700 hover:text-[#12233F]"
                        >
                          {copiedId === `guide-${card.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1E7245]" />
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

                      {showEn && (
                        <p className="text-xs sm:text-[13px] text-[#1E293B] leading-relaxed">
                          {card.promptEn}
                        </p>
                      )}
                      {showTa && (
                        <p className="text-xs sm:text-[13px] text-[#283548] font-tamil">
                          {card.promptTa}
                        </p>
                      )}
                      {showSi && (
                        <p className="text-xs sm:text-[13px] text-slate-600 font-sinhala">
                          {card.promptSi}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONTACT CHURCH */}
      {activeView === 'church' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 6 Columns: Church Contact Directory & Editable Ministry Info */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[28px] bg-white border border-[#E2E7F0] m3-card p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#EEF1F6]">
                <div>
                  <h2
                    className="text-lg sm:text-xl font-bold text-[#12233F]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {churchProfile.churchName}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    {churchProfile.pastorOrTeam}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDraftProfile(churchProfile);
                    setIsEditingChurch((v) => !v);
                  }}
                  className="min-h-[38px] inline-flex items-center gap-1.5 rounded-full bg-[#EDF2F8] px-3.5 py-1.5 text-xs font-semibold text-[#12233F] hover:bg-[#DFE8F5] transition-colors whitespace-nowrap shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditingChurch ? 'Cancel' : 'Edit Church Details'}</span>
                </button>
              </div>

              {isEditingChurch ? (
                <form onSubmit={handleSaveChurchProfile} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#12233F] mb-1">
                      Church / Ministry Name
                    </label>
                    <input
                      type="text"
                      value={draftProfile.churchName}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, churchName: e.target.value }))
                      }
                      className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#12233F] mb-1">
                      Pastor / Care Team Label
                    </label>
                    <input
                      type="text"
                      value={draftProfile.pastorOrTeam}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, pastorOrTeam: e.target.value }))
                      }
                      className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#12233F] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={draftProfile.phone}
                        onChange={(e) =>
                          setDraftProfile((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+94 77 000 0000"
                        className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#12233F] mb-1">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        value={draftProfile.whatsapp}
                        onChange={(e) =>
                          setDraftProfile((p) => ({ ...p, whatsapp: e.target.value }))
                        }
                        placeholder="+94 77 000 0000"
                        className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#12233F] mb-1">
                      Church Email Address
                    </label>
                    <input
                      type="email"
                      value={draftProfile.email}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="prayer@yourchurch.org"
                      className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#12233F] mb-1">
                      Church Address
                    </label>
                    <input
                      type="text"
                      value={draftProfile.address}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, address: e.target.value }))
                      }
                      className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#12233F] mb-1">
                        Worship Service Times
                      </label>
                      <input
                        type="text"
                        value={draftProfile.sundayService}
                        onChange={(e) =>
                          setDraftProfile((p) => ({ ...p, sundayService: e.target.value }))
                        }
                        className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#12233F] mb-1">
                        Prayer Line Hours
                      </label>
                      <input
                        type="text"
                        value={draftProfile.prayerHours}
                        onChange={(e) =>
                          setDraftProfile((p) => ({ ...p, prayerHours: e.target.value }))
                        }
                        className="w-full min-h-[42px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-3.5 py-2 text-sm text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsEditingChurch(false)}
                      className="min-h-[42px] rounded-full border border-[#DCE2EC] px-4 py-2 text-xs font-semibold text-slate-600 hover:text-[#12233F]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="min-h-[42px] rounded-full bg-[#12233F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E365C]"
                    >
                      Save Church Info
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  {/* Direct Quick-Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <a
                      href={hasPhone ? `tel:${churchProfile.phone}` : undefined}
                      onClick={(e) => {
                        if (!hasPhone) {
                          e.preventDefault();
                          setDraftProfile(churchProfile);
                          setIsEditingChurch(true);
                        }
                      }}
                      className="min-h-[48px] rounded-2xl bg-[#EEF3FA] hover:bg-[#E1EBF8] border border-[#D4E0F0] px-4 py-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#12233F] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#1D5A9A]" />
                      <span>{hasPhone ? 'Call Church' : 'Add Phone'}</span>
                    </a>

                    <a
                      href={
                        hasWhatsapp
                          ? buildWhatsAppHref(
                              `Hello ${churchProfile.churchName}, I would like to connect for prayer and fellowship.`
                            )
                          : undefined
                      }
                      target={hasWhatsapp ? '_blank' : undefined}
                      rel={hasWhatsapp ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!hasWhatsapp) {
                          e.preventDefault();
                          setDraftProfile(churchProfile);
                          setIsEditingChurch(true);
                        }
                      }}
                      className="min-h-[48px] rounded-2xl bg-[#EAF5EF] hover:bg-[#DCF0E4] border border-[#B9DFCA] px-4 py-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#155734] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#1E7245]" />
                      <span>{hasWhatsapp ? 'WhatsApp' : 'Add WhatsApp'}</span>
                    </a>

                    <a
                      href={
                        hasEmail
                          ? buildMailtoHref(
                              `Hello ${churchProfile.churchName}`,
                              'Hello, I would like to connect with the church team.'
                            )
                          : undefined
                      }
                      onClick={(e) => {
                        if (!hasEmail) {
                          e.preventDefault();
                          setDraftProfile(churchProfile);
                          setIsEditingChurch(true);
                        }
                      }}
                      className="min-h-[48px] rounded-2xl bg-[#FBF4E4] hover:bg-[#F6EBD1] border border-[#E5D09D] px-4 py-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#6E4D12] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#A6741D]" />
                      <span>{hasEmail ? 'Email Us' : 'Add Email'}</span>
                    </a>
                  </div>

                  {/* Structured Contact Rows */}
                  <div className="space-y-3 pt-1">
                    <div className="rounded-2xl bg-[#F8FAFD] border border-[#E8EDF5] p-3.5 flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#1D5A9A] mt-0.5 shrink-0" />
                      <div className="min-w-0 text-xs sm:text-sm">
                        <div className="font-semibold text-[#12233F]">Service &amp; Prayer Hours</div>
                        <p className="text-slate-600 mt-0.5">{churchProfile.sundayService}</p>
                        <p className="text-slate-600 mt-0.5">{churchProfile.prayerHours}</p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#F8FAFD] border border-[#E8EDF5] p-3.5 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#A62642] mt-0.5 shrink-0" />
                      <div className="min-w-0 text-xs sm:text-sm">
                        <div className="font-semibold text-[#12233F]">Location</div>
                        <p className="text-slate-600 mt-0.5">{churchProfile.address}</p>
                      </div>
                    </div>

                    {(hasPhone || hasWhatsapp || hasEmail) && (
                      <div className="rounded-2xl bg-[#F8FAFD] border border-[#E8EDF5] p-3.5 space-y-1.5 text-xs sm:text-sm">
                        {hasPhone && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-500">Phone</span>
                            <span className="font-mono font-semibold text-[#12233F]">
                              {churchProfile.phone}
                            </span>
                          </div>
                        )}
                        {hasWhatsapp && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-500">WhatsApp</span>
                            <span className="font-mono font-semibold text-[#12233F]">
                              {churchProfile.whatsapp || churchProfile.phone}
                            </span>
                          </div>
                        )}
                        {hasEmail && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-500">Email</span>
                            <span className="font-medium text-[#12233F] truncate">
                              {churchProfile.email}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right 6 Columns: Direct Church Message Composer */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-white border border-[#E2E7F0] m3-card p-5 sm:p-6">
              <div className="pb-4 mb-5 border-b border-[#EEF1F6]">
                <h2
                  className="text-lg sm:text-xl font-bold text-[#12233F]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Message the Church Team
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Ask about Bible study, baptism, home visits, or Sunday worship in English, Tamil, or Sinhala.
                </p>
              </div>

              <form onSubmit={handlePrepareInquiry} className="space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#12233F] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full min-h-[44px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#12233F] placeholder:text-slate-400 focus:bg-white focus:border-[#12233F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-semibold text-[#12233F] mb-1.5"
                  >
                    How can our church help?
                  </label>
                  <select
                    id="inquiry-topic"
                    value={inquiryTopic}
                    onChange={(e) => setInquiryTopic(e.target.value)}
                    className="w-full min-h-[44px] rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-4 py-2.5 text-sm font-medium text-[#12233F] focus:bg-white focus:border-[#12233F] focus:outline-none"
                  >
                    <option value="Visit Sunday Service">Visit Sunday Worship Service</option>
                    <option value="New Believer Follow-Up">New Believer Follow-Up &amp; Discipleship</option>
                    <option value="Online Bible Study">Join Online Bible Study (EN / தமிழ் / සිංහල)</option>
                    <option value="Speak with a Pastor">Speak with a Pastor / Counselor</option>
                    <option value="Home Visit & Prayer">Request Home Visit &amp; Family Prayer</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-note"
                    className="block text-xs font-semibold text-[#12233F] mb-1.5"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={4}
                    value={inquiryNote}
                    onChange={(e) => setInquiryNote(e.target.value)}
                    placeholder="Write your question or preferred time to connect..."
                    className="w-full rounded-2xl border border-[#DCE2EC] bg-[#F8FAFD] px-4 py-3 text-sm text-[#12233F] placeholder:text-slate-400 focus:bg-white focus:border-[#12233F] focus:outline-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#12233F] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E365C] active:scale-[0.98] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Prepare Church Message</span>
                </button>
              </form>

              {inquiryReadyText && (
                <div className="mt-5 rounded-3xl bg-[#EEF4FC] border border-[#C3D5EE] p-4 space-y-3">
                  <p className="text-xs font-bold text-[#12233F]">
                    Message ready — choose how to send it:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppHref(inquiryReadyText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[#1E7245] px-4 py-2 text-xs font-semibold text-white hover:bg-[#175C37] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoHref(
                        `${inquiryTopic} — ${churchProfile.churchName}`,
                        inquiryReadyText
                      )}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-white border border-[#C3D5EE] px-4 py-2 text-xs font-semibold text-[#12233F] hover:bg-[#F6F9FE] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText('inquiry-copy', inquiryReadyText)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-white border border-[#C3D5EE] px-4 py-2 text-xs font-semibold text-[#12233F] hover:bg-[#F6F9FE] transition-colors"
                    >
                      {copiedId === 'inquiry-copy' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1E7245]" />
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
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
