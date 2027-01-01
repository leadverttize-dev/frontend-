import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={
        isCentered
          ? "mx-auto mb-12 max-w-[44rem] text-center lg:mb-14"
          : "mb-11 max-w-[42rem] lg:mb-13"
      }
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.14em] ${
          isDark
            ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
            : "border-stone-line bg-white text-emerald-deep shadow-2xs"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isDark ? "bg-emerald-400" : "bg-emerald-brand"
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </span>

      <h2
        className={`mt-4 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.7rem] ${
          isDark ? "text-white" : "text-obsidian"
        }`}
      >
        {title}{" "}
        {accentWord && (
          <span
            className={`font-serif font-normal italic tracking-normal ${
              isDark ? "text-emerald-300" : "text-emerald-deep"
            }`}
          >
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.06rem] ${
            isDark ? "text-slate-300/90" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
