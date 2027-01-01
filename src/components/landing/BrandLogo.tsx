import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  idSuffix?: string;
}

export function BrandLogo({ compact = false, idSuffix = "nav" }: BrandLogoProps) {
  const gradId = `leadvertize-grad-${idSuffix}`;
  const size = compact ? 36 : 42;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="4"
            y1="44"
            x2="44"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#173C70" />
            <stop offset="0.55" stopColor="#3478F6" />
            <stop offset="1" stopColor="#16A6A1" />
          </linearGradient>
        </defs>
        <path
          d="M10 6v30a4 4 0 0 0 4 4h24"
          stroke={`url(#${gradId})`}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M15 33 L26 22 L35 13"
          stroke={`url(#${gradId})`}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
        <circle cx="15" cy="33" r="4.4" fill="#3478F6" />
        <circle cx="26" cy="22" r="4.4" fill="#2B93C9" />
        <circle cx="36" cy="12" r="5" fill="#16A6A1" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.22rem] font-extrabold tracking-[0.015em] text-ink">
          LEADVERTIZE
        </span>
        <span className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.22em] text-teal">
          Revenue Operations
        </span>
      </span>
    </span>
  );
}
