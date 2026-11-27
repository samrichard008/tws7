import React from 'react';
import { SalvationSlide } from '../data/salvationData';

interface SlideVisualDiagramProps {
  slide: SalvationSlide;
  activePointId: string | null;
}

export const SlideVisualDiagram: React.FC<SlideVisualDiagramProps> = ({
  slide,
  activePointId,
}) => {
  const accent = slide.accentHex;
  const soft = slide.accentSoftHex;

  const isHit = (ids: string[]) => activePointId !== null && ids.includes(activePointId);

  switch (slide.id) {
    case 'foundation':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Principle of Creation diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#DCE3EE" strokeWidth="1.2" />
          {/* Sky / Bird */}
          <g opacity={activePointId && !isHit(['f-2', 'f-1']) ? 0.45 : 1} className="transition-opacity duration-200">
            <rect x="22" y="22" width="150" height="92" rx="10" fill={isHit(['f-2']) ? soft : '#F5F8FC'} stroke={isHit(['f-2']) ? accent : '#DCE4F0'} strokeWidth="1.4" />
            <path d="M62 66 Q78 46 96 62 Q114 46 130 66" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M84 52 Q96 42 108 52" fill="none" stroke="#6488B8" strokeWidth="1.6" strokeLinecap="round" />
            <text x="97" y="96" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3352">Birds · Sky</text>
          </g>
          {/* Soil / Tree */}
          <g opacity={activePointId && !isHit(['f-3', 'f-1']) ? 0.45 : 1} className="transition-opacity duration-200">
            <rect x="188" y="22" width="150" height="92" rx="10" fill={isHit(['f-3']) ? soft : '#F5F8FC'} stroke={isHit(['f-3']) ? accent : '#DCE4F0'} strokeWidth="1.4" />
            <circle cx="263" cy="52" r="16" fill="#DCE9F7" stroke={accent} strokeWidth="2" />
            <line x1="263" y1="68" x2="263" y2="82" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M248 82 Q263 77 278 82 M255 86 L263 81 L271 86" fill="none" stroke="#6488B8" strokeWidth="1.6" strokeLinecap="round" />
            <text x="263" y="102" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3352">Trees · Soil</text>
          </g>
          {/* Water / Fish */}
          <g opacity={activePointId && !isHit(['f-4', 'f-1']) ? 0.45 : 1} className="transition-opacity duration-200">
            <rect x="22" y="130" width="150" height="96" rx="10" fill={isHit(['f-4']) ? soft : '#F5F8FC'} stroke={isHit(['f-4']) ? accent : '#DCE4F0'} strokeWidth="1.4" />
            <path d="M74 170 Q98 152 120 170 Q98 188 74 170 Z M74 170 L60 160 L60 180 Z" fill="#DCE9F7" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="109" cy="168" r="2" fill={accent} />
            <path d="M44 190 Q66 184 88 190 T132 190 T152 190" fill="none" stroke="#85A7D1" strokeWidth="1.4" />
            <text x="97" y="212" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3352">Fish · Water</text>
          </g>
          {/* Humanity + God */}
          <g opacity={activePointId && !isHit(['f-5', 'f-1']) ? 0.45 : 1} className="transition-opacity duration-200">
            <rect x="188" y="130" width="150" height="96" rx="10" fill={isHit(['f-5']) ? '#E3EEF9' : '#EEF4FB'} stroke={accent} strokeWidth="1.8" />
            <circle cx="242" cy="164" r="14" fill={accent} />
            <text x="242" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">GOD</text>
            <line x1="258" y1="164" x2="275" y2="164" stroke={accent} strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="290" cy="157" r="7" fill="none" stroke={accent} strokeWidth="2" />
            <path d="M279 180 C279 170 301 170 301 180" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <text x="263" y="212" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={accent}>Humanity · With God</text>
          </g>
        </svg>
      );

    case 'point-1a':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Three blessings of God's image diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#E8DCE0" strokeWidth="1.2" />
          {/* Center Image of God */}
          <circle cx="180" cy="126" r="40" fill={soft} stroke={accent} strokeWidth="2" />
          <text x="180" y="121" textAnchor="middle" fontSize="11" fontWeight="700" fill={accent}>GOD'S</text>
          <text x="180" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill={accent}>IMAGE</text>
          {/* Connectors */}
          <line x1="180" y1="86" x2="180" y2="58" stroke={accent} strokeWidth="1.6" />
          <line x1="145" y1="148" x2="105" y2="176" stroke={accent} strokeWidth="1.6" />
          <line x1="215" y1="148" x2="255" y2="176" stroke={accent} strokeWidth="1.6" />
          {/* 1 Spirit */}
          <g opacity={activePointId && !isHit(['1a-1', '1a-0']) ? 0.45 : 1}>
            <rect x="108" y="22" width="144" height="36" rx="8" fill={isHit(['1a-1']) ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.5" />
            <text x="180" y="44" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={isHit(['1a-1']) ? '#FFFFFF' : '#1E293B'}>1. Spirit to Worship</text>
          </g>
          {/* 2 Create */}
          <g opacity={activePointId && !isHit(['1a-2', '1a-0']) ? 0.45 : 1}>
            <rect x="24" y="176" width="142" height="44" rx="8" fill={isHit(['1a-2']) ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.5" />
            <text x="95" y="196" textAnchor="middle" fontSize="11" fontWeight="600" fill={isHit(['1a-2']) ? '#FFFFFF' : '#1E293B'}>2. Create &amp; Innovate</text>
            <text x="95" y="211" textAnchor="middle" fontSize="9.5" fill={isHit(['1a-2']) ? '#FDECEF' : '#64748B'}>Gen 1:26-28</text>
          </g>
          {/* 3 Words */}
          <g opacity={activePointId && !isHit(['1a-3', '1a-0']) ? 0.45 : 1}>
            <rect x="194" y="176" width="142" height="44" rx="8" fill={isHit(['1a-3']) ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.5" />
            <text x="265" y="196" textAnchor="middle" fontSize="11" fontWeight="600" fill={isHit(['1a-3']) ? '#FFFFFF' : '#1E293B'}>3. Gift of Words</text>
            <text x="265" y="211" textAnchor="middle" fontSize="9.5" fill={isHit(['1a-3']) ? '#FDECEF' : '#64748B'}>Gen 2:16-17</text>
          </g>
        </svg>
      );

    case 'point-1b':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Happiness and Eden Covenant diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#E8DCE0" strokeWidth="1.2" />
          {/* Fellowship */}
          <g opacity={activePointId && !isHit(['1b-1', '1b-2']) ? 0.45 : 1}>
            <circle cx="110" cy="78" r="32" fill={soft} stroke={accent} strokeWidth="2" />
            <text x="110" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill={accent}>GOD</text>
            <path d="M148 78 L212 78" stroke={accent} strokeWidth="2.5" />
            <polygon points="212,78 204,73 204,83" fill={accent} />
            <polygon points="148,78 156,73 156,83" fill={accent} />
            <circle cx="250" cy="78" r="32" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            <text x="250" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">MAN</text>
            <text x="180" y="64" textAnchor="middle" fontSize="10" fontWeight="600" fill={accent}>Joy &amp; Harmony</text>
          </g>
          {/* Covenant Bar */}
          <g opacity={activePointId && !isHit(['1b-3', '1b-4']) ? 0.45 : 1}>
            <rect x="36" y="138" width="288" height="78" rx="10" fill={isHit(['1b-3', '1b-4']) ? soft : '#F9F7F4'} stroke={accent} strokeWidth="1.5" />
            <text x="180" y="162" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">The Covenant of the Word (Gen 2:16-17)</text>
            <text x="180" y="183" textAnchor="middle" fontSize="10.5" fill="#475569">Freedom in Eden · Do not eat the forbidden fruit</text>
            <text x="180" y="201" textAnchor="middle" fontSize="10" fontWeight="600" fill={accent}>Obedience = Life · Disobedience = Death</text>
          </g>
        </svg>
      );

    case 'point-2a':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Satan's fall and deception diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#EADFD9" strokeWidth="1.2" />
          {/* Fall Arrow */}
          <g opacity={activePointId && !isHit(['2a-1', '2a-4']) ? 0.45 : 1}>
            <rect x="34" y="26" width="124" height="40" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="96" y="50" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Pride (Isa 14)</text>
            <path d="M96 68 L96 124" stroke={accent} strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="96,132 90,120 102,120" fill={accent} />
            <rect x="34" y="136" width="124" height="46" rx="8" fill={soft} stroke={accent} strokeWidth="1.8" />
            <text x="96" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={accent}>SATAN FELL</text>
            <text x="96" y="172" textAnchor="middle" fontSize="9.5" fill="#7C2D12">Ancient Serpent</text>
          </g>
          {/* Deception in Eden */}
          <g opacity={activePointId && !isHit(['2a-2', '2a-3']) ? 0.45 : 1}>
            <path d="M162 158 L198 118" stroke={accent} strokeWidth="2" />
            <polygon points="203,112 191,116 199,124" fill={accent} />
            <rect x="200" y="42" width="132" height="162" rx="10" fill={isHit(['2a-2', '2a-3']) ? soft : '#FAF7F5'} stroke={accent} strokeWidth="1.5" />
            <text x="266" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={accent}>Deception</text>
            <line x1="220" y1="84" x2="312" y2="84" stroke="#E5CFC5" />
            <text x="266" y="108" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">1. Plant Doubt</text>
            <text x="266" y="124" textAnchor="middle" fontSize="9.5" fill="#64748B">"Did God really say?"</text>
            <text x="266" y="152" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">2. Contradict Word</text>
            <text x="266" y="168" textAnchor="middle" fontSize="9.5" fill="#64748B">"You will not surely die"</text>
            <text x="266" y="191" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={accent}>Genesis 3:1-5</text>
          </g>
        </svg>
      );

    case 'point-2b':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Sin and Separation Chasm diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#EADFD9" strokeWidth="1.2" />
          {/* Left Cliff: God */}
          <path d="M22 108 L116 108 L138 220 L22 220 Z" fill="#EDF3FA" stroke="#3B6998" strokeWidth="1.5" />
          <circle cx="76" cy="68" r="24" fill="#1D5A9A" />
          <text x="76" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">GOD</text>
          <text x="76" y="132" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1D5A9A">Holiness &amp; Life</text>
          {/* Right Cliff: Man */}
          <path d="M244 108 L338 108 L338 220 L222 220 Z" fill="#FAF0EC" stroke={accent} strokeWidth="1.5" />
          <circle cx="288" cy="68" r="24" fill="#334155" />
          <text x="288" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">MAN</text>
          <text x="288" y="132" textAnchor="middle" fontSize="10" fontWeight="600" fill="#7C2D12">Shame &amp; Fear</text>
          {/* The Chasm */}
          <path d="M128 96 L232 96" stroke={accent} strokeWidth="2" strokeDasharray="5 4" />
          <rect x="142" y="128" width="76" height="58" rx="8" fill={soft} stroke={accent} strokeWidth="1.8" />
          <text x="180" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={accent}>SIN</text>
          <text x="180" y="168" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#7C2D12">SEPARATION</text>
          <text x="180" y="206" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">Romans 3:23</text>
        </svg>
      );

    case 'point-3a':
    case 'point-3b': {
      const steps = [
        { num: '1', label: 'Spiritual', ref: 'Jn 8:44', hit: isHit(['3a-1']) },
        { num: '2', label: 'Idolatry', ref: 'Eph 2:2', hit: isHit(['3a-2', '3b-4']) },
        { num: '3', label: 'Mental', ref: 'Mt 11:28', hit: isHit(['3a-3', '3a-4']) },
        { num: '4', label: 'Physical', ref: 'Ac 8:4', hit: isHit(['3b-1']) },
        { num: '5', label: 'Afterlife', ref: 'Heb 9:27', hit: isHit(['3b-2']) },
        { num: '6', label: 'Legacy', ref: 'Exo 20', hit: isHit(['3b-3']) },
      ];
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Six States of the Non-Believer diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#D7E7E6" strokeWidth="1.2" />
          <text x="180" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={accent}>
            6 States Apart from God
          </text>
          {steps.map((s, idx) => {
            const col = idx % 3;
            const row = Math.floor(idx / 3);
            const x = 24 + col * 108;
            const y = 50 + row * 90;
            const isCurrentHalf =
              (slide.id === 'point-3a' && idx < 3) || (slide.id === 'point-3b' && idx >= 3);
            const active = s.hit || (!activePointId && isCurrentHalf);
            return (
              <g key={s.num} opacity={active ? 1 : 0.42}>
                <rect
                  x={x}
                  y={y}
                  width="96"
                  height="74"
                  rx="10"
                  fill={s.hit ? accent : active ? soft : '#F8FAFC'}
                  stroke={active ? accent : '#CBD5E1'}
                  strokeWidth={s.hit ? 2 : 1.3}
                />
                <text x={x + 48} y={y + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill={s.hit ? '#FFFFFF' : accent}>
                  0{s.num}
                </text>
                <text x={x + 48} y={y + 44} textAnchor="middle" fontSize="11" fontWeight="600" fill={s.hit ? '#FFFFFF' : '#1E293B'}>
                  {s.label}
                </text>
                <text x={x + 48} y={y + 61} textAnchor="middle" fontSize="9.5" fill={s.hit ? '#E6F7F6' : '#64748B'}>
                  {s.ref}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'point-4':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Human Efforts Fall Short diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#DCE3EE" strokeWidth="1.2" />
          {/* Left God */}
          <rect x="22" y="42" width="66" height="166" rx="10" fill="#1D5A9A" />
          <text x="55" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">GOD</text>
          {/* Right Man */}
          <rect x="272" y="42" width="66" height="166" rx="10" fill="#334155" />
          <text x="305" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">MAN</text>
          {/* 3 Broken Attempts */}
          {[
            { y: 58, label: '1. Religion', id: '4-1', endX: 162 },
            { y: 112, label: '2. Good Deeds', id: '4-2', endX: 145 },
            { y: 166, label: '3. Philosophy', id: '4-3', endX: 155 },
          ].map((item) => {
            const highlighted = isHit([item.id, '4-0']);
            return (
              <g key={item.id} opacity={activePointId && !highlighted ? 0.4 : 1}>
                <line x1="270" y1={item.y + 12} x2={item.endX} y2={item.y + 12} stroke={accent} strokeWidth="3" strokeLinecap="round" />
                <path d={`M${item.endX - 6} ${item.y + 6} L${item.endX - 16} ${item.y + 18} M${item.endX - 16} ${item.y + 6} L${item.endX - 6} ${item.y + 18}`} stroke="#C25124" strokeWidth="2.2" strokeLinecap="round" />
                <text x="214" y={item.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={highlighted ? accent : '#334155'}>
                  {item.label}
                </text>
              </g>
            );
          })}
          <text x="180" y="226" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
            Human self-effort falls short · Acts 4:12
          </text>
        </svg>
      );

    case 'point-5a':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Cross Bridges the Chasm diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#E8DCE0" strokeWidth="1.2" />
          {/* God side */}
          <rect x="24" y="96" width="76" height="118" rx="10" fill="#EDF3FA" stroke="#1D5A9A" strokeWidth="1.5" />
          <text x="62" y="158" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1D5A9A">GOD</text>
          {/* Man side */}
          <rect x="260" y="96" width="76" height="118" rx="10" fill="#F4F5F7" stroke="#475569" strokeWidth="1.5" />
          <text x="298" y="158" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">MAN</text>
          {/* The Cross Bridge */}
          <rect x="166" y="34" width="28" height="176" rx="4" fill={accent} />
          <rect x="92" y="88" width="176" height="28" rx="4" fill={accent} />
          <text x="180" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">JESUS CHRIST</text>
          <text x="180" y="228" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={accent}>
            "It is finished." — John 19:30
          </text>
        </svg>
      );

    case 'point-5b':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Resurrection, Christ, Ascension and Return timeline">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#E8DCE0" strokeWidth="1.2" />
          <path d="M52 184 Q120 148 180 120 T308 58" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="4 3" />
          {[
            { cx: 64, cy: 178, num: '4', label: 'Resurrection', id: '5b-1' },
            { cx: 142, cy: 138, num: '5', label: 'Christ', id: '5b-2' },
            { cx: 222, cy: 98, num: '6', label: 'Ascension', id: '5b-3' },
            { cx: 298, cy: 60, num: '7', label: 'Return', id: '5b-4' },
          ].map((node) => {
            const hit = isHit([node.id]);
            return (
              <g key={node.id} opacity={activePointId && !hit ? 0.45 : 1}>
                <circle cx={node.cx} cy={node.cy} r="20" fill={hit ? accent : soft} stroke={accent} strokeWidth="2" />
                <text x={node.cx} y={node.cy + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={hit ? '#FFFFFF' : accent}>
                  {node.num}
                </text>
                <text x={node.cx} y={node.cy + 36} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">
                  {node.label}
                </text>
              </g>
            );
          })}
          <text x="180" y="226" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
            1 Cor 15:3-4 · Matt 16:16 · Acts 1:9-10 · Rev 22:20
          </text>
        </svg>
      );

    case 'point-6':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Three Anointed Roles of Christ triangle">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#D6E8DE" strokeWidth="1.2" />
          <polygon points="180,52 78,192 282,192" fill={soft} stroke={accent} strokeWidth="1.8" />
          <text x="180" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill={accent}>CHRIST</text>
          <text x="180" y="157" textAnchor="middle" fontSize="9.5" fill="#1E4A32">The Anointed One</text>
          {/* King */}
          <g opacity={activePointId && !isHit(['6-1']) ? 0.45 : 1}>
            <rect x="116" y="22" width="128" height="38" rx="8" fill={isHit(['6-1']) ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.6" />
            <text x="180" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isHit(['6-1']) ? '#FFFFFF' : '#1E293B'}>1. True King</text>
          </g>
          {/* Priest */}
          <g opacity={activePointId && !isHit(['6-2']) ? 0.45 : 1}>
            <rect x="22" y="182" width="132" height="40" rx="8" fill={isHit(['6-2']) ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.6" />
            <text x="88" y="206" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isHit(['6-2']) ? '#FFFFFF' : '#1E293B'}>2. True Priest</text>
          </g>
          {/* Prophet */}
          <g opacity={activePointId && !isHit(['6-3']) ? 0.45 : 1}>
            <rect x="206" y="182" width="132" height="40" rx="8" fill={isHit(['6-3']) ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.6" />
            <text x="272" y="206" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isHit(['6-3']) ? '#FFFFFF' : '#1E293B'}>3. True Prophet</text>
          </g>
        </svg>
      );

    case 'point-7':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Christ Complete Solution mapping diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#E4DAE9" strokeWidth="1.2" />
          {[
            { y: 34, prob: 'Satan', role: 'True King', res: 'Victory', id: '7-1' },
            { y: 102, prob: 'Sin & Death', role: 'True Priest', res: 'Freedom', id: '7-2' },
            { y: 170, prob: 'Separation', role: 'True Prophet', res: 'Way to God', id: '7-3' },
          ].map((row) => {
            const hit = isHit([row.id]);
            return (
              <g key={row.id} opacity={activePointId && !hit ? 0.45 : 1}>
                <rect x="24" y={row.y} width="84" height="44" rx="8" fill="#FAF0EC" stroke="#D9A794" strokeWidth="1.2" />
                <text x="66" y={row.y + 26} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#7C2D12">{row.prob}</text>
                <line x1="112" y1={row.y + 22} x2="132" y2={row.y + 22} stroke={accent} strokeWidth="1.8" />
                <rect x="134" y={row.y} width="92" height="44" rx="8" fill={hit ? accent : soft} stroke={accent} strokeWidth="1.6" />
                <text x="180" y={row.y + 26} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={hit ? '#FFFFFF' : accent}>{row.role}</text>
                <line x1="230" y1={row.y + 22} x2="250" y2={row.y + 22} stroke={accent} strokeWidth="1.8" />
                <rect x="252" y={row.y} width="84" height="44" rx="8" fill="#EAF5EF" stroke="#8CC4A5" strokeWidth="1.2" />
                <text x="294" y={row.y + 26} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E5A38">{row.res}</text>
              </g>
            );
          })}
        </svg>
      );

    case 'point-8':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Open Heart Door Rev 3:20 diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#DCE5F0" strokeWidth="1.2" />
          {/* Heart outline */}
          <path
            d="M180 202 C180 202 88 148 88 94 C88 64 112 44 138 44 C158 44 172 56 180 70 C188 56 202 44 222 44 C248 44 272 64 272 94 C272 148 180 202 180 202 Z"
            fill={soft}
            stroke={accent}
            strokeWidth="2.2"
          />
          {/* Door opening inside heart */}
          <rect x="156" y="96" width="48" height="64" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" />
          <path d="M156 96 L186 104 L186 156 L156 160 Z" fill="#D5E6F7" stroke={accent} strokeWidth="1.5" />
          <circle cx="179" cy="130" r="2.6" fill={accent} />
          <text x="180" y="226" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={accent}>
            Open Your Heart · Believe &amp; Confess Today
          </text>
        </svg>
      );

    case 'point-9':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-auto" role="img" aria-label="Prayer and Assurance emblem">
          <rect x="8" y="8" width="344" height="194" rx="14" fill="#FFFFFF" stroke="#E8DCE0" strokeWidth="1.2" />
          <circle cx="180" cy="76" r="34" fill={soft} stroke={accent} strokeWidth="2" />
          <line x1="180" y1="54" x2="180" y2="98" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="164" y1="70" x2="196" y2="70" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <text x="180" y="138" textAnchor="middle" fontSize="15" fontWeight="700" fill="#142238">
            PRAYER
          </text>
          <text x="180" y="164" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={accent} className="font-tamil">
            ஜெபம்  ·  යාච්ඤාව
          </text>
          <text x="180" y="186" textAnchor="middle" fontSize="10" fill="#64748B">
            Revelation 3:20 · Romans 10:9-10
          </text>
        </svg>
      );

    case 'point-10':
    default: {
      const rays = [
        { angle: -90, label: '1. Spirit', id: '10-1' },
        { angle: -38, label: '2. Guidance', id: '10-2' },
        { angle: 14, label: '3. Prayer', id: '10-3' },
        { angle: 64, label: '4. Angels', id: '10-4' },
        { angle: 116, label: '5. Authority', id: '10-5' },
        { angle: 166, label: '6. Heaven', id: '10-6' },
        { angle: 218, label: '7. Witness', id: '10-6' },
      ];
      return (
        <svg viewBox="0 0 360 250" className="w-full h-auto" role="img" aria-label="Seven Blessings of a Child of God diagram">
          <rect x="8" y="8" width="344" height="234" rx="14" fill="#FFFFFF" stroke="#DCE5F0" strokeWidth="1.2" />
          {rays.map((ray) => {
            const rad = (ray.angle * Math.PI) / 180;
            const x2 = 180 + Math.cos(rad) * 92;
            const y2 = 125 + Math.sin(rad) * 78;
            const hit = isHit([ray.id, '10-0']);
            return (
              <g key={ray.label} opacity={activePointId && !hit ? 0.4 : 1}>
                <line x1="180" y1="125" x2={x2} y2={y2} stroke={hit ? accent : '#B8CDE4'} strokeWidth={hit ? 2.2 : 1.3} />
                <rect x={x2 - 42} y={y2 - 13} width="84" height="26" rx="6" fill={hit ? accent : '#FFFFFF'} stroke={accent} strokeWidth="1.3" />
                <text x={x2} y={y2 + 4} textAnchor="middle" fontSize="9.8" fontWeight="600" fill={hit ? '#FFFFFF' : '#1E3352'}>
                  {ray.label}
                </text>
              </g>
            );
          })}
          <circle cx="180" cy="125" r="34" fill={accent} />
          <text x="180" y="121" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">CHILD</text>
          <text x="180" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">OF GOD</text>
        </svg>
      );
    }
  }
};
