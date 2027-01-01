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
  const size = compact ? 30 : 34;
  const isDarkBg = tone === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Geometric L-node brand mark harmonized cleanly with the editorial palette */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M11 8v27a5 5 0 0 0 5 5h23"
          stroke={isDarkBg ? "#FAF8F3" : "#141413"}
          strokeWidth="5.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 33 L26.5 22.5 L36.5 13"
          stroke={isDarkBg ? "#E87A5D" : "#C84B31"}
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="16" cy="33" r="4.3" fill={isDarkBg ? "#FAF8F3" : "#141413"} />
        <circle cx="26.5" cy="22.5" r="4.4" fill="#B68A3A" />
        <circle
          cx="36.5"
          cy="13"
          r="5"
          fill={isDarkBg ? "#E87A5D" : "#C84B31"}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial text-[1.22rem] font-semibold tracking-[-0.02em] ${
            isDarkBg ? "text-paper" : "text-espresso"
          }`}
        >
          Leadvertize
        </span>
        <span
          className={`font-mono-tech mt-0.5 text-[0.55rem] uppercase tracking-[0.22em] ${
            isDarkBg ? "text-stone-400" : "text-stone-muted"
          }`}
        >
          RevOps · Real Estate
        </span>
      </span>
    </span>
  );
}
