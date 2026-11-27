import coverHeroImg from '../assets/images/hero_way_of_salvation_1795763096748.jpg';
import phaseCreationImg from '../assets/images/phase_creation_eden_1795763100541.jpg';
import phaseProblemImg from '../assets/images/phase_problem_chasm_1795763099056.jpg';
import phaseSolutionImg from '../assets/images/phase_solution_cross_1795763098778.jpg';
import phaseResponseImg from '../assets/images/phase_response_newlife_1795763100807.jpg';

export type LanguageMode = 'all' | 'en' | 'ta' | 'si';

export type PhaseId = 'foundation' | 'problem' | 'solution' | 'response';

export interface AudioSegment {
  id: string;
  labelEn: string;
  labelTa: string;
  startSec: number;
  endSec: number;
}

export interface TeachingPoint {
  id: string;
  ref: string;
  en: string;
  ta: string;
  si: string;
  audioSegmentId?: string;
}

export interface KeyScripture {
  ref: string;
  en: string;
  ta: string;
  si: string;
}

export interface PrayerSection {
  assuranceRef: string;
  questionEn: string;
  answerEn: string;
  questionTa: string;
  answerTa: string;
  questionSi: string;
  answerSi: string;
  prayerEn: string;
  prayerTa: string;
  prayerSi: string;
}

export interface SalvationSlide {
  id: string;
  pageNumber: number;
  badge: string;
  phase: PhaseId;
  accentHex: string;
  accentSoftHex: string;
  accentBorderHex: string;
  titleEn: string;
  titleTa: string;
  titleSi: string;
  shortTitleEn: string;
  keyScripture?: KeyScripture;
  points?: TeachingPoint[];
  prayer?: PrayerSection;
  audioSegments: AudioSegment[];
}

function resolvePublicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
}

export const AUDIO_FILE_URL = resolvePublicAsset('assets/aistudio/news_01_5758edfa.mp3');
export const PDF_FILE_URL = resolvePublicAsset(
  'assets/aistudio/The_Way_of_Salvation_Complete_Trilingual_Master_cfa06312.pdf'
);

export const COVER_HERO_IMAGE = coverHeroImg;
export const COVER_HERO_ALT =
  'Golden sunrise breaking over misty mountain peaks illuminating a peaceful path forward';

export interface PhaseInfo {
  id: PhaseId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  slides: number[];
  firstSlideIndex: number;
  accentHex: string;
  imageUrl: string;
  imageAlt: string;
  captionEn: string;
  captionTa: string;
}

export const PHASES: PhaseInfo[] = [
  {
    id: 'foundation',
    number: '01',
    title: '01. Creation & Original Design',
    shortTitle: 'Creation & Design',
    subtitle: 'God the Creator, His image in humanity, and the Eden covenant',
    slides: [1, 2, 3, 4],
    firstSlideIndex: 1,
    accentHex: '#1D5A9A',
    imageUrl: phaseCreationImg,
    imageAlt:
      'Sunlit lush garden valley with blossoming fruit trees, clear stream, and birds soaring in morning light',
    captionEn: 'Every creature thrives in its God-designed home — humanity was made to walk with God.',
    captionTa: 'ஒவ்வொரு சிருஷ்டியும் தேவன் நியமித்த சூழலில் வாழும் — மனிதன் தேவனோடு வாழப் படைக்கப்பட்டான்.',
  },
  {
    id: 'problem',
    number: '02',
    title: '02. The Fundamental Problem',
    shortTitle: 'The Separation',
    subtitle: 'Deception, separation from God, spiritual bondage, and limits of human effort',
    slides: [5, 6, 7, 8, 9],
    firstSlideIndex: 4,
    accentHex: '#C25124',
    imageUrl: phaseProblemImg,
    imageAlt:
      'Deep misty canyon chasm dividing two rocky cliffs under twilight clouds with distant warm light beyond',
    captionEn: 'Sin broke fellowship with God, leaving a chasm no human effort can cross.',
    captionTa: 'பாவம் தேவனோடு உள்ள உறவை முறித்தது; மனித முயற்சியால் கடக்க முடியாத பிரிவு ஏற்பட்டது.',
  },
  {
    id: 'solution',
    number: '03',
    title: '03. God’s Method in Christ',
    shortTitle: 'The Cross & Christ',
    subtitle: 'The promised Savior, cross, resurrection, and three anointed roles',
    slides: [10, 11, 12, 13],
    firstSlideIndex: 9,
    accentHex: '#A62642',
    imageUrl: phaseSolutionImg,
    imageAlt:
      'Weathered wooden cross standing on a quiet hilltop silhouetted against a radiant golden sunrise',
    captionEn: 'In love, God sent Jesus Christ — True King, Priest, and Prophet — to finish the work on the cross.',
    captionTa: 'தேவன் தமது அன்பினால் இயேசு கிறிஸ்துவை அனுப்பி சிலுவையில் இரட்சிப்பை நிறைவேற்றினார்.',
  },
  {
    id: 'response',
    number: '04',
    title: '04. Receiving Salvation & New Life',
    shortTitle: 'Faith & New Life',
    subtitle: 'Faith, acceptance prayer, assurance, and the seven blessings of a child of God',
    slides: [14, 15, 16],
    firstSlideIndex: 13,
    accentHex: '#1E7245',
    imageUrl: phaseResponseImg,
    imageAlt:
      'Warm sunlit open wooden doorway opening out onto a peaceful blooming green meadow',
    captionEn: 'By receiving Christ in faith, we step through the open door into assurance and seven lasting blessings.',
    captionTa: 'விசுவாசத்தோடு கிறிஸ்துவை ஏற்றுக்கொள்ளும்போது தேவனுடைய பிள்ளையாக புதுவாழ்வும் 7 ஆசீர்வாதங்களும் கிடைக்கும்.',
  },
];

export const PHASE_MEDIA: Record<PhaseId, PhaseInfo> = PHASES.reduce(
  (acc, phase) => {
    acc[phase.id] = phase;
    return acc;
  },
  {} as Record<PhaseId, PhaseInfo>
);

export const SALVATION_SLIDES: SalvationSlide[] = [
  {
    id: 'cover',
    pageNumber: 1,
    badge: 'COVER',
    phase: 'foundation',
    accentHex: '#B8862B',
    accentSoftHex: '#F9F3E3',
    accentBorderHex: '#D8B36A',
    titleEn: 'The Way of Salvation',
    titleTa: 'இரட்சிப்பின் வழி',
    titleSi: 'ගැලවීමේ මාර්ගය',
    shortTitleEn: 'The Way of Salvation',
    keyScripture: {
      ref: 'Genesis 1:1',
      en: 'In the beginning God created the heavens and the earth.',
      ta: 'ஆதியிலே தேவன் வானத்தையும் பூமியையும் சிருஷ்டித்தார்.',
      si: 'පටන්ගැන්මේදී දෙවියන්වහන්සේ අහසත් පොළොවත් මැවූසේක.',
    },
    audioSegments: [
      {
        id: 'cover-intro',
        labelEn: 'Introduction — God the Creator (Gen 1:1)',
        labelTa: 'முன்னுரை — இரட்சிப்பின் வழி (ஆதி 1:1)',
        startSec: 1186,
        endSec: 1207,
      },
    ],
  },
  {
    id: 'foundation',
    pageNumber: 2,
    badge: 'FOUNDATION',
    phase: 'foundation',
    accentHex: '#1D5A9A',
    accentSoftHex: '#EAF2FA',
    accentBorderHex: '#93B7DF',
    titleEn: 'God the Creator & The Principle of Creation',
    titleTa: 'சிருஷ்டிகராகிய தேவன் & சிருஷ்டிப்பின் கோட்பாடு',
    titleSi: 'මැවුම්කාර දෙවියන්වහන්සේ සහ මැවීමේ මූලධර්මය',
    shortTitleEn: 'Principle of Creation',
    keyScripture: {
      ref: 'Genesis 1:1 & 2:7',
      en: 'God formed man from the dust and breathed life into him.',
      ta: 'தேவன் மனுஷனை உருவாக்கி ஜீவசுவாசத்தை ஊதினார்.',
      si: 'දෙවියන්වහන්සේ මනුෂ්‍යයා සාදා ජීවන හුස්ම හෙළූසේක.',
    },
    points: [
      {
        id: 'f-1',
        ref: 'Gen 1:1',
        en: '1) God created nature & all things — Know God through creation',
        ta: 'தேவன் இயற்கையையும் சகலத்தையும் படைத்தார் (ஆதி 1:1)',
        si: 'දෙවියන්වහන්සේ ස්වභාවධර්මය සහ සියල්ල මැවූසේක (උත් 1:1)',
        audioSegmentId: 'f-intro',
      },
      {
        id: 'f-2',
        ref: 'Gen 1:20',
        en: '2) Birds in the sky — Given wings to fly freely & joyfully',
        ta: 'பறவைகளுக்கு சிறகுகள் — வானத்தில் பறந்து மகிழ (ஆதி 1:20)',
        si: 'කුරුල්ලන්ට පියාපත් — අහසේ පියාසර කර සතුටුවීමට (උත් 1:20)',
        audioSegmentId: 'f-principle',
      },
      {
        id: 'f-3',
        ref: 'Gen 1:11',
        en: '3) Trees in the soil — Roots connect them to earth to live & bear fruit',
        ta: 'மரங்களுக்கு வேர்கள் — மண்ணோடு இணைந்து வாழ (ஆதி 1:11)',
        si: 'ගස්වලට මුල් — පොළොව සමඟ බැඳී ජීවත් වීමට (උත් 1:11)',
        audioSegmentId: 'f-principle',
      },
      {
        id: 'f-4',
        ref: 'Gen 1:20-21',
        en: '4) Fish in water — They need water to live',
        ta: 'மீன்களுக்கு தண்ணீர் — தண்ணீரின்றி வாழ முடியாது (ஆதி 1:20)',
        si: 'මාළුන්ට ජලය — ජලය නොමැතිව ජීවත් විය නොහැක (උත් 1:20)',
        audioSegmentId: 'f-principle',
      },
      {
        id: 'f-5',
        ref: 'Gen 2:7',
        en: '5) Humanity — Given life and made for fellowship with God',
        ta: 'மனிதனுக்கு ஜீவசுவாசம் — தேவனோடு இணைந்து வாழ (ஆதி 2:7)',
        si: 'මනුෂ්‍යයාට ජීවන හුස්ම — දෙවියන්වහන්සේ සමඟ ජීවත් වීමට (උත් 2:7)',
        audioSegmentId: 'f-principle',
      },
    ],
    audioSegments: [
      {
        id: 'f-principle',
        labelEn: 'The Principle of Creation — Fish, Trees, Birds & Man',
        labelTa: 'சிருஷ்டிப்பின் கோட்பாடு — மீன், மரம், பறவை, மனிதன்',
        startSec: 972,
        endSec: 1019,
      },
      {
        id: 'f-intro',
        labelEn: 'God Created Nature (Gen 1:1)',
        labelTa: 'இயற்கையைப் படைத்த தேவன் (ஆதி 1:1)',
        startSec: 1186,
        endSec: 1207,
      },
    ],
  },
  {
    id: 'point-1a',
    pageNumber: 3,
    badge: 'POINT 1A',
    phase: 'foundation',
    accentHex: '#A62642',
    accentSoftHex: '#FAEBEE',
    accentBorderHex: '#DC97A6',
    titleEn: "1. Original Man — 3 Blessings of God's Image",
    titleTa: '1. ஆதி மனிதன் — தேவ சாயலின் 3 ஆசீர்வாதங்கள்',
    titleSi: '1. මුල් මනුෂ්‍යයා — දේව ස්වරූපයේ ආශීර්වාද 3',
    shortTitleEn: "Original Man: God's Image",
    keyScripture: {
      ref: 'Genesis 1:27-28',
      en: 'God created mankind in His own image and blessed them.',
      ta: 'தேவன் தம்முடைய சாயலாக மனுஷனைச் சிருஷ்டித்து ஆசீர்வதித்தார்.',
      si: 'දෙවියන්වහන්සේ තම ස්වරූපයෙන් මනුෂ්‍යයා මවා ආශීර්වාද කළසේක.',
    },
    points: [
      {
        id: '1a-0',
        ref: 'Gen 1:27',
        en: "Created in God's image — Distinct from other creatures",
        ta: 'தேவ சாயலில் சிருஷ்டிக்கப்பட்டான் — மற்ற சிருஷ்டிகளிலிருந்து வேறுபட்டவன்',
        si: 'දෙවියන්වහන්සේගේ ස්වරූපයෙන් මවන ලදී — අනෙක් මැවිලිවලින් වෙනස්ය',
        audioSegmentId: '1a-distinct',
      },
      {
        id: '1a-1',
        ref: 'John 4:24',
        en: '1) Spirit to worship God — The privilege of knowing and worshipping God',
        ta: '1) ஆவி — தேவனை அறிந்து ஆராதிக்கும் சிலாக்கியம்',
        si: '1) ආත්මය — දෙවියන්වහන්සේ දැනගෙන නමස්කාර කිරීමේ වරප්‍රසාදය',
        audioSegmentId: '1a-image',
      },
      {
        id: '1a-2',
        ref: 'Gen 1:26-28',
        en: '2) Ability to create & innovate — Wisdom to build and steward creation',
        ta: '2) உருவாக்கும் திறன் — புதிய காரியங்களைப் படைக்கும் ஞானம்',
        si: '2) නිර්මාණ හැකියාව — අලුත් දේ නිර්මාණය කිරීමේ ප්‍රඥාව',
        audioSegmentId: '1a-image',
      },
      {
        id: '1a-3',
        ref: 'Gen 2:16-17',
        en: '3) Gift of words — Communicating and making responsible choices',
        ta: '3) வார்த்தையின் வரம் — தொடர்புகொண்டு தீர்மானிக்கும் திறன்',
        si: '3) වචනයේ දීමනාව — සන්නිවේදනය හා වගකීමෙන් තීරණ ගැනීම',
        audioSegmentId: '1a-image',
      },
    ],
    audioSegments: [
      {
        id: '1a-image',
        labelEn: "3 Blessings of God's Image (Gen 1:27)",
        labelTa: 'தேவ சாயலின் 3 ஆசீர்வாதங்கள் (ஆதி 1:27)',
        startSec: 1126,
        endSec: 1185,
      },
      {
        id: '1a-distinct',
        labelEn: 'Humanity Distinct from Animals',
        labelTa: 'மனிதனுக்கும் மிருகங்களுக்கும் உள்ள வித்தியாசம்',
        startSec: 917,
        endSec: 971,
      },
    ],
  },
  {
    id: 'point-1b',
    pageNumber: 4,
    badge: 'POINT 1B',
    phase: 'foundation',
    accentHex: '#A62642',
    accentSoftHex: '#FAEBEE',
    accentBorderHex: '#DC97A6',
    titleEn: '1. Original Man — Happiness & The Eden Covenant',
    titleTa: '1. ஆதி மனிதன் — மகிழ்ச்சியும் ஏதேன் உடன்படிக்கையும்',
    titleSi: '1. මුල් මනුෂ්‍යයා — සතුට සහ ඒදන් ගිවිසුම',
    shortTitleEn: 'Happiness & Eden Covenant',
    keyScripture: {
      ref: 'Genesis 2:17',
      en: 'God warned that eating from the forbidden tree would bring death.',
      ta: 'அதை நீ புசிக்கும் நாளில் சாகவே சாவாய்.',
      si: 'එයින් කන දවසේදී නුඹ සැබවින්ම නසින්නෙහිය.',
    },
    points: [
      {
        id: '1b-1',
        ref: 'Gen 1:28',
        en: '1) Blessing to rule creation — Stewardship over living creatures',
        ta: '1) ஆளுகையின் ஆசீர்வாதம் — சிருஷ்டிகளைப் பொறுப்புடன் ஆளுதல்',
        si: '1) පාලනයේ ආශීර්වාදය — මැවිල්ල වගකීමෙන් රැකබලා ගැනීම',
        audioSegmentId: '1b-covenant',
      },
      {
        id: '1b-2',
        ref: 'Gen 2:7-8',
        en: "2) Happiness with God — Joy and peace in God's presence",
        ta: '2) தேவனோடு மகிழ்ச்சி — தேவனுடைய பிரசன்னத்தில் சந்தோஷம்',
        si: '2) දෙවියන්වහන්සේ සමඟ සතුට — උන්වහන්සේගේ අභිමුඛයේ ප්‍රීතිය',
        audioSegmentId: '1b-covenant',
      },
      {
        id: '1b-3',
        ref: 'Gen 2:16',
        en: '3) Covenant of the Word — Freedom to eat from every tree in Eden',
        ta: '3) வார்த்தையின் உடன்படிக்கை — தோட்டத்தின் கனிகளைப் புசிக்கலாம்',
        si: '3) වචනයේ ගිවිසුම — උයනේ ගස්වල පල කෑමට නිදහස',
        audioSegmentId: '1b-covenant',
      },
      {
        id: '1b-4',
        ref: 'Gen 2:17',
        en: '4) Warning — Do not eat from the tree of the knowledge of good and evil',
        ta: '4) எச்சரிக்கை — நன்மை தீமை அறியத்தக்க விருட்சத்தின் கனியைப் புசிக்கவேண்டாம்',
        si: '4) අනතුරු ඇඟවීම — යහපත හා නපුර දැනගැනීමේ ගසෙන් නොකන්න',
        audioSegmentId: '1b-covenant',
      },
    ],
    audioSegments: [
      {
        id: '1b-covenant',
        labelEn: 'The Eden Covenant of the Word (Gen 2:17)',
        labelTa: 'ஏதேன் வார்த்தையின் உடன்படிக்கை (ஆதி 2:17)',
        startSec: 1095,
        endSec: 1125,
      },
    ],
  },
  {
    id: 'point-2a',
    pageNumber: 5,
    badge: 'POINT 2A',
    phase: 'problem',
    accentHex: '#C25124',
    accentSoftHex: '#FBF0EB',
    accentBorderHex: '#E5A88D',
    titleEn: "2. Fundamental Problems — Satan's Fall & Deception",
    titleTa: '2. அடிப்படைப் பிரச்சினைகள் — சாத்தானின் வீழ்ச்சியும் வஞ்சனையும்',
    titleSi: '2. මූලික ගැටලු — සාතන්ගේ වැටීම සහ රැවටීම',
    shortTitleEn: "Satan's Fall & Deception",
    keyScripture: {
      ref: 'Genesis 3:4-5',
      en: "The serpent deceived the woman by contradicting God's Word.",
      ta: 'சர்ப்பம் ஸ்திரீயை நோக்கி: நீங்கள் சாகவே சாவதில்லை என்று வஞ்சித்தது.',
      si: 'සර්පයා ස්ත්‍රියව රවටමින් දේව වචනයට විරුද්ධව කතා කළේය.',
    },
    points: [
      {
        id: '2a-1',
        ref: 'Isa 14:12-15',
        en: "1) Satan's pride — A biblical passage traditionally associated with a fall through pride",
        ta: '1) சாத்தானின் பெருமை — தேவனுக்கு எதிரான அகந்தை',
        si: '1) සාතන්ගේ උඩඟුකම — දෙවියන්වහන්සේට විරුද්ධ අහංකාරය',
        audioSegmentId: '2a-fall',
      },
      {
        id: '2a-2',
        ref: 'Gen 3:1-3',
        en: "2) Twisting God's Word — Planting doubt in Eden",
        ta: '2) வார்த்தையைத் திரித்தல் — ஏதேன் தோட்டத்தில் சந்தேகத்தை விதைத்தல்',
        si: '2) දේව වචනය විකෘති කිරීම — ඒදන් උයනේ සැකය ඇති කිරීම',
        audioSegmentId: '2a-deception',
      },
      {
        id: '2a-3',
        ref: 'Gen 3:4-5',
        en: "3) Satan's lie — Contradicting God's warning with false promises",
        ta: '3) சாத்தானின் பொய் — தேவனுடைய எச்சரிக்கைக்கு முரணான வாக்குறுதி',
        si: '3) සාතන්ගේ බොරුව — දෙවියන්වහන්සේගේ අනතුරු ඇඟවීමට විරුද්ධ පොරොන්දුව',
        audioSegmentId: '2a-deception',
      },
      {
        id: '2a-4',
        ref: 'Rev 12:9',
        en: '4) Ancient serpent — The deceiver of the whole world',
        ta: '4) பழைய பாம்பு — உலகமனைத்தையும் மோசம்போக்குகிறவன்',
        si: '4) පුරාණ සර්පයා — මුළු ලෝකයම රවටන්නා',
        audioSegmentId: '2a-fall',
      },
    ],
    audioSegments: [
      {
        id: '2a-fall',
        labelEn: "Who is Satan? Satan's Fall Through Pride",
        labelTa: 'சாத்தான் யார்? அகந்தையால் வீழ்ச்சி',
        startSec: 1020,
        endSec: 1057,
      },
      {
        id: '2a-deception',
        labelEn: 'Deception & Lies in the Garden of Eden',
        labelTa: 'ஏதேன் தோட்டத்தில் பிசாசின் வஞ்சனை',
        startSec: 1058,
        endSec: 1094,
      },
    ],
  },
  {
    id: 'point-2b',
    pageNumber: 6,
    badge: 'POINT 2B',
    phase: 'problem',
    accentHex: '#C25124',
    accentSoftHex: '#FBF0EB',
    accentBorderHex: '#E5A88D',
    titleEn: '2. Fundamental Problems — Sin & Separation from God',
    titleTa: '2. அடிப்படைப் பிரச்சினைகள் — பாவமும் தேவனை விட்டுப் பிரிதலும்',
    titleSi: '2. මූලික ගැටලු — පාපය සහ දෙවියන්වහන්සේගෙන් වෙන් වීම',
    shortTitleEn: 'Sin & Separation',
    keyScripture: {
      ref: 'Romans 3:23',
      en: 'All have sinned and fall short of the glory of God.',
      ta: 'எல்லாரும் பாவஞ்செய்து, தேவமகிமையற்றவர்களானார்கள்.',
      si: 'සියල්ලෝම පව් කොට දෙවියන්වහන්සේගේ මහිමයෙන් හීනව සිටිති.',
    },
    points: [
      {
        id: '2b-1',
        ref: 'Gen 3:1-5',
        en: "1) Deceived — Believing the lie instead of God's Word",
        ta: '1) வஞ்சிக்கப்பட்டான் — தேவ வார்த்தையை விட பொய்யை நம்பினான்',
        si: '1) රවටනු ලැබීය — දේව වචනයට වඩා බොරුව විශ්වාස කළේය',
        audioSegmentId: '2b-sep',
      },
      {
        id: '2b-2',
        ref: 'Gen 3:6',
        en: '2) Committed sin — Disobeying God and eating the forbidden fruit',
        ta: '2) பாவம் செய்தான் — தேவனுக்குக் கீழ்ப்படியாமல் கனியைப் புசித்தான்',
        si: '2) පාපය කළේය — දෙවියන්වහන්සේට අකීකරු වී තහනම් ගෙඩිය කෑවේය',
        audioSegmentId: '2b-sep',
      },
      {
        id: '2b-3',
        ref: 'Gen 3:7-10',
        en: '3) Separated from God — Shame, fear and hiding',
        ta: '3) தேவனை விட்டுப் பிரிந்தான் — வெட்கம், பயம், ஒளிந்துகொள்ளுதல்',
        si: '3) දෙවියන්වහන්සේගෙන් වෙන් විය — ලැජ්ජාව, බිය සහ සැඟවීම',
        audioSegmentId: '2b-sep',
      },
      {
        id: '2b-4',
        ref: 'Rom 3:23',
        en: "4) Universal problem — All have sinned and fall short of God's glory",
        ta: '4) மனிதகுலத்தின் மூலப் பிரச்சினை — எல்லாரும் பாவஞ்செய்தார்கள்',
        si: '4) මනුෂ්‍ය වර්ගයාගේ ගැටලුව — සියල්ලෝම පව් කළෝය',
        audioSegmentId: '2b-sep',
      },
    ],
    audioSegments: [
      {
        id: '2b-sep',
        labelEn: 'Sin & Separation from God (Gen 3:7-10)',
        labelTa: 'பாவமும் தேவனை விட்டுப் பிரிதலும் (ஆதி 3:7-10)',
        startSec: 883,
        endSec: 916,
      },
    ],
  },
  {
    id: 'point-3a',
    pageNumber: 7,
    badge: 'POINT 3A',
    phase: 'problem',
    accentHex: '#12716D',
    accentSoftHex: '#E9F4F3',
    accentBorderHex: '#84BEBB',
    titleEn: '3. State of Non-Believer — Spiritual, Idol & Mental Problems',
    titleTa: '3. அவிசுவாசியின் நிலை — ஆவி, விக்கிரக & மனப் பிரச்சினைகள்',
    titleSi: '3. නොඇදහිලිවන්තයාගේ තත්ත්වය — ආත්මික, රූප වන්දනා සහ මානසික ගැටලු',
    shortTitleEn: 'Spiritual, Idol & Mental',
    keyScripture: {
      ref: 'Matthew 11:28',
      en: 'Come to me, all you who are weary and burdened, and I will give you rest.',
      ta: 'வருத்தப்பட்டுப் பாரஞ்சுமக்கிறவர்களே! நீங்கள் எல்லாரும் என்னிடத்தில் வாருங்கள்.',
      si: 'වෙහෙස වී බර උසුලන සියල්ලෙනි, මා වෙතට එන්න, මම නුඹලාට සහනය දෙමි.',
    },
    points: [
      {
        id: '3a-1',
        ref: 'John 8:44',
        en: '1) Spiritual problem — The Gospel describes bondage to sin and darkness',
        ta: '1) ஆவிக்குரிய பிரச்சினை — பாவத்திற்கும் இருளுக்கும் அடிமை நிலை',
        si: '1) ආත්මික ගැටලුව — පාපයට සහ අන්ධකාරයට බැඳී සිටීම',
        audioSegmentId: '3a-spiritual',
      },
      {
        id: '3a-2',
        ref: 'Eph 2:2-3',
        en: '2) Idolatry & false worship — Superstition and practices that replace God',
        ta: '2) விக்கிரக ஆராதனை — தேவனை மாற்றும் மூடநம்பிக்கைகள்',
        si: '2) රූප වන්දනාව — දෙවියන්වහන්සේ වෙනුවට මිථ්‍යා විශ්වාස',
        audioSegmentId: '3a-spiritual',
      },
      {
        id: '3a-3',
        ref: 'Matt 11:28',
        en: '3) Burdens of the mind — Fear, anxiety and weariness; Christ offers rest',
        ta: '3) மனப் பாரங்கள் — பயம், கவலை, சோர்வு; கிறிஸ்து இளைப்பாறுதல் தருகிறார்',
        si: '3) මානසික බර — බිය, කාංසාව සහ වෙහෙස; ක්‍රිස්තුස් සහනය දෙයි',
        audioSegmentId: '3a-mental',
      },
      {
        id: '3a-4',
        ref: 'Isa 48:22',
        en: '4) No true peace — The need for lasting peace with God',
        ta: '4) உண்மையான சமாதானமின்மை — தேவனோடு நிலையான சமாதானம் தேவை',
        si: '4) සැබෑ සමාදානය නැත — දෙවියන්වහන්සේ සමඟ ස්ථිර සමාදානය අවශ්‍යය',
        audioSegmentId: '3a-mental',
      },
    ],
    audioSegments: [
      {
        id: '3a-spiritual',
        labelEn: 'Spiritual Bondage & Idolatry (John 8:44, Eph 2:2-3)',
        labelTa: 'ஆவிக்குரிய பிரச்சினை & விக்கிரக ஆராதனை',
        startSec: 733,
        endSec: 823,
      },
      {
        id: '3a-mental',
        labelEn: 'Mental Burdens & Rest in Christ (Matt 11:28)',
        labelTa: 'மனப் பிரச்சினைகள் & இளைப்பாறுதல் (மத் 11:28)',
        startSec: 669,
        endSec: 732,
      },
    ],
  },
  {
    id: 'point-3b',
    pageNumber: 8,
    badge: 'POINT 3B',
    phase: 'problem',
    accentHex: '#12716D',
    accentSoftHex: '#E9F4F3',
    accentBorderHex: '#84BEBB',
    titleEn: '3. State of Non-Believer — Physical, Afterlife & Descendants',
    titleTa: '3. அவிசுவாசியின் நிலை — சரீரம், மரணத்திற்குப் பின் & சந்ததி',
    titleSi: '3. නොඇදහිලිවන්තයාගේ තත්ත්වය — ශාරීරික, මරණින් පසු සහ පරම්පරා ගැටලු',
    shortTitleEn: 'Physical, Afterlife & Legacy',
    keyScripture: {
      ref: 'Hebrews 9:27',
      en: 'People are destined to die once, and after that to face judgment.',
      ta: 'ஒரேதரம் மரிப்பதும், பின்பு நியாயத்தீர்ப்படைவதும் நியமிக்கப்பட்டிருக்கிறது.',
      si: 'මනුෂ්‍යයන්ට එක් වරක් මරණයත්, ඉන්පසු විනිශ්චයත් නියමව තිබේ.',
    },
    points: [
      {
        id: '3b-1',
        ref: 'Acts 8:4-8',
        en: '4) Physical suffering — The passage describes healing and deliverance',
        ta: '4) சரீரப் பாடுகள் — குணமாக்குதலும் விடுதலையும்',
        si: '4) ශාරීරික දුක් — සුව කිරීම සහ නිදහස් කිරීම',
        audioSegmentId: '3b-physical',
      },
      {
        id: '3b-2',
        ref: 'Heb 9:27',
        en: '5) Afterlife — Death followed by judgment',
        ta: '5) மரணத்திற்குப் பின் — மரணமும் நியாயத்தீர்ப்பும்',
        si: '5) මරණින් පසු — මරණය සහ විනිශ්චය',
        audioSegmentId: '3b-afterlife',
      },
      {
        id: '3b-3',
        ref: 'Exo 20:4-5',
        en: '6) Generational consequences — Scripture warns about the effects of idolatry',
        ta: '6) தலைமுறை விளைவுகள் — விக்கிரக ஆராதனையின் விளைவுகள்',
        si: '6) පරම්පරාගත ප්‍රතිඵල — රූප වන්දනාවේ ප්‍රතිඵල ගැන අනතුරු ඇඟවීම',
        audioSegmentId: '3b-generational',
      },
      {
        id: '3b-4',
        ref: '1 Cor 10:20',
        en: 'Root issue — Idolatry is incompatible with worship of God',
        ta: 'மூல காரணம் — விக்கிரக ஆராதனை தேவனை ஆராதிப்பதற்கு முரணானது',
        si: 'මූලික ගැටලුව — රූප වන්දනාව දෙවියන්වහන්සේට කරන නමස්කාරයට විරුද්ධය',
        audioSegmentId: '3b-generational',
      },
    ],
    audioSegments: [
      {
        id: '3b-physical',
        labelEn: 'Physical Suffering & Healing (Acts 8:4-8)',
        labelTa: 'சரீரப் பிரச்சினைகள் & சுகம் (அப் 8:4-8)',
        startSec: 588,
        endSec: 628,
      },
      {
        id: '3b-afterlife',
        labelEn: 'Afterlife & Eternity (Heb 9:27, Luke 16)',
        labelTa: 'எதிர்காலம் & மரணத்திற்குப் பின்',
        startSec: 514,
        endSec: 587,
      },
      {
        id: '3b-generational',
        labelEn: 'Generational Consequences (Exo 20:4-5)',
        labelTa: 'தலைமுறை பிரச்சினைகள் (யாத் 20:4-5)',
        startSec: 480,
        endSec: 513,
      },
    ],
  },
  {
    id: 'point-4',
    pageNumber: 9,
    badge: 'POINT 4',
    phase: 'problem',
    accentHex: '#2E568E',
    accentSoftHex: '#ECF1F8',
    accentBorderHex: '#95AECB',
    titleEn: '4. Why Human Efforts Cannot Solve These Problems',
    titleTa: '4. மனித முயற்சிகளால் ஏன் இரட்சிக்க முடியாது?',
    titleSi: '4. මිනිස් උත්සාහයන්ගෙන් ගැලවීම ලැබිය නොහැකි ඇයි?',
    shortTitleEn: 'Limits of Human Effort',
    keyScripture: {
      ref: 'Acts 4:12',
      en: 'Salvation is found in no one else under heaven.',
      ta: 'அவராலேயன்றி வேறொருவராலும் இரட்சிப்பு இல்லை.',
      si: 'උන්වහන්සේ තුළින් මිස වෙන කිසිවෙකු තුළින් ගැලවීමක් නැත.',
    },
    points: [
      {
        id: '4-0',
        ref: 'Gen 3:7',
        en: 'Fig leaves cannot cover sin — Human self-effort is insufficient',
        ta: 'அத்திமர இலைகள் — பாவத்தை மறைக்க மனித முயற்சி போதாது',
        si: 'අත්තික්කා කොළ — පාපය වසාගැනීමට මිනිස් උත්සාහය ප්‍රමාණවත් නැත',
        audioSegmentId: '4-efforts',
      },
      {
        id: '4-1',
        ref: 'Acts 4:12',
        en: '1) Religion — Salvation is found in Jesus Christ alone',
        ta: '1) இரட்சிப்பு — இயேசு கிறிஸ்துவின் நாமத்தினாலேயே இரட்சிப்பு',
        si: '1) ගැලවීම — යේසුස් ක්‍රිස්තුස්වහන්සේගේ නාමයෙන් පමණි',
        audioSegmentId: '4-efforts',
      },
      {
        id: '4-2',
        ref: 'Isa 64:6',
        en: '2) Good deeds — Human righteousness cannot erase sin',
        ta: '2) நற்கிரியைகள் — மனித நீதி பாவத்தை நீக்க முடியாது',
        si: '2) යහපත් ක්‍රියා — මිනිස් ධර්මිෂ්ඨකමට පාපය මකා දැමිය නොහැක',
        audioSegmentId: '4-efforts',
      },
      {
        id: '4-3',
        ref: 'Col 2:8',
        en: '3) Philosophy & knowledge — Human tradition cannot save',
        ta: '3) தத்துவஞானம் — மனித மரபுகள் இரட்சிக்க முடியாது',
        si: '3) දර්ශනවාදය — මිනිස් සම්ප්‍රදායන්ට ගැලවීම දිය නොහැක',
        audioSegmentId: '4-efforts',
      },
    ],
    audioSegments: [
      {
        id: '4-efforts',
        labelEn: 'Why Religion, Good Deeds & Philosophy Cannot Save',
        labelTa: 'மனித முயற்சிகளால் ஏன் இரட்சிக்க முடியாது?',
        startSec: 416,
        endSec: 479,
      },
    ],
  },
  {
    id: 'point-5a',
    pageNumber: 10,
    badge: 'POINT 5A',
    phase: 'solution',
    accentHex: '#A62642',
    accentSoftHex: '#FAEBEE',
    accentBorderHex: '#DC97A6',
    titleEn: "5. God's Method — Promise, Savior & Cross",
    titleTa: '5. தேவனுடைய வழிமுறை — வாக்குத்தத்தம், இரட்சகர் & சிலுவை',
    titleSi: '5. දෙවියන්වහන්සේගේ ක්‍රමය — පොරොන්දුව, ගැලවුම්කරු සහ කුරුසිය',
    shortTitleEn: 'Promise, Savior & Cross',
    keyScripture: {
      ref: 'John 19:30',
      en: 'On the cross Jesus declared: It is finished.',
      ta: 'சிலுவையில் இயேசு: முடிந்தது என்று சொன்னார்.',
      si: 'කුරුසියේදී යේසුස්වහන්සේ: සම්පූර්ණ වියයි වදාළසේක.',
    },
    points: [
      {
        id: '5a-0',
        ref: 'Gen 3:15',
        en: "Promise of the woman's offspring — Christian interpretation points to Christ's victory",
        ta: 'ஸ்திரீயின் வித்து — கிறிஸ்துவின் வெற்றியைச் சுட்டும் வாக்குத்தத்தம்',
        si: 'ස්ත්‍රියගේ වංශය — ක්‍රිස්තුස්වහන්සේගේ ජයග්‍රහණය පෙන්වන පොරොන්දුව',
        audioSegmentId: '5a-promise',
      },
      {
        id: '5a-1',
        ref: 'John 3:16',
        en: '1) Savior — God loved the world and sent His Son',
        ta: '1) இரட்சகர் — தேவன் உலகத்தில் அன்புகூர்ந்து தமது குமாரனைத் தந்தார்',
        si: '1) ගැලවුම්කරු — දෙවියන්වහන්සේ ලෝකයට ප්‍රේම කර තම පුත්‍රයාණන් දුන්සේක',
        audioSegmentId: '5a-promise',
      },
      {
        id: '5a-2',
        ref: 'Matt 1:21',
        en: '2) Jesus — He will save His people from their sins',
        ta: '2) இயேசு — தமது ஜனங்களின் பாவங்களை நீக்கி இரட்சிப்பார்',
        si: '2) යේසුස් — තම සෙනඟ ඔවුන්ගේ පව්වලින් ගලවනසේක',
        audioSegmentId: '5a-promise',
      },
      {
        id: '5a-3',
        ref: 'John 19:30',
        en: '3) Cross — Jesus completed His saving work',
        ta: '3) சிலுவை — இயேசு இரட்சிப்பின் கிரியையை நிறைவேற்றினார்',
        si: '3) කුරුසිය — යේසුස්වහන්සේ ගැලවීමේ කාර්යය සම්පූර්ණ කළසේක',
        audioSegmentId: '5a-cross',
      },
    ],
    audioSegments: [
      {
        id: '5a-promise',
        labelEn: 'Promise of Woman’s Offspring & Savior (Gen 3:15, John 3:16)',
        labelTa: 'ஸ்திரீயின் வித்து & இரட்சகர் வாக்குத்தத்தம்',
        startSec: 824,
        endSec: 882,
      },
      {
        id: '5a-cross',
        labelEn: 'The Cross — Completed Saving Work (John 19:30)',
        labelTa: 'சிலுவை மரணம் (யோவான் 19:30)',
        startSec: 395,
        endSec: 415,
      },
    ],
  },
  {
    id: 'point-5b',
    pageNumber: 11,
    badge: 'POINT 5B',
    phase: 'solution',
    accentHex: '#A62642',
    accentSoftHex: '#FAEBEE',
    accentBorderHex: '#DC97A6',
    titleEn: "5. God's Method — Resurrection, Christ & Second Coming",
    titleTa: '5. தேவனுடைய வழிமுறை — உயிர்த்தெழுதல், கிறிஸ்து & இரண்டாம் வருகை',
    titleSi: '5. දෙවියන්වහන්සේගේ ක්‍රමය — උත්ථානය, ක්‍රිස්තුස් සහ දෙවන පැමිණීම',
    shortTitleEn: 'Resurrection & Return',
    keyScripture: {
      ref: 'Matthew 16:16',
      en: 'You are the Messiah, the Son of the living God.',
      ta: 'நீர் ஜீவனுள்ள தேவனுடைய குமாரனாகிய கிறிஸ்து.',
      si: 'ඔබ ජීවමාන දෙවියන්වහන්සේගේ පුත්‍ර වූ ක්‍රිස්තුස්වහන්සේය.',
    },
    points: [
      {
        id: '5b-1',
        ref: '1 Cor 15:3-4',
        en: '4) Resurrection — Christ rose from the dead on the third day',
        ta: '4) உயிர்த்தெழுதல் — மூன்றாம் நாளில் உயிர்த்தெழுந்தார்',
        si: '4) උත්ථානය — තුන්වන දින මළවුන්ගෙන් උත්ථාන වූසේක',
        audioSegmentId: '5b-res',
      },
      {
        id: '5b-2',
        ref: 'Matt 16:16',
        en: '5) Christ — The Son of the living God',
        ta: '5) கிறிஸ்து — ஜீவனுள்ள தேவனுடைய குமாரன்',
        si: '5) ක්‍රිස්තුස් — ජීවමාන දෙවියන්වහන්සේගේ පුත්‍රයා',
        audioSegmentId: '5b-christ',
      },
      {
        id: '5b-3',
        ref: 'Acts 1:9-10',
        en: '6) Ascension — Taken up into heaven before His disciples',
        ta: '6) பரமேறுதல் — சீஷர்கள் முன்னிலையில் பரலோகத்திற்கு எடுத்துக்கொள்ளப்பட்டார்',
        si: '6) ස්වර්ගාරෝහණය — ගෝලයන් ඉදිරියේ ස්වර්ගයට ඔසවා ගනු ලැබූසේක',
        audioSegmentId: '5b-asc',
      },
      {
        id: '5b-4',
        ref: 'Rev 22:20',
        en: '7) Second Coming — Christ promises to come again',
        ta: '7) இரண்டாம் வருகை — கிறிஸ்து மீண்டும் வருவதாக வாக்குத்தத்தம் செய்தார்',
        si: '7) දෙවන පැමිණීම — ක්‍රිස්තුස්වහන්සේ නැවත පැමිණෙන බව පොරොන්දු වූසේක',
        audioSegmentId: '5b-return',
      },
    ],
    audioSegments: [
      {
        id: '5b-res',
        labelEn: 'Resurrection on the Third Day (1 Cor 15:3-4)',
        labelTa: 'உயிர்த்தெழுதல் (1 கொரி 15:3-4)',
        startSec: 380,
        endSec: 394,
      },
      {
        id: '5b-christ',
        labelEn: 'Christ — The Anointed Son of God (Matt 16:16)',
        labelTa: 'கிறிஸ்து — அபிஷேகம் பண்ணப்பட்டவர் (மத் 16:16)',
        startSec: 336,
        endSec: 379,
      },
      {
        id: '5b-asc',
        labelEn: 'Ascension into Heaven (Acts 1:9-10)',
        labelTa: 'விண்ணேற்றம் / பரமேறுதல் (அப் 1:9-10)',
        startSec: 322,
        endSec: 335,
      },
      {
        id: '5b-return',
        labelEn: 'Second Coming Promise (Rev 22:20)',
        labelTa: 'இரண்டாம் வருகை (வெளி 22:20)',
        startSec: 310,
        endSec: 321,
      },
    ],
  },
  {
    id: 'point-6',
    pageNumber: 12,
    badge: 'POINT 6',
    phase: 'solution',
    accentHex: '#1E7245',
    accentSoftHex: '#EAF5EF',
    accentBorderHex: '#8CC4A5',
    titleEn: '6. The 3 Anointed Roles of Christ',
    titleTa: '6. கிறிஸ்துவின் மூன்று பதவிகள் (ஊழியங்கள்)',
    titleSi: '6. ක්‍රිස්තුස්වහන්සේගේ අභිෂේක ලත් තනතුරු 3',
    shortTitleEn: '3 Anointed Roles of Christ',
    keyScripture: {
      ref: 'John 14:6',
      en: 'Jesus is the way, the truth and the life.',
      ta: 'நானே வழியும் சத்தியமும் ஜீவனுமாயிருக்கிறேன்.',
      si: 'මම මාර්ගයද සත්‍යයද ජීවනයද වෙමි.',
    },
    points: [
      {
        id: '6-1',
        ref: 'Heb 2:14-15',
        en: '1) True King — Christ defeats the devil and the power of death',
        ta: '1) மெய்யான ராஜா — பிசாசையும் மரணத்தின் வல்லமையையும் வென்றார்',
        si: '1) සැබෑ රජු — යක්ෂයා සහ මරණයේ බලය පරාජය කළසේක',
        audioSegmentId: '6-king',
      },
      {
        id: '6-2',
        ref: 'Heb 9:11-12',
        en: '2) True Priest — Christ offered His own blood once for all',
        ta: '2) மெய்யான ஆசாரியர் — தமது சொந்த இரத்தத்தை ஒரேதரம் செலுத்தினார்',
        si: '2) සැබෑ පූජකයා — තමන්ගේම රුධිරය එක් වරක් පූජා කළසේක',
        audioSegmentId: '6-priest',
      },
      {
        id: '6-3',
        ref: 'Heb 10:19-20',
        en: '3) True Prophet — Christ opened a new and living way to God',
        ta: '3) மெய்யான தீர்க்கதரிசி — தேவனிடத்திற்குச் செல்லும் புதிய வழியைத் திறந்தார்',
        si: '3) සැබෑ අනාගතවක්තෘ — දෙවියන්වහන්සේ වෙත නව ජීවමාන මාර්ගය විවෘත කළසේක',
        audioSegmentId: '6-prophet',
      },
    ],
    audioSegments: [
      {
        id: '6-king',
        labelEn: '1) True King — Defeats Satan & Death (Heb 2:14-15)',
        labelTa: '1) பரிபூரண ராஜா (எபி 2:14-16)',
        startSec: 290,
        endSec: 309,
      },
      {
        id: '6-priest',
        labelEn: '2) True Priest — Eternal Sacrifice (Heb 9:11-12)',
        labelTa: '2) பிரதான ஆசாரியன் (எபி 9:11-12)',
        startSec: 269,
        endSec: 289,
      },
      {
        id: '6-prophet',
        labelEn: '3) True Prophet — New Way to God (Heb 10:19-20)',
        labelTa: '3) தீர்க்கதரிசி (எபி 10:19-20)',
        startSec: 257,
        endSec: 268,
      },
    ],
  },
  {
    id: 'point-7',
    pageNumber: 13,
    badge: 'POINT 7',
    phase: 'solution',
    accentHex: '#6B2D8C',
    accentSoftHex: '#F3ECF7',
    accentBorderHex: '#B691CB',
    titleEn: '7. Christ: The Complete Solution to All Problems',
    titleTa: '7. எல்லாப் பிரச்சினைகளுக்கும் பரிபூரண தீர்வு',
    titleSi: '7. සියලු ගැටලුවලට පරිපූර්ණ විසඳුම',
    shortTitleEn: 'Complete Solution in Christ',
    keyScripture: {
      ref: 'Romans 8:2',
      en: 'Through Christ Jesus the Spirit of life has set you free from sin and death.',
      ta: 'கிறிஸ்து இயேசுவினாலே ஜீவனுடைய ஆவியின் பிரமாணம் என்னை விடுதலையாக்கிற்றே.',
      si: 'ක්‍රිස්තුස් යේසුස්වහන්සේ තුළ ජීවනය දෙන ආත්මයාණන්ගේ නීතිය මා නිදහස් කළේය.',
    },
    points: [
      {
        id: '7-1',
        ref: '1 John 3:8',
        en: "1) Victory over Satan — Christ came to destroy the devil's work",
        ta: '1) சாத்தானின் மேல் வெற்றி — பிசாசின் கிரியைகளை அழிக்க வந்தார்',
        si: '1) සාතන් කෙරෙහි ජය — යක්ෂයාගේ ක්‍රියා විනාශ කිරීමට පැමිණිසේක',
        audioSegmentId: '7-solution',
      },
      {
        id: '7-2',
        ref: 'Rom 8:2',
        en: '2) Freedom from sin & death — The Spirit of life sets believers free',
        ta: '2) பாவம் மற்றும் மரணத்திலிருந்து விடுதலை — ஜீவ ஆவியின் பிரமாணம்',
        si: '2) පාපයෙන් සහ මරණයෙන් නිදහස — ජීවන ආත්මයාණන් නිදහස් කරයි',
        audioSegmentId: '7-solution',
      },
      {
        id: '7-3',
        ref: 'John 14:6',
        en: '3) Way to the Father — Christ restores our relationship with God',
        ta: '3) பிதாவைச் சந்திக்கும் வழி — கிறிஸ்து தேவனோடு உறவை மீட்டார்',
        si: '3) පියාණන් වෙත මාර්ගය — ක්‍රිස්තුස් දෙවියන්වහන්සේ සමඟ සම්බන්ධතාවය නැවත පිහිටුවයි',
        audioSegmentId: '7-solution',
      },
    ],
    audioSegments: [
      {
        id: '7-solution',
        labelEn: 'Christ Solves All 3 Fundamental Problems',
        labelTa: 'எல்லாப் பிரச்சினைகளுக்கும் பரிபூரண தீர்வு',
        startSec: 200,
        endSec: 256,
      },
    ],
  },
  {
    id: 'point-8',
    pageNumber: 14,
    badge: 'POINT 8',
    phase: 'response',
    accentHex: '#1B62A6',
    accentSoftHex: '#EAF2FA',
    accentBorderHex: '#8FB7DF',
    titleEn: '8. How to Receive Salvation?',
    titleTa: '8. இரட்சிப்பைப் பெற்றுக்கொள்வது எப்படி?',
    titleSi: '8. ගැලවීම ලබා ගන්නේ කෙසේද?',
    shortTitleEn: 'How to Receive Salvation',
    keyScripture: {
      ref: 'Romans 10:9-10',
      en: 'Believe in your heart and confess with your mouth that Jesus is Lord.',
      ta: 'இயேசுவை வாயினால் அறிக்கையிட்டு இருதயத்திலே விசுவாசித்தால் இரட்சிக்கப்படுவாய்.',
      si: 'යේසුස්වහන්සේ ස්වාමීන්වහන්සේ යයි මුඛයෙන් ප්‍රකාශ කර හදවතින් විශ්වාස කරන්න.',
    },
    points: [
      {
        id: '8-1',
        ref: 'John 1:12',
        en: '1) Receive Jesus Christ by faith and become a child of God',
        ta: '1) இயேசு கிறிஸ்துவை விசுவாசத்தால் ஏற்றுக்கொண்டு தேவபிள்ளையாகுதல்',
        si: '1) යේසුස් ක්‍රිස්තුස්වහන්සේව විශ්වාසයෙන් පිළිගෙන දෙවියන්වහන්සේගේ දරුවෙකු වීම',
        audioSegmentId: '8-confess',
      },
      {
        id: '8-2',
        ref: 'Rom 10:9-10',
        en: '2) Believe in your heart and confess with your mouth',
        ta: '2) இருதயத்தில் விசுவாசித்து வாயினால் அறிக்கையிடுதல்',
        si: '2) හදවතින් විශ්වාස කර මුඛයෙන් ප්‍රකාශ කිරීම',
        audioSegmentId: '8-confess',
      },
      {
        id: '8-3',
        ref: 'Rev 3:20',
        en: '3) Open the door of your heart to Christ',
        ta: '3) இருதயத்தின் கதவை கிறிஸ்துவுக்குத் திறத்தல்',
        si: '3) ක්‍රිස්තුස්වහන්සේට හදවතේ දොර විවෘත කිරීම',
        audioSegmentId: '8-door',
      },
      {
        id: '8-4',
        ref: 'Prov 27:1',
        en: '4) Decide today — do not presume upon tomorrow',
        ta: '4) இன்றே தீர்மானி — நாளையைப் பற்றி பெருமைபாராட்டாதே',
        si: '4) අදම තීරණය කරන්න — හෙට ගැන පාරට්ටු නොකරන්න',
        audioSegmentId: '8-today',
      },
    ],
    audioSegments: [
      {
        id: '8-confess',
        labelEn: 'Believe & Confess with Your Mouth (Rom 10:9-10)',
        labelTa: 'வாயால் ஒப்புக்கொள்ளுதல் (ரோமர் 10:9-10)',
        startSec: 173,
        endSec: 199,
      },
      {
        id: '8-door',
        labelEn: 'Open the Door of Your Heart (Rev 3:20)',
        labelTa: 'இருதயத்தின் கதவைத் திறத்தல் (வெளி 3:20)',
        startSec: 159,
        endSec: 172,
      },
      {
        id: '8-today',
        labelEn: 'Decide Today — Now! (Prov 27:1)',
        labelTa: 'இப்பொழுதே ஏற்றுக்கொள்ளுங்கள் (நீதி 27:1)',
        startSec: 147,
        endSec: 158,
      },
    ],
  },
  {
    id: 'point-9',
    pageNumber: 15,
    badge: 'POINT 9',
    phase: 'response',
    accentHex: '#A62642',
    accentSoftHex: '#FAEBEE',
    accentBorderHex: '#DC97A6',
    titleEn: '9. Acceptance Prayer & Assurance Question',
    titleTa: '9. ஏற்றுக்கொள்ளும் ஜெபம் & நிச்சயக் கேள்வி',
    titleSi: '9. පිළිගැනීමේ යාච්ඤාව සහ ස්ථිර කිරීමේ ප්‍රශ්නය',
    shortTitleEn: 'Acceptance Prayer',
    prayer: {
      assuranceRef: 'Rev 3:20',
      questionEn: 'Where is Jesus Christ now?',
      answerEn: 'In my heart!',
      questionTa: 'இப்பொழுது இயேசு எங்கே?',
      answerTa: 'என் இருதயத்தில்!',
      questionSi: 'දැන් යේසුස්වහන්සේ කොහේද?',
      answerSi: 'මාගේ හදවත තුළ!',
      prayerEn:
        'Dear God, I am a sinner. I have lived in my own ways and have been separated from You. Now I open the door of my heart and believe that Jesus Christ died on the cross and rose again. I believe that He forgives my sins and opens the way to God. I receive Jesus Christ as my Lord and Savior. Please fill me with Your Holy Spirit, make me Your child, and guide me in truth. In the name of Jesus Christ I pray, Amen.',
      prayerTa:
        'அன்புள்ள தேவனே, நான் ஒரு பாவி. என் சொந்த வழிகளில் வாழ்ந்து உம்மை விட்டுப் பிரிந்தேன். இப்பொழுது என் இருதயத்தின் கதவைத் திறந்து, இயேசு கிறிஸ்து சிலுவையில் மரித்து உயிர்த்தெழுந்தார் என்று விசுவாசிக்கிறேன். அவர் என் பாவங்களை மன்னித்து தேவனிடத்தில் சேரும் வழியைத் திறக்கிறார் என்று நம்புகிறேன். இயேசு கிறிஸ்துவை என் ஆண்டவராகவும் இரட்சகராகவும் ஏற்றுக்கொள்கிறேன். பரிசுத்த ஆவியால் என்னை நிரப்பி, உமது பிள்ளையாக்கி, சத்தியத்தில் வழிநடத்தும். இயேசு கிறிஸ்துவின் நாமத்தில் ஜெபிக்கிறேன், ஆமென்.',
      prayerSi:
        'ආදරණීය දෙවියන්වහන්ස, මම පව්කාරයෙක්මි. මාගේ මාර්ගවල ජීවත් වී ඔබවහන්සේගෙන් වෙන්ව සිටියෙමි. දැන් මාගේ හදවතේ දොර විවෘත කර, යේසුස් ක්‍රිස්තුස්වහන්සේ කුරුසියේ මිය ගොස් නැවත නැඟිටුණු බව විශ්වාස කරමි. උන්වහන්සේ මාගේ පව් කමා කර දෙවියන්වහන්සේ වෙතට මාර්ගය විවෘත කරන බව විශ්වාස කරමි. යේසුස් ක්‍රිස්තුස්වහන්සේව මාගේ ස්වාමීන් සහ ගැලවුම්කරු ලෙස පිළිගනිමි. ශුද්ධාත්මයාණන්වහන්සේගෙන් මා පුරවා, ඔබවහන්සේගේ දරුවෙකු කර, සත්‍යයෙහි මඟ පෙන්වන්න. යේසුස් ක්‍රිස්තුස්වහන්සේගේ නාමයෙන් යාච්ඤා කරමි, ආමෙන්.',
    },
    audioSegments: [
      {
        id: '9-prayer',
        labelEn: 'Acceptance Prayer Guidance',
        labelTa: 'இரட்சிப்பை ஏற்றுக்கொள்ளும் ஜெபம்',
        startSec: 127,
        endSec: 136,
      },
      {
        id: '9-assurance',
        labelEn: 'Assurance Question — Where is Jesus Now?',
        labelTa: 'நிச்சயக் கேள்வி — இயேசு இப்பொழுது எங்கே?',
        startSec: 38,
        endSec: 50,
      },
    ],
  },
  {
    id: 'point-10',
    pageNumber: 16,
    badge: 'POINT 10',
    phase: 'response',
    accentHex: '#1B62A6',
    accentSoftHex: '#EAF2FA',
    accentBorderHex: '#8FB7DF',
    titleEn: '10. Blessings of the Child of God',
    titleTa: '10. தேவனுடைய பிள்ளையின் ஆசீர்வாதங்கள்',
    titleSi: '10. දෙවියන්වහන්සේගේ දරුවාගේ ආශීර්වාද',
    shortTitleEn: '7 Blessings of a Believer',
    keyScripture: {
      ref: 'John 1:12',
      en: 'To those who received Him and believed in His name, He gave the right to become children of God.',
      ta: 'அவருடைய நாமத்தின்மேல் விசுவாசமுள்ளவர்களாய் ஏற்றுக்கொண்டவர்களுக்கு தேவபிள்ளைகளாகும் அதிகாரம் கொடுத்தார்.',
      si: 'උන්වහන්සේව පිළිගත් සියල්ලන්ට දෙවියන්වහන්සේගේ දරුවන් වීමට බලය දුන්සේක.',
    },
    points: [
      {
        id: '10-0',
        ref: 'John 1:12',
        en: 'Identity — The believer is welcomed as a child of God',
        ta: 'அடையாளம் — விசுவாசி தேவனுடைய பிள்ளையாக ஏற்றுக்கொள்ளப்படுகிறார்',
        si: 'අනන්‍යතාවය — විශ්වාස කරන්නා දෙවියන්වහන්සේගේ දරුවෙකු වේ',
        audioSegmentId: '10-identity',
      },
      {
        id: '10-1',
        ref: '1 Cor 3:16',
        en: "1) Indwelling of the Holy Spirit — God's Spirit lives in believers",
        ta: '1) பரிசுத்த ஆவியானவர் நமக்குள் வாசம்பண்ணுதல்',
        si: '1) ශුද්ධාත්මයාණන්වහන්සේ අප තුළ වාසය කිරීම',
        audioSegmentId: '10-indwelling',
      },
      {
        id: '10-2',
        ref: 'John 14:26-27',
        en: '2) Guidance and peace of the Holy Spirit',
        ta: '2) பரிசுத்த ஆவியானவரின் வழிநடத்துதலும் சமாதானமும்',
        si: '2) ශුද්ධාත්මයාණන්වහන්සේගේ මඟපෙන්වීම සහ සමාදානය',
        audioSegmentId: '10-guidance',
      },
      {
        id: '10-3',
        ref: 'John 14:14',
        en: "3) Prayer — Ask in Jesus' name according to His will",
        ta: '3) ஜெபம் — இயேசுவின் நாமத்தில் அவருடைய சித்தத்தின்படி கேட்பது',
        si: '3) යාච්ඤාව — යේසුස්වහන්සේගේ නාමයෙන් උන්වහන්සේගේ කැමැත්ත අනුව ඉල්ලීම',
      },
      {
        id: '10-4',
        ref: 'Heb 1:14',
        en: "4) Help of angels — Angels serve according to God's purpose",
        ta: '4) தேவதூதர்களின் உதவி — தேவனுடைய திட்டத்தின்படி பணிவிடை',
        si: '4) දේවදූතයන්ගේ උපකාරය — දෙවියන්වහන්සේගේ අරමුණ අනුව සේවය',
      },
      {
        id: '10-5',
        ref: 'Luke 10:19',
        en: "5) Authority over darkness — Stand firm in Christ's victory",
        ta: '5) இருளின் மேல் அதிகாரம் — கிறிஸ்துவின் வெற்றியில் நிலைத்திருத்தல்',
        si: '5) අන්ධකාරයට එරෙහි අධිකාරිය — ක්‍රිස්තුස්වහන්සේගේ ජයග්‍රහණයේ ස්ථිරව සිටීම',
        audioSegmentId: '10-authority',
      },
      {
        id: '10-6',
        ref: 'Phil 3:20 / Acts 1:8',
        en: '6) Heavenly citizenship · 7) Witness to the world',
        ta: '6) பரலோகக் குடியுரிமை · 7) உலகத்திற்கு சாட்சி',
        si: '6) ස්වර්ගීය පුරවැසිභාවය · 7) ලෝකයට සාක්ෂිකරුවන් වීම',
        audioSegmentId: '10-citizenship',
      },
    ],
    audioSegments: [
      {
        id: '10-identity',
        labelEn: 'Identity — Child of God (John 1:12)',
        labelTa: 'அடையாளம் — தேவனுடைய பிள்ளை (யோவான் 1:12)',
        startSec: 90,
        endSec: 126,
      },
      {
        id: '10-indwelling',
        labelEn: '1) Indwelling of the Holy Spirit (1 Cor 3:16)',
        labelTa: '1) பரிசுத்த ஆவியானவர் வாசம் (1 கொரி 3:16)',
        startSec: 69,
        endSec: 89,
      },
      {
        id: '10-guidance',
        labelEn: '2) Guidance of the Holy Spirit (John 14:26-27)',
        labelTa: '2) பரிசுத்த ஆவியின் வழிநடத்தல் (யோவான் 14:26-27)',
        startSec: 21,
        endSec: 37,
      },
      {
        id: '10-authority',
        labelEn: '5) Authority Over Darkness (Luke 10:19)',
        labelTa: '5) சாத்தான் மேல் அதிகாரம் (லூக்கா 10:19)',
        startSec: 10,
        endSec: 20,
      },
      {
        id: '10-citizenship',
        labelEn: '6) Heavenly Citizenship (Phil 3:20)',
        labelTa: '6) பரலோகத்தின் குடியுரிமை (பிலி 3:20)',
        startSec: 0,
        endSec: 9,
      },
    ],
  },
];

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
