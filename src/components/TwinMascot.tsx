import React, { useState } from 'react';
import { TwinExpression } from '../types';

interface TwinMascotProps {
  expression: TwinExpression;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  interactiveHint?: string;
}

interface FloatingParticle {
  id: number;
  x: number;
  kind: 'star' | 'spark';
}

export const TwinMascot: React.FC<TwinMascotProps> = ({
  expression,
  onClick,
  size = 'md',
  interactiveHint,
}) => {
  const [particles, setParticles] = useState<FloatingParticle[]>([]);
  const [bounce, setBounce] = useState(false);

  const handlePress = () => {
    setBounce(true);
    setTimeout(() => setBounce(false), 240);

    const newParticle: FloatingParticle = {
      id: Date.now() + Math.random(),
      x: 32 + Math.random() * 36,
      kind: Math.random() > 0.45 ? 'star' : 'spark',
    };
    setParticles((prev) => [...prev.slice(-4), newParticle]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
    }, 1200);

    onClick?.();
  };

  const sizeClass =
    size === 'lg'
      ? 'w-52 h-52 sm:w-60 sm:h-60'
      : size === 'sm'
      ? 'w-28 h-28'
      : 'w-40 h-40 sm:w-44 sm:h-44';

  const isBlushing =
    expression === 'shy-letter' ||
    expression === 'tos' ||
    expression === 'drink' ||
    expression === 'hug';

  return (
    <div className="relative inline-flex flex-col items-center select-none">
      {/* Floating feedback particles */}
      <div className="pointer-events-none absolute inset-0 overflow-visible z-20">
        {particles.map((p) => (
          <span
            key={p.id}
            style={{ left: `${p.x}%`, top: '12%' }}
            className="absolute animate-float-up text-[#E9B872]"
            aria-hidden="true"
          >
            {p.kind === 'star' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 6.6L21 9.3l-5 4.4 1.5 6.6L12 16.8l-5.5 3.5L8 13.7l-5-4.4 6.6-.7L12 2z" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D96B6B" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8" />
              </svg>
            )}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={handlePress}
        aria-label={interactiveHint || 'Klik karakter untuk pengingat receh'}
        className={`group relative cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B6B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0] transition-transform duration-200 ${
          bounce ? 'scale-95' : 'hover:scale-[1.03]'
        }`}
      >
        <svg
          viewBox="0 0 240 240"
          className={`${sizeClass} animate-cozy-float drop-shadow-sm`}
          role="img"
          aria-label="Avatar karakter virtual diriku"
        >
          {/* Soft ambient backdrop circle */}
          <circle
            cx="120"
            cy="126"
            r="96"
            fill={
              expression === 'cozy-night'
                ? '#E7ECE7'
                : expression === 'hug'
                ? '#F7EAE3'
                : expression === 'focus'
                ? '#EDEAE4'
                : '#F4ECE1'
            }
          />

          {/* Cozy supportive stars when mode butuh teman or hug */}
          {(expression === 'cozy-night' || expression === 'hug') && (
            <g opacity="0.85">
              <circle cx="58" cy="64" r="3" fill="#E9B872" />
              <circle cx="182" cy="58" r="2.5" fill="#688F7A" />
              <circle cx="170" cy="44" r="2" fill="#E9B872" />
            </g>
          )}

          {/* High-five burst marks */}
          {expression === 'tos' && (
            <g stroke="#E9B872" strokeWidth="3" strokeLinecap="round">
              <line x1="186" y1="92" x2="198" y2="82" />
              <line x1="194" y1="108" x2="208" y2="106" />
              <line x1="188" y1="124" x2="200" y2="132" />
            </g>
          )}

          {/* Fluffy tail */}
          <path
            d="M168 176c20-8 34-26 24-42-8-12-26-4-32 14"
            fill="#E8A588"
            stroke="#3B2E28"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M180 156c6-6 9-12 6-18"
            stroke="#FAF6F0"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Ears */}
          <g>
            <path
              d="M66 86 C52 54, 72 36, 94 60 Z"
              fill="#E8A588"
              stroke="#3B2E28"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M71 78 C64 60, 74 50, 86 63 Z" fill="#F9DFD2" />
            <path
              d="M174 86 C188 54, 168 36, 146 60 Z"
              fill="#E8A588"
              stroke="#3B2E28"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M169 78 C176 60, 166 50, 154 63 Z" fill="#F9DFD2" />
          </g>

          {/* Headphones in Focus Mode */}
          {expression === 'focus' && (
            <g>
              <path
                d="M56 106 C56 54, 184 54, 184 106"
                fill="none"
                stroke="#688F7A"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <rect
                x="45"
                y="96"
                width="16"
                height="28"
                rx="8"
                fill="#688F7A"
                stroke="#3B2E28"
                strokeWidth="3"
              />
              <rect
                x="179"
                y="96"
                width="16"
                height="28"
                rx="8"
                fill="#688F7A"
                stroke="#3B2E28"
                strokeWidth="3"
              />
            </g>
          )}

          {/* Main Chubby Body */}
          <path
            d="M72 150 C68 192, 82 208, 120 208 C158 208, 172 192, 168 150 C165 130, 75 130, 72 150 Z"
            fill="#FFFDF9"
            stroke="#3B2E28"
            strokeWidth="3.5"
          />

          {/* Casual Hoodie / Cozy Scarf Sweater */}
          <path
            d="M76 156 C92 164, 148 164, 164 156 C168 188, 154 206, 120 206 C86 206, 72 188, 76 156 Z"
            fill={
              expression === 'cozy-night'
                ? '#B9CFC2'
                : expression === 'hug'
                ? '#E9C5B5'
                : '#E7D8C9'
            }
            stroke="#3B2E28"
            strokeWidth="3"
          />

          {/* Round Head */}
          <ellipse
            cx="120"
            cy="108"
            rx="62"
            ry="52"
            fill="#FFFDF9"
            stroke="#3B2E28"
            strokeWidth="3.5"
          />

          {/* Forehead patch */}
          <path
            d="M95 60 C110 54, 130 54, 145 60 C138 74, 126 78, 120 78 C114 78, 102 74, 95 60 Z"
            fill="#E8A588"
          />

          {/* Sweat drop on shy-letter (cengengesan malu) */}
          {expression === 'shy-letter' && (
            <path
              d="M168 78 C173 86, 174 93, 168 95 C162 93, 163 86, 168 78 Z"
              fill="#9CC6D9"
              stroke="#3B2E28"
              strokeWidth="2"
            />
          )}

          {/* Cheeks */}
          <ellipse
            cx="82"
            cy="118"
            rx={isBlushing ? 11 : 8.5}
            ry={isBlushing ? 6.5 : 5}
            fill="#F2A3A3"
            opacity={isBlushing ? 0.78 : 0.55}
          />
          <ellipse
            cx="158"
            cy="118"
            rx={isBlushing ? 11 : 8.5}
            ry={isBlushing ? 6.5 : 5}
            fill="#F2A3A3"
            opacity={isBlushing ? 0.78 : 0.55}
          />

          {/* Eyes based on expression */}
          {expression === 'happy' ||
          expression === 'tos' ||
          expression === 'drink' ||
          expression === 'hug' ? (
            <g fill="none" stroke="#3B2E28" strokeWidth="3.5" strokeLinecap="round">
              <path d="M84 106 C88 97, 98 97, 102 106" />
              <path d="M138 106 C142 97, 152 97, 156 106" />
            </g>
          ) : expression === 'shy-letter' ? (
            /* Cengengesan malu: happy squinted eyes + awkward eyebrows */
            <g fill="none" stroke="#3B2E28" strokeWidth="3.2" strokeLinecap="round">
              <path d="M84 106 C88 98, 98 98, 102 106" />
              <path d="M138 106 C142 98, 152 98, 156 106" />
              <path d="M82 91 L97 88" strokeWidth="2.4" />
              <path d="M158 91 L143 88" strokeWidth="2.4" />
            </g>
          ) : expression === 'playful' ? (
            /* Ekspresi kocak ngelawak */
            <g>
              <circle cx="93" cy="104" r="6" fill="#3B2E28" />
              <circle cx="95" cy="102" r="2" fill="#FFFDF9" />
              <path
                d="M138 102 L154 106 L138 110"
                fill="none"
                stroke="#3B2E28"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : expression === 'focus' ? (
            /* Muka serius ngerjain tugas */
            <g>
              <circle cx="93" cy="105" r="5.5" fill="#3B2E28" />
              <circle cx="95" cy="103" r="1.8" fill="#FFFDF9" />
              <circle cx="147" cy="105" r="5.5" fill="#3B2E28" />
              <circle cx="149" cy="103" r="1.8" fill="#FFFDF9" />
              {/* Determined eyebrows */}
              <path
                d="M82 92 L102 97"
                stroke="#3B2E28"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M158 92 L138 97"
                stroke="#3B2E28"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ) : expression === 'cozy-night' ? (
            <g fill="none" stroke="#3B2E28" strokeWidth="3.2" strokeLinecap="round">
              <path d="M84 105 C89 109, 97 109, 102 105" />
              <path d="M138 105 C143 109, 151 109, 156 105" />
            </g>
          ) : (
            <g>
              <circle cx="93" cy="104" r="6" fill="#3B2E28" />
              <circle cx="95" cy="102" r="2.2" fill="#FFFDF9" />
              <circle cx="147" cy="104" r="6" fill="#3B2E28" />
              <circle cx="149" cy="102" r="2.2" fill="#FFFDF9" />
            </g>
          )}

          {/* Round Study Glasses in Focus Mode */}
          {expression === 'focus' && (
            <g fill="none" stroke="#3B2E28" strokeWidth="2.6">
              <circle cx="93" cy="105" r="14" fill="#FFFDF9" fillOpacity="0.2" />
              <circle cx="147" cy="105" r="14" fill="#FFFDF9" fillOpacity="0.2" />
              <line x1="107" y1="105" x2="133" y2="105" />
            </g>
          )}

          {/* Tiny Nose & Mouth */}
          <ellipse cx="120" cy="113" rx="4.2" ry="3" fill="#3B2E28" />
          {expression === 'shy-letter' ? (
            /* Cengengesan grin */
            <path
              d="M108 119 Q120 130 132 119 Z"
              fill="#F7C7C0"
              stroke="#3B2E28"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          ) : expression === 'playful' ? (
            /* Cheeky tongue out */
            <g>
              <path
                d="M110 119 C114 124, 126 124, 130 119"
                fill="none"
                stroke="#3B2E28"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M117 122 C117 130, 125 130, 125 122"
                fill="#F08A8A"
                stroke="#3B2E28"
                strokeWidth="2.2"
              />
            </g>
          ) : expression === 'focus' ? (
            /* Serious straight focused mouth */
            <line
              x1="113"
              y1="122"
              x2="127"
              y2="122"
              stroke="#3B2E28"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M111 119 C114 124, 120 123, 120 119 C120 123, 126 124, 129 119"
              fill="none"
              stroke="#3B2E28"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Arms & Props based on expression */}
          {expression === 'shy-letter' ? (
            <g>
              {/* Friendly letter with star sticker */}
              <rect
                x="82"
                y="148"
                width="76"
                height="48"
                rx="8"
                fill="#FFF8EE"
                stroke="#3B2E28"
                strokeWidth="3"
              />
              <path
                d="M84 150 L120 176 L156 150"
                fill="none"
                stroke="#3B2E28"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <circle cx="120" cy="174" r="8.5" fill="#E9B872" />
              <path
                d="M120 168.5l1.4 3.5 3.8.3-2.9 2.5.9 3.7-3.2-2-3.2 2 .9-3.7-2.9-2.5 3.8-.3z"
                fill="#FFFDF9"
              />
              <ellipse
                cx="82"
                cy="168"
                rx="11"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3"
              />
              <ellipse
                cx="158"
                cy="168"
                rx="11"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3"
              />
            </g>
          ) : expression === 'tos' ? (
            <g>
              {/* Left paw down */}
              <ellipse
                cx="82"
                cy="168"
                rx="11"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3"
              />
              {/* Raised high-five paw */}
              <path
                d="M158 158 C174 140, 184 122, 174 106 C168 100, 158 108, 156 122 L152 148"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <ellipse cx="168" cy="116" rx="4" ry="5" fill="#F2A3A3" opacity="0.7" />
            </g>
          ) : expression === 'drink' ? (
            <g>
              {/* Iced Coffee / Boba Cup */}
              <path
                d="M104 156 L136 156 L132 194 L108 194 Z"
                fill="#E9B872"
                stroke="#3B2E28"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <rect
                x="101"
                y="151"
                width="38"
                height="7"
                rx="3.5"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="2.6"
              />
              {/* Straw */}
              <path
                d="M123 151 L130 132"
                stroke="#688F7A"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Boba pearls */}
              <circle cx="114" cy="186" r="2.8" fill="#3B2E28" />
              <circle cx="122" cy="187" r="2.8" fill="#3B2E28" />
              <circle cx="127" cy="183" r="2.8" fill="#3B2E28" />
              <ellipse
                cx="100"
                cy="172"
                rx="10"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="2.8"
              />
              <ellipse
                cx="140"
                cy="172"
                rx="10"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="2.8"
              />
            </g>
          ) : expression === 'focus' ? (
            <g>
              {/* Mini Laptop / Book */}
              <rect
                x="92"
                y="162"
                width="56"
                height="34"
                rx="6"
                fill="#688F7A"
                stroke="#3B2E28"
                strokeWidth="2.8"
              />
              <circle cx="120" cy="179" r="3.5" fill="#FFFDF9" />
              <ellipse
                cx="92"
                cy="174"
                rx="10"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="2.8"
              />
              <ellipse
                cx="148"
                cy="174"
                rx="10"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="2.8"
              />
            </g>
          ) : expression === 'hug' ? (
            <g>
              {/* Open comforting friend hug arms */}
              <path
                d="M72 152 C46 140, 44 166, 68 174"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M168 152 C194 140, 196 166, 172 174"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Cozy warm scarf knot */}
              <path
                d="M94 152 Q120 164 146 152"
                fill="none"
                stroke="#C97B63"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M114 158 L110 178 M126 158 L130 176"
                stroke="#C97B63"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g>
              <ellipse
                cx="82"
                cy="168"
                rx="11"
                ry="8"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3"
              />
              <path
                d="M164 162 C180 148, 188 158, 174 172"
                fill="#FFFDF9"
                stroke="#3B2E28"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>
      </button>
    </div>
  );
};
