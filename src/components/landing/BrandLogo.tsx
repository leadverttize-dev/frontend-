import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  tone?: "light" | "dark";
  idSuffix?: string;
}

export function BrandLogo({
  compact = false,
  tone = "light",
  idSuffix = "nav",
}: BrandLogoProps) {
  const gradId = `leadvertize-em-${idSuffix}`;
  const size = compact ? 34 : 38;
  const isDarkBg = tone === "dark";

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
            <stop stopColor={isDarkBg ? "#34D399" : "#0B1215"} />
            <stop offset="0.55" stopColor="#059669" />
            <stop offset="1" stopColor="#C89B3C" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={isDarkBg ? "rgba(255,255,255,0.06)" : "#0B1215"}
          stroke={isDarkBg ? "rgba(255,255,255,0.14)" : "none"}
        />
        <path
          d="M14 12v20a3 3 0 0 0 3 3h18"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M19 29 L26 22 L33 15"
          stroke={`url(#${gradId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="29" r="3" fill="#34D399" />
        <circle cx="26" cy="22" r="3" fill="#10B981" />
        <circle cx="33.5" cy="14.5" r="3.4" fill="#E5B95C" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.1rem] font-extrabold tracking-[0.02em] ${
            isDarkBg ? "text-white" : "text-obsidian"
          }`}
        >
          LEADVERTIZE
        </span>
        <span
          className={`mt-1 text-[0.56rem] font-bold uppercase tracking-[0.22em] ${
            isDarkBg ? "text-emerald-400" : "text-emerald-deep"
          }`}
        >
          Revenue Operations
        </span>
      </span>
    </span>
  );
}
