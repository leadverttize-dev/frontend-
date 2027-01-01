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
  const lGradId = `leadvertize-l-${idSuffix}`;
  const pathGradId = `leadvertize-path-${idSuffix}`;
  const size = compact ? 34 : 40;
  const isDarkBg = tone === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Faithful vector mark matching the Leadvertize brand logo */}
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
            id={lGradId}
            x1="10"
            y1="8"
            x2="38"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2F76F6" />
            <stop offset="52%" stopColor="#143A78" />
            <stop offset="100%" stopColor="#2F76F6" />
          </linearGradient>
          <linearGradient
            id={pathGradId}
            x1="15"
            y1="33"
            x2="36"
            y2="13"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6BA0FA" />
            <stop offset="55%" stopColor="#5BB0D8" />
            <stop offset="100%" stopColor="#3BBAB6" />
          </linearGradient>
        </defs>

        {/* Rounded L frame */}
        <path
          d="M11 8v27a5 5 0 0 0 5 5h23"
          stroke={`url(#${lGradId})`}
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Rising connector bar */}
        <path
          d="M16 33 L26.5 22.5 L36.5 13"
          stroke={`url(#${pathGradId})`}
          strokeWidth="3.8"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* 3 rising brand nodes: Royal Blue -> Ocean Blue -> Vibrant Teal */}
        <circle cx="16" cy="33" r="4.5" fill="#2F76F6" />
        <circle cx="26.5" cy="22.5" r="4.6" fill="#2B95C6" />
        <circle cx="36.5" cy="13" r="5.2" fill="#139E9B" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.15rem] font-extrabold tracking-[0.015em] ${
            isDarkBg ? "text-white" : "text-ink"
          }`}
        >
          LEADVERTIZE
        </span>
        <span
          className={`mt-1 text-[0.56rem] font-bold uppercase tracking-[0.21em] ${
            isDarkBg ? "text-brand-teal-light" : "text-brand-teal"
          }`}
        >
          Revenue Operations
        </span>
      </span>
    </span>
  );
}
