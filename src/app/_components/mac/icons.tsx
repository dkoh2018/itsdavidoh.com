"use client";

import { useId } from "react";

type IconProps = {
  className?: string;
};

export function AppleMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M11.2 8.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.1 0-2.3-.9-2.3-3.8zm-2.1-6.1c.6-.7 1-1.7.9-2.7-1 0-2.1.6-2.8 1.4-.6.7-1.1 1.7-.9 2.6 1.1.1 2.2-.5 2.8-1.3z"
      />
    </svg>
  );
}

export function SearchMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.2 10.2L13.4 13.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function VolumeMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M2 6.2h2.4L7.2 4v8L4.4 9.8H2z" />
      <path d="M9.2 6.2c.8.7.8 2.9 0 3.6M11 4.8c1.6 1.4 1.6 5 0 6.4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function DriveIcon({ className }: IconProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f7f7f4" />
          <stop offset="0.45" stopColor="#d4d4cf" />
          <stop offset="1" stopColor="#9c9c96" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cfcfca" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="50" rx="18" ry="4" fill="#000" opacity="0.18" />
      <path fill={`url(#${id}-face)`} d="M12 20h40l-3 28H15z" />
      <rect x="12" y="14" width="40" height="14" rx="2.5" fill={`url(#${id}-top)`} />
      <rect x="16" y="18" width="16" height="5" rx="1" fill="#5c5c58" opacity="0.35" />
      <circle cx="44" cy="21" r="2.4" fill="#3a3a38" />
      <circle cx="44" cy="21" r="0.9" fill="#eee" />
      <path d="M15 40h34" stroke="#fff" strokeOpacity="0.35" />
    </svg>
  );
}

export function IpodIcon({ className }: IconProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-shell`} x1="0.2" x2="0.9" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.38" stopColor="#f3f3f0" />
          <stop offset="0.72" stopColor="#dcdcd6" />
          <stop offset="1" stopColor="#b4b4ae" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d8d8d2" />
          <stop offset="1" stopColor="#8e8e88" />
        </linearGradient>
        <linearGradient id={`${id}-wheel`} x1="0.3" x2="0.7" y1="0" y2="1">
          <stop offset="0" stopColor="#f0f0ec" />
          <stop offset="0.55" stopColor="#d0d0ca" />
          <stop offset="1" stopColor="#a8a8a2" />
        </linearGradient>
        <radialGradient id={`${id}-lcd`} cx="50%" cy="28%" r="78%">
          <stop offset="0" stopColor="#b7d0a6" />
          <stop offset="1" stopColor="#5f7a52" />
        </radialGradient>
        <linearGradient id={`${id}-gloss`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="60" rx="16" ry="2.6" fill="#000" opacity="0.22" />
      <rect x="15.5" y="5.4" width="35" height="54.2" rx="8" fill={`url(#${id}-edge)`} />
      <rect x="13.5" y="3.2" width="35" height="54.2" rx="8" fill={`url(#${id}-shell)`} stroke="#c8c8c2" strokeWidth="0.4" />
      <path
        d="M16.4 11c0-4.4 3.4-7.2 8.2-7.2h13.4c4.6 0 8 2.6 8 7 0 5.6-5.2 9.4-14.8 9.4S16.4 16.6 16.4 11z"
        fill={`url(#${id}-gloss)`}
      />
      <path d="M15.4 14c.2-6 4.2-9.4 9.4-9.4" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
      <rect x="18.2" y="8.4" width="25.6" height="16.6" rx="2.2" fill="#1c1c1a" />
      <rect x="19.4" y="9.6" width="23.2" height="14" rx="1.3" fill={`url(#${id}-lcd)`} />
      <path d="M21.2 13.4h10.6M21.2 16.2h14M21.2 19h8" stroke="#2d3f28" strokeWidth="0.7" strokeLinecap="round" opacity="0.35" />
      <circle cx="32" cy="41.4" r="12.2" fill="#9d9d97" opacity="0.35" />
      <circle cx="32" cy="40.6" r="11.6" fill={`url(#${id}-wheel)`} />
      <circle cx="32" cy="40.6" r="11.6" fill="none" stroke="#fff" strokeWidth="0.7" opacity="0.45" />
      <circle cx="32" cy="40.6" r="10.4" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="1.6" />
      <circle cx="32" cy="40.6" r="4.5" fill="#f7f7f3" stroke="#b8b8b2" strokeWidth="0.6" />
      <circle cx="32" cy="39.4" r="3.1" fill="#fff" opacity="0.5" />
      <text x="32" y="32.2" textAnchor="middle" fontSize="3.2" fill="#6e6e68" fontFamily="Helvetica, Arial, sans-serif">
        MENU
      </text>
      <polygon points="22.2,40.6 24.4,39.2 24.4,42" fill="#6e6e68" />
      <polygon points="41.8,40.6 39.6,39.2 39.6,42" fill="#6e6e68" />
      <polygon points="32,49.6 30.6,47.4 33.4,47.4" fill="#6e6e68" />
    </svg>
  );
}

export function NotesIcon({ className }: IconProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-pad`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff4a8" />
          <stop offset="1" stopColor="#e8c84a" />
        </linearGradient>
      </defs>
      <rect x="12" y="8" width="40" height="48" rx="6" fill={`url(#${id}-pad)`} />
      <rect x="12" y="8" width="40" height="12" rx="6" fill="#f0d45c" />
      <path d="M20 28h24M20 36h24M20 44h16" stroke="#7a6a28" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-env`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c5d8f0" />
        </linearGradient>
      </defs>
      <rect x="8" y="16" width="48" height="32" rx="4" fill={`url(#${id}-env)`} stroke="#7aa0c8" />
      <path d="M8 20l24 16 24-16" fill="none" stroke="#4a7aaa" strokeWidth="1.8" />
    </svg>
  );
}

export function FinderIcon({ className }: IconProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f7fb" />
          <stop offset="0.48" stopColor="#7eb7e6" />
          <stop offset="1" stopColor="#2f6eaa" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="26" fill={`url(#${id}-face)`} />
      <path d="M18 28c4-11 24-11 28 0" fill="#1a1a18" />
      <path d="M20 39c4 8 20 8 24 0" fill="none" stroke="#1a1a18" strokeWidth="2.6" />
      <circle cx="24" cy="30" r="2.3" fill="#f7f7f5" />
      <circle cx="40" cy="30" r="2.3" fill="#f7f7f5" />
      <path d="M14 18c8-8 28-8 36 0" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
    </svg>
  );
}

export function ZenWallpaper() {
  return (
    <svg className="mac-wallpaper-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="zen-base" cx="50%" cy="45%" r="88%">
          <stop offset="0" stopColor="#c6bd88" />
          <stop offset="0.55" stopColor="#a89d6a" />
          <stop offset="1" stopColor="#8a8058" />
        </radialGradient>
        <filter id="zen-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" seed="7" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#zen-base)" />
      {Array.from({ length: 16 }, (_, i) => {
        const r = 40 + i * 30;
        return (
          <ellipse
            key={`c${i}`}
            cx="780"
            cy="430"
            rx={r * 1.15}
            ry={r * 0.82}
            fill="none"
            stroke="#5a5338"
            strokeOpacity="0.24"
            strokeWidth="3"
          />
        );
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const r = 16 + i * 15;
        return (
          <ellipse
            key={`corner${i}`}
            cx="1505"
            cy="72"
            rx={r}
            ry={r * 0.7}
            fill="none"
            stroke="#5a5338"
            strokeOpacity="0.28"
            strokeWidth="2.4"
          />
        );
      })}
      {Array.from({ length: 36 }, (_, i) => (
        <path
          key={`w${i}`}
          d={`M-40 ${-10 + i * 30} Q 400 ${-40 + i * 30}, 900 ${20 + i * 28} T 1700 ${-8 + i * 30}`}
          fill="none"
          stroke="#4a442e"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
      ))}
      <rect width="1600" height="1000" filter="url(#zen-grain)" opacity="0.24" />
    </svg>
  );
}
