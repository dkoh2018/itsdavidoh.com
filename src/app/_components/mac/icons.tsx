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
        <linearGradient id={`${id}-body`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d8d8d4" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="58" rx="10" ry="2.4" fill="#000" opacity="0.16" />
      <rect x="20" y="4" width="24" height="54" rx="5" fill={`url(#${id}-body)`} stroke="#b8b8b4" strokeWidth="1" />
      <rect x="23" y="8" width="18" height="16" rx="1.5" fill="#1c1c1a" />
      <rect x="24" y="9.5" width="16" height="7" rx="0.6" fill="#8ea89a" />
      <circle cx="32" cy="40" r="10" fill="#ecece8" stroke="#c8c8c4" />
      <circle cx="32" cy="40" r="3.4" fill="#f7f7f4" stroke="#c0c0bc" />
      <circle cx="32" cy="32.6" r="0.8" fill="#8a8a86" />
      <circle cx="32" cy="47.4" r="0.8" fill="#8a8a86" />
      <circle cx="24.6" cy="40" r="0.8" fill="#8a8a86" />
      <circle cx="39.4" cy="40" r="0.8" fill="#8a8a86" />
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
        <radialGradient id="zen-base" cx="48%" cy="42%" r="70%">
          <stop offset="0" stopColor="#8a8d70" />
          <stop offset="0.45" stopColor="#6e7358" />
          <stop offset="1" stopColor="#4a4e3c" />
        </radialGradient>
        <filter id="zen-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="7" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#zen-base)" />
      {Array.from({ length: 18 }, (_, i) => {
        const r = 46 + i * 28;
        return (
          <ellipse
            key={i}
            cx="780"
            cy="430"
            rx={r * 1.15}
            ry={r * 0.82}
            fill="none"
            stroke="#3f4334"
            strokeOpacity="0.28"
            strokeWidth="3"
          />
        );
      })}
      {Array.from({ length: 22 }, (_, i) => (
        <path
          key={`w${i}`}
          d={`M-40 ${120 + i * 42} Q 400 ${90 + i * 42}, 900 ${140 + i * 38} T 1700 ${110 + i * 40}`}
          fill="none"
          stroke="#2f3328"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
      ))}
      <rect width="1600" height="1000" filter="url(#zen-grain)" opacity="0.28" />
    </svg>
  );
}
