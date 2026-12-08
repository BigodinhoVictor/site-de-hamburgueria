interface CulinaryArtCardProps {
  variant: 'elixir' | 'vet' | 'cama';
}

export function CulinaryArtCard({ variant }: CulinaryArtCardProps) {
  return (
    <div className="w-full h-full bg-[#EEF3F9] relative flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-700 ease-out">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,0.14),rgba(2,132,199,0.04)_48%,transparent_75%)]"
      />

      {variant === 'elixir' && (
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] max-h-[200px] relative z-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sapphireGlassGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="202" rx="54" ry="8" fill="rgba(15,23,42,0.14)" />
          <rect
            x="126"
            y="84"
            width="68"
            height="112"
            rx="12"
            fill="url(#sapphireGlassGrad)"
            stroke="#0284C7"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <rect x="146" y="62" width="28" height="22" rx="3" fill="#0F172A" />
          <rect x="152" y="42" width="16" height="20" rx="2" fill="#334155" />
          <line
            x1="168"
            y1="48"
            x2="188"
            y2="46"
            stroke="#0284C7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect
            x="136"
            y="108"
            width="48"
            height="58"
            rx="2"
            fill="#FFFFFF"
            fillOpacity="0.94"
            stroke="#0284C7"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle
            cx="160"
            cy="128"
            r="9"
            fill="none"
            stroke="#0284C7"
            strokeWidth="1.25"
          />
          <line
            x1="146"
            y1="148"
            x2="174"
            y2="148"
            stroke="#0F172A"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line
            x1="150"
            y1="155"
            x2="170"
            y2="155"
            stroke="#64748B"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
        </svg>
      )}

      {variant === 'vet' && (
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] max-h-[200px] relative z-10"
          aria-hidden="true"
        >
          <ellipse cx="160" cy="196" rx="70" ry="10" fill="rgba(15,23,42,0.12)" />
          <path
            d="M112 66 C112 118, 126 142, 160 142 C194 142, 208 118, 208 66"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="112" cy="62" r="5" fill="#0F172A" />
          <circle cx="208" cy="62" r="5" fill="#0F172A" />
          <path
            d="M160 142 L160 166 C160 182, 188 186, 198 172"
            fill="none"
            stroke="#0F172A"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="204"
            cy="160"
            r="16"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="1.6"
          />
          <circle cx="204" cy="160" r="6" fill="#0EA5E9" />
          <path
            d="M148 92 L172 92 M160 80 L160 104"
            stroke="#0284C7"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'cama' && (
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] max-h-[200px] relative z-10"
          aria-hidden="true"
        >
          <ellipse cx="160" cy="186" rx="88" ry="14" fill="rgba(15,23,42,0.14)" />
          <rect
            x="78"
            y="108"
            width="164"
            height="64"
            rx="24"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect
            x="98"
            y="122"
            width="124"
            height="36"
            rx="16"
            fill="#E2ECF7"
            stroke="#0EA5E9"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </svg>
      )}
    </div>
  );
}
