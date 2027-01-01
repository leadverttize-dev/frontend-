import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={
        isCentered
          ? "mx-auto mb-12 max-w-[44rem] text-center lg:mb-14"
          : "mb-12 max-w-[44rem] lg:mb-14"
      }
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-teal ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span
          className="h-[2.5px] w-7 rounded-full bg-gradient-to-r from-electric to-teal"
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
        {isCentered && (
          <span
            className="h-[2.5px] w-7 rounded-full bg-gradient-to-r from-teal to-electric"
            aria-hidden="true"
          />
        )}
      </div>
      <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] text-ink sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.06rem]">
          {description}
        </p>
      )}
    </div>
  );
}
