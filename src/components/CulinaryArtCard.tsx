interface CulinaryArtCardProps {
  variant: 'gelato' | 'negroni' | 'coldbrew';
}

export function CulinaryArtCard({ variant }: CulinaryArtCardProps) {
  return (
    <div className="w-full h-full bg-[#0F0F12] relative flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-700 ease-out">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,160,89,0.16),rgba(226,194,133,0.05)_45%,transparent_75%)]"
      />

      {variant === 'negroni' && (
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] max-h-[200px] relative z-10 contrast-[1.05] brightness-[0.95]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="negroniAmber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5A059" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#6E401B" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="198" rx="68" ry="10" fill="rgba(0,0,0,0.72)" />
          <path
            d="M110 82 L118 186 C118 193 136 196 160 196 C184 196 202 193 202 186 L210 82 Z"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(226,194,133,0.35)"
            strokeWidth="1.25"
          />
          <path
            d="M115 116 L120 183 C120 189 138 192 160 192 C182 192 200 189 200 183 L205 116 Z"
            fill="url(#negroniAmber)"
          />
          <rect
            x="136"
            y="108"
            width="44"
            height="44"
            rx="4"
            transform="rotate(-8 158 130)"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <circle
            cx="188"
            cy="112"
            r="16"
            fill="#E2C285"
            fillOpacity="0.82"
            stroke="#2B1C0E"
            strokeWidth="2"
          />
          <path
            d="M142 64 C132 48, 152 38, 144 22"
            fill="none"
            stroke="rgba(226,194,133,0.28)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M166 70 C158 54, 178 44, 168 26"
            fill="none"
            stroke="rgba(197,160,89,0.4)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'coldbrew' && (
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] max-h-[200px] relative z-10 contrast-[1.05] brightness-[0.95]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="coffeeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B2516" />
              <stop offset="55%" stopColor="#1A120C" />
              <stop offset="100%" stopColor="#C5A059" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="204" rx="54" ry="8" fill="rgba(0,0,0,0.72)" />
          <path
            d="M124 44 L130 194 C130 199 144 202 160 202 C176 202 190 199 190 194 L196 44 Z"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(226,194,133,0.32)"
            strokeWidth="1.25"
          />
          <path
            d="M127 72 L132 192 C132 196 144 198 160 198 C176 198 188 196 188 192 L193 72 Z"
            fill="url(#coffeeGrad)"
          />
          <ellipse
            cx="160"
            cy="72"
            rx="33"
            ry="6"
            fill="#E2C285"
            fillOpacity="0.4"
          />
          <line
            x1="176"
            y1="30"
            x2="154"
            y2="180"
            stroke="rgba(226,194,133,0.5)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="146" cy="148" r="2.5" fill="rgba(226,194,133,0.75)" />
          <circle cx="170" cy="128" r="2" fill="rgba(197,160,89,0.65)" />
          <circle cx="155" cy="108" r="1.8" fill="rgba(255,255,255,0.45)" />
        </svg>
      )}

      {variant === 'gelato' && (
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] max-h-[200px] relative z-10 contrast-[1.05] brightness-[0.95]"
          aria-hidden="true"
        >
          <ellipse cx="160" cy="190" rx="76" ry="12" fill="rgba(0,0,0,0.75)" />
          <path
            d="M96 128 C96 168 122 186 160 186 C198 186 224 168 224 128 Z"
            fill="#161619"
            stroke="rgba(226,194,133,0.28)"
            strokeWidth="1.25"
          />
          <circle cx="144" cy="116" r="28" fill="#6F8C58" />
          <circle cx="176" cy="118" r="26" fill="#5A7447" />
          <circle cx="160" cy="96" r="27" fill="#819E68" />
          <circle cx="152" cy="86" r="3" fill="#E2C285" />
          <circle cx="168" cy="92" r="2.5" fill="#C5A059" />
          <circle cx="138" cy="106" r="2.5" fill="#E2C285" />
          <path
            d="M174 82 L214 50"
            stroke="rgba(226,194,133,0.85)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
