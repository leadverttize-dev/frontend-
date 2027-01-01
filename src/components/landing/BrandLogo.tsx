import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  tone?: "light" | "dark";
}

export function BrandLogo({ compact = false, tone = "light" }: BrandLogoProps) {
  const size = compact ? 30 : 34;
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
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="11"
          className={isDarkBg ? "fill-[#16333D]" : "fill-[#0B2027] dark:fill-[#16333D]"}
        />
        <path
          d="M14 13v18a4 4 0 0 0 4 4h16"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 29.5 L26.5 22.5 L33.5 15.5"
          stroke="#C8F560"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="19.5" cy="29.5" r="3" fill="#D9EEF0" />
        <circle cx="26.5" cy="22.5" r="3.1" fill="#C8F560" />
        <circle cx="33.5" cy="15.5" r="3.5" fill="#FF6B4A" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.12rem] font-bold tracking-[-0.02em] ${
            isDarkBg ? "text-white" : "text-petrol"
          }`}
        >
          Leadvertize
        </span>
      </span>
    </span>
  );
}
