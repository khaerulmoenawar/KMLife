import React from 'react';
import { AvatarConfig, NpcExpression } from '@/types/story';
import type { LifeAgeStage } from '@/life/types';

interface AvatarSvgProps {
  config: AvatarConfig;
  expressionOverride?: NpcExpression;
  size?: number;
  className?: string;
  label?: string;
  age?: number;
  stage?: LifeAgeStage;
  pasFotoYear?: number;
}

/**
 * Clean editorial layered vector portrait renderer with visible aging & Indonesian life-stage outfits.
 * Zero Unicode emojis — pure geometric SVG crafted for ItsLife's sunlit daylight palette.
 */
export const AvatarSvg: React.FC<AvatarSvgProps> = ({
  config,
  expressionOverride,
  size = 64,
  className = '',
  label,
  age,
  stage,
  pasFotoYear,
}) => {
  const expr = expressionOverride ?? config.expression;
  const {
    skinTone,
    hairStyle,
    hairColor: rawHairColor,
    accessory,
    outfit,
    outfitColor,
    backdropColor: rawBackdropColor,
  } = config;

  // Visible aging: silver-gray hair after age 56
  const hairColor =
    typeof age === 'number' && age >= 66
      ? '#CBD5E1'
      : typeof age === 'number' && age >= 56
      ? '#71717A'
      : rawHairColor;

  // Authentic Indonesian 3x4 Pas Foto backdrop: Blue for even birth years, Crimson-Red for odd birth years
  const backdropColor =
    typeof pasFotoYear === 'number'
      ? pasFotoYear % 2 === 0
        ? '#DBEAFE'
        : '#FFE4E6'
      : rawBackdropColor;

  const isToddler = stage === 'toddler' || (typeof age === 'number' && age < 6);
  const isSenior = typeof age === 'number' && age >= 60;

  // Render back-layer hair behind face/ears for longer hairstyles
  const renderHairBack = () => {
    switch (hairStyle) {
      case 'bob':
        return (
          <path
            d="M27 52 C26 30, 39 18, 60 18 C81 18, 94 30, 93 52 L91 74 C86 78, 80 79, 77 75 L77 54 L43 54 L43 75 C40 79, 34 78, 29 74 Z"
            fill={hairColor}
          />
        );
      case 'wavy':
        return (
          <path
            d="M25 50 C25 27, 38 16, 60 16 C82 16, 95 27, 95 50 C96 63, 91 74, 93 85 C84 87, 79 84, 77 77 L77 54 L43 54 L43 77 C41 84, 36 87, 27 85 C29 74, 24 63, 25 50 Z"
            fill={hairColor}
          />
        );
      case 'curly':
        return (
          <g fill={hairColor}>
            <circle cx="32" cy="40" r="13" />
            <circle cx="88" cy="40" r="13" />
            <circle cx="30" cy="54" r="11" />
            <circle cx="90" cy="54" r="11" />
            <circle cx="44" cy="24" r="13" />
            <circle cx="76" cy="24" r="13" />
            <circle cx="60" cy="20" r="14" />
          </g>
        );
      case 'bun':
        return (
          <g fill={hairColor}>
            <circle cx="60" cy="17" r="12" />
            <path d="M31 50 C31 28, 43 20, 60 20 C77 20, 89 28, 89 50 L84 62 L36 62 Z" />
          </g>
        );
      case 'hijab':
        return (
          <path
            d="M25 58 C24 30, 38 17, 60 17 C82 17, 96 30, 95 58 L98 92 C86 98, 74 100, 60 100 C46 100, 34 98, 22 92 Z"
            fill={outfitColor}
          />
        );
      default:
        return (
          <path
            d="M31 49 C31 29, 43 20, 60 20 C77 20, 89 29, 89 49 L85 56 L35 56 Z"
            fill={hairColor}
          />
        );
    }
  };

  // Render top/front hair bangs or hijab drape
  const renderHairFront = () => {
    switch (hairStyle) {
      case 'hijab':
        return (
          <g>
            {/* Inner soft hijab cap */}
            <path
              d="M33 48 C34 31, 45 24, 60 24 C75 24, 86 31, 87 48 C83 36, 73 31, 60 31 C47 31, 37 36, 33 48 Z"
              fill="#FAF8F5"
              fillOpacity="0.45"
            />
            {/* Hijab chin wrap */}
            <path
              d="M30 62 C36 77, 46 84, 60 85 C74 84, 84 77, 90 62 C92 75, 90 88, 86 95 C72 99, 48 99, 34 95 C30 88, 28 75, 30 62 Z"
              fill={outfitColor}
            />
            <path
              d="M36 74 C48 82, 72 82, 84 74"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        );
      case 'short':
        return (
          <path
            d="M32 48 C33 30, 44 22, 60 22 C76 22, 87 30, 88 48 C84 37, 75 33, 60 33 C45 33, 36 37, 32 48 Z"
            fill={hairColor}
          />
        );
      case 'sidepart':
        return (
          <path
            d="M31 49 C32 29, 44 21, 60 21 C76 21, 88 29, 89 48 C84 38, 76 34, 66 34 C54 34, 46 39, 39 42 C36 44, 33 46, 31 49 Z"
            fill={hairColor}
          />
        );
      case 'fringe':
        return (
          <path
            d="M31 49 C32 28, 44 21, 60 21 C76 21, 88 28, 89 49 C84 41, 79 39, 73 41 C66 39, 54 39, 47 41 C41 39, 36 41, 31 49 Z"
            fill={hairColor}
          />
        );
      case 'bob':
        return (
          <path
            d="M31 48 C33 28, 45 21, 60 21 C75 21, 87 28, 89 48 C82 36, 73 33, 62 34 C50 35, 39 39, 31 48 Z"
            fill={hairColor}
          />
        );
      case 'wavy':
        return (
          <path
            d="M31 48 C33 27, 45 20, 60 20 C75 20, 87 27, 89 48 C83 37, 74 33, 65 35 C55 37, 43 35, 31 48 Z"
            fill={hairColor}
          />
        );
      case 'curly':
        return (
          <g fill={hairColor}>
            <circle cx="42" cy="31" r="8.5" />
            <circle cx="53" cy="27" r="9" />
            <circle cx="67" cy="27" r="9" />
            <circle cx="78" cy="31" r="8.5" />
          </g>
        );
      case 'bun':
        return (
          <path
            d="M32 48 C34 29, 45 22, 60 22 C75 22, 86 29, 88 48 C81 36, 72 33, 60 33 C48 33, 39 36, 32 48 Z"
            fill={hairColor}
          />
        );
    }
  };

  // Render outfit shoulders
  const renderOutfit = () => {
    return (
      <g>
        {/* Base torso silhouette */}
        <path
          d="M16 120 C18 96, 33 87, 49 85 L71 85 C87 87, 102 96, 104 120 Z"
          fill={outfitColor}
        />

        {outfit === 'crewneck' && (
          <path
            d="M46 85 C50 94, 70 94, 74 85"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {outfit === 'cardigan' && (
          <g>
            <path d="M49 85 L60 112 L71 85 Z" fill="#FAF8F5" />
            <line
              x1="60"
              y1="108"
              x2="60"
              y2="120"
              stroke="#18181B"
              strokeOpacity="0.2"
              strokeWidth="2"
            />
          </g>
        )}

        {outfit === 'blazer' && (
          <g>
            <path d="M48 85 L60 110 L72 85 Z" fill="#FFFFFF" />
            <path d="M44 86 L55 110 L48 112 L39 92 Z" fill="#18181B" fillOpacity="0.16" />
            <path d="M76 86 L65 110 L72 112 L81 92 Z" fill="#18181B" fillOpacity="0.16" />
          </g>
        )}

        {outfit === 'denim' && (
          <g>
            <path d="M48 85 L60 100 L72 85 Z" fill="#FAF8F5" />
            <path
              d="M44 86 L52 99 M76 86 L68 99"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="53" cy="109" r="2" fill="#FAF8F5" fillOpacity="0.7" />
            <circle cx="67" cy="109" r="2" fill="#FAF8F5" fillOpacity="0.7" />
          </g>
        )}

        {outfit === 'batik' && (
          <g>
            <path d="M51 85 L60 96 L69 85 Z" fill="#FAF8F5" fillOpacity="0.9" />
            {/* Minimal geometric batik diamond motifs */}
            <path
              d="M36 105 L41 100 L46 105 L41 110 Z M74 105 L79 100 L84 105 L79 110 Z M55 111 L60 106 L65 111 L60 116 Z"
              fill="#FFFFFF"
              fillOpacity="0.28"
            />
          </g>
        )}

        {outfit === 'hoodie' && (
          <g>
            <path
              d="M43 87 C48 97, 72 97, 77 87"
              fill="none"
              stroke="#18181B"
              strokeOpacity="0.18"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="53"
              y1="95"
              x2="53"
              y2="111"
              stroke="#FAF8F5"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <line
              x1="67"
              y1="95"
              x2="67"
              y2="111"
              stroke="#FAF8F5"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    );
  };

  // Render eyes, eyebrows, and mouth based on expression
  const renderFaceExpression = () => {
    const ink = '#1F1D24';

    const eyes = (() => {
      switch (expr) {
        case 'happy':
          return (
            <g fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round">
              <path d="M44 55 C46 51.5, 51 51.5, 53 55" />
              <path d="M67 55 C69 51.5, 74 51.5, 76 55" />
            </g>
          );
        case 'shocked':
          return (
            <g>
              <circle cx="48.5" cy="54" r="3.4" fill={ink} />
              <circle cx="71.5" cy="54" r="3.4" fill={ink} />
              <circle cx="49.7" cy="52.8" r="1.1" fill="#FFFFFF" />
              <circle cx="72.7" cy="52.8" r="1.1" fill="#FFFFFF" />
            </g>
          );
        case 'sad':
          return (
            <g>
              <circle cx="48.5" cy="55.5" r="2.6" fill={ink} />
              <circle cx="71.5" cy="55.5" r="2.6" fill={ink} />
              <circle cx="49.3" cy="54.6" r="0.9" fill="#FFFFFF" />
              <circle cx="72.3" cy="54.6" r="0.9" fill="#FFFFFF" />
            </g>
          );
        default:
          return (
            <g>
              <circle cx="48.5" cy="54.5" r="2.8" fill={ink} />
              <circle cx="71.5" cy="54.5" r="2.8" fill={ink} />
              <circle cx="49.4" cy="53.6" r="0.9" fill="#FFFFFF" />
              <circle cx="72.4" cy="53.6" r="0.9" fill="#FFFFFF" />
            </g>
          );
      }
    })();

    const brows = (() => {
      switch (expr) {
        case 'worried':
          return (
            <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round">
              <path d="M43 47 C46 46.5, 50 45, 53 43.5" />
              <path d="M77 47 C74 46.5, 70 45, 67 43.5" />
            </g>
          );
        case 'angry':
          return (
            <g fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round">
              <path d="M43 44.5 L53.5 47.5" />
              <path d="M77 44.5 L66.5 47.5" />
            </g>
          );
        case 'shocked':
          return (
            <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round">
              <path d="M43.5 44 C46.5 41.5, 50.5 41.5, 53 44" />
              <path d="M67 44 C69.5 41.5, 73.5 41.5, 76.5 44" />
            </g>
          );
        case 'sad':
          return (
            <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round">
              <path d="M43.5 48 C46.5 47, 50 45.5, 52.5 44.5" />
              <path d="M76.5 48 C73.5 47, 70 45.5, 67.5 44.5" />
            </g>
          );
        case 'smirk':
          return (
            <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round">
              <path d="M43.5 46.5 C46.5 45.5, 50 45.5, 53 46.5" />
              <path d="M67 45.5 C70 43.5, 73.5 43.5, 76.5 45.5" />
            </g>
          );
        default:
          return (
            <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round">
              <path d="M43.5 46.5 C46.5 45, 50.5 45, 53 46.5" />
              <path d="M67 46.5 C69.5 45, 73.5 45, 76.5 46.5" />
            </g>
          );
      }
    })();

    const mouth = (() => {
      switch (expr) {
        case 'happy':
          return (
            <path
              d="M52.5 66.5 C55.5 71.5, 64.5 71.5, 67.5 66.5"
              fill="none"
              stroke={ink}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          );
        case 'smirk':
          return (
            <path
              d="M54 67.5 C58.5 68.5, 64 67.5, 67.5 64.5"
              fill="none"
              stroke={ink}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          );
        case 'worried':
          return (
            <path
              d="M54.5 69 C57.5 66.5, 62.5 66.5, 65.5 69"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          );
        case 'sad':
          return (
            <path
              d="M54 69.5 C57 66, 63 66, 66 69.5"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          );
        case 'angry':
          return (
            <path
              d="M53.5 69 C57 67, 63 67, 66.5 69"
              fill="none"
              stroke={ink}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          );
        case 'shocked':
          return (
            <ellipse
              cx="60"
              cy="68.5"
              rx="3.4"
              ry="4.2"
              fill="#7F1D1D"
              fillOpacity="0.22"
              stroke={ink}
              strokeWidth="2.1"
            />
          );
        default:
          return (
            <path
              d="M54.5 67.5 C57.5 69, 62.5 69, 65.5 67.5"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          );
      }
    })();

    return (
      <g>
        {/* Warm soft cheek blush */}
        <ellipse cx="42.5" cy="61.5" rx="4.8" ry="2.6" fill="#FF6B6B" fillOpacity="0.2" />
        <ellipse cx="77.5" cy="61.5" rx="4.8" ry="2.6" fill="#FF6B6B" fillOpacity="0.2" />
        {/* Delicate nose */}
        <path
          d="M60 56 L58.8 61.5 C59.4 62.2, 60.8 62.2, 61.4 61.5"
          fill="none"
          stroke="#1F1D24"
          strokeOpacity="0.32"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {brows}
        {eyes}
        {mouth}
      </g>
    );
  };

  // Render optional eyewear / earrings / headphones / scarf
  const renderAccessory = () => {
    switch (accessory) {
      case 'round_glasses':
        return (
          <g fill="none" stroke="#27272A" strokeWidth="2">
            <circle cx="48.5" cy="54.5" r="8.2" fill="#FFFFFF" fillOpacity="0.16" />
            <circle cx="71.5" cy="54.5" r="8.2" fill="#FFFFFF" fillOpacity="0.16" />
            <path d="M56.7 54.5 C58.5 53.5, 61.5 53.5, 63.3 54.5" />
            <line x1="40.3" y1="54" x2="34.5" y2="52.5" />
            <line x1="79.7" y1="54" x2="85.5" y2="52.5" />
          </g>
        );
      case 'square_glasses':
        return (
          <g fill="none" stroke="#18181B" strokeWidth="2.2" strokeLinejoin="round">
            <rect
              x="40"
              y="48"
              width="16.5"
              height="12.5"
              rx="3"
              fill="#FFFFFF"
              fillOpacity="0.14"
            />
            <rect
              x="63.5"
              y="48"
              width="16.5"
              height="12.5"
              rx="3"
              fill="#FFFFFF"
              fillOpacity="0.14"
            />
            <line x1="56.5" y1="53.5" x2="63.5" y2="53.5" />
            <line x1="40" y1="53" x2="34.5" y2="52" />
            <line x1="80" y1="53" x2="85.5" y2="52" />
          </g>
        );
      case 'earrings':
        return hairStyle === 'hijab' ? null : (
          <g fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1">
            <circle cx="33" cy="63" r="2.6" />
            <circle cx="87" cy="63" r="2.6" />
          </g>
        );
      case 'headphones':
        return (
          <g>
            <path
              d="M28 53 C28 24, 42 15, 60 15 C78 15, 92 24, 92 53"
              fill="none"
              stroke="#27272A"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="24" y="47" width="8.5" height="17" rx="4" fill="#27272A" />
            <rect x="87.5" y="47" width="8.5" height="17" rx="4" fill="#27272A" />
            <rect x="26" y="50" width="3" height="11" rx="1.5" fill="#FF6B6B" />
            <rect x="91" y="50" width="3" height="11" rx="1.5" fill="#FF6B6B" />
          </g>
        );
      case 'scarf':
        return (
          <g>
            <path
              d="M39 83 C47 92, 73 92, 81 83 C84 87, 83 94, 77 97 C67 101, 53 101, 43 97 C37 94, 36 87, 39 83 Z"
              fill="#FF6B6B"
            />
            <path
              d="M66 94 L73 116 L63 118 L57 96 Z"
              fill="#F97316"
              fillOpacity="0.9"
            />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`shrink-0 select-none ${className}`}
      role="img"
      aria-label={label ?? 'Character portrait'}
    >
      <defs>
        <clipPath id={`avatar-clip-${size}-${hairStyle}-${skinTone.slice(1)}`}>
          <rect x="0" y="0" width="120" height="120" rx="28" />
        </clipPath>
      </defs>

      <g clipPath={`url(#avatar-clip-${size}-${hairStyle}-${skinTone.slice(1)})`}>
        {/* Soft sunlit pastel backdrop */}
        <rect x="0" y="0" width="120" height="120" fill={backdropColor} />
        {/* Subtle decorative warm sun halo */}
        <circle cx="96" cy="24" r="32" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="20" cy="102" r="24" fill="#FFFFFF" fillOpacity="0.28" />

        {/* Back hair / hijab */}
        {renderHairBack()}

        {/* Outfit shoulders */}
        {renderOutfit()}

        {/* Neck */}
        <rect x="51" y="71" width="18" height="18" rx="7" fill={skinTone} />
        <path
          d="M51 78 C55 82, 65 82, 69 78 L69 74 L51 74 Z"
          fill="#18181B"
          fillOpacity="0.1"
        />

        {/* Ears (hidden when wearing hijab) */}
        {hairStyle !== 'hijab' && (
          <g fill={skinTone}>
            <circle cx="34.5" cy="56.5" r="5.5" />
            <circle cx="85.5" cy="56.5" r="5.5" />
          </g>
        )}

        {/* Face shape */}
        <rect x="35" y="29" width="50" height="51" rx="24" fill={skinTone} />

        {/* Facial expression */}
        {renderFaceExpression()}

        {/* Toddler rosy cheeks / Senior gentle laugh lines */}
        {isToddler && (
          <g fill="#FF6B6B" fillOpacity="0.28">
            <circle cx="44" cy="62" r="4.5" />
            <circle cx="76" cy="62" r="4.5" />
          </g>
        )}
        {isSenior && (
          <g stroke="#18181B" strokeOpacity="0.18" strokeWidth="1.2" fill="none" strokeLinecap="round">
            <path d="M40 57 Q42 61 40 65" />
            <path d="M80 57 Q78 61 80 65" />
            <path d="M52 38 Q60 36 68 38" />
          </g>
        )}

        {/* Front hair / hijab drape */}
        {renderHairFront()}

        {/* Accessories */}
        {renderAccessory()}

        {/* Indonesian Life-Stage Outfit Badges / Headwear */}
        {(stage === 'sd' || stage === 'smp' || stage === 'sma') && (
          <g>
            <path d="M48 86 L60 98 L72 86 Z" fill="#FFFFFF" />
            <path
              d="M57 88 L63 88 L62 108 L60 112 L58 108 Z"
              fill={stage === 'sd' ? '#DC2626' : stage === 'smp' ? '#1D4ED8' : '#64748B'}
            />
          </g>
        )}
        {stage === 'uni' && (
          <g>
            <polygon points="60,8 92,20 60,30 28,20" fill="#18181B" />
            <rect x="44" y="22" width="32" height="7" rx="2" fill="#27272A" />
            <line x1="88" y1="21" x2="91" y2="38" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="91" cy="39" r="3" fill="#F59E0B" />
          </g>
        )}
        {stage === 'minister' && (
          <g>
            <circle cx="76" cy="96" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="40" y="92" width="12" height="4" rx="1" fill="#DC2626" />
            <rect x="40" y="96" width="12" height="4" rx="1" fill="#FFFFFF" />
          </g>
        )}
      </g>

      {/* Crisp subtle hairline frame */}
      <rect
        x="1"
        y="1"
        width="118"
        height="118"
        rx="27"
        fill="none"
        stroke="#18181B"
        strokeOpacity="0.08"
        strokeWidth="2"
      />
    </svg>
  );
};
