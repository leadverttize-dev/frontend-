import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  tone?: "light" | "dark";
  idSuffix?: string;
}

export function BrandLogo({
  compact = false,
  tone = "light",
}: BrandLogoProps) {
  const size = compact ? 32 : 38;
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
          rx="13"
          fill={isDarkBg ? "#173843" : "#0B2027"}
        />
        <path
          d="M14 12v19a4 4 0 0 0 4 4h17"
          stroke="#FFFFFF"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 29.5 L26.5 22.5 L33.5 15.5"
          stroke="#C8F560"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="19.5" cy="29.5" r="3.2" fill="#D9EEF0" />
        <circle cx="26.5" cy="22.5" r="3.3" fill="#C8F560" />
        <circle cx="33.5" cy="15.5" r="3.8" fill="#FF6B4A" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.18rem] font-bold tracking-[-0.02em] ${
            isDarkBg ? "text-white" : "text-petrol"
          }`}
        >
          Leadvertize
        </span>
        <span
          className={`mt-0.5 text-[0.58rem] font-bold uppercase tracking-[0.18em] ${
            isDarkBg ? "text-lime" : "text-coral-deep"
          }`}
        >
          Revenue Operations
        </span>
      </span>
    </span>
  );
}
