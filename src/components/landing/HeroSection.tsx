"use client";

import React, { useState } from "react";
import { ArrowRight, CalendarCheck2, RotateCcw, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onBookDemo: () => void;
  pilotCohortLabel: string;
}

interface ThreadMessage {
  sender: "ai" | "buyer" | "booked";
  label: string;
  text: string;
  meta: string;
}

const CONVERSATION_STEPS: ThreadMessage[] = [
  {
    sender: "ai",
    label: "Leadvertize · Approved Reactivation",
    text: "Hi Tariq — you enquired about 2BR Marina waterfront residences earlier this year. A new phase just opened with flexible handover terms. Still exploring?",
    meta: "Sent to 114-day dormant CRM lead",
  },
  {
    sender: "buyer",
    label: "Tariq A. · Past Portal Lead",
    text: "Yes, I was! Nobody followed up with me after my first enquiry.",
    meta: "Replied in 14 mins · automation paused",
  },
  {
    sender: "ai",
    label: "AI Sales Agent · Verified FAQ",
    text: "We’re here now. Are you looking for investment or end-use, and would a quick 15-minute call with our Marina advisor tomorrow work?",
    meta: "Grounded in approved agency facts",
  },
  {
    sender: "buyer",
    label: "Tariq A. · Qualified Investor",
    text: "Investment — budget around AED 2.4M. Book me for 11:00 AM Thursday.",
    meta: "Budget & intent captured cleanly",
  },
  {
    sender: "booked",
    label: "Appointment Booked & Confirmed",
    text: "Thu 11:00 AM GST · Handed to Senior Advisor with full brief",
    meta: "Reminder scheduled",
  },
];

export function HeroSection({
  onBookDemo,
  pilotCohortLabel,
}: HeroSectionProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const isComplete = visibleCount >= CONVERSATION_STEPS.length;

  const handleAdvance = () => {
    if (isComplete) {
      setVisibleCount(1);
    } else {
      setVisibleCount((prev) => Math.min(CONVERSATION_STEPS.length, prev + 1));
    }
  };

  return (
    <section id="top" className="bg-aqua pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Energetic Editorial Pitch (7 cols) */}
        <div className="lg:col-span-7">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border-2 border-petrol/15 bg-white px-4 py-1.5 text-xs font-bold text-petrol">
            <span
              className="animate-pulse-coral h-2.5 w-2.5 shrink-0 rounded-full bg-coral"
              aria-hidden="true"
            />
            <span className="truncate">{pilotCohortLabel}</span>
          </div>

          <h1 className="font-heading mt-6 text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-petrol sm:text-[3.65rem] lg:text-[4.3rem]">
            Turn Missed Opportunities Into{" "}
            <span className="inline-block rounded-2xl bg-lime px-3 pb-1 pt-0.5 text-petrol">
              Revenue.
            </span>
          </h1>

          <p className="mt-6 max-w-[35rem] text-base leading-[1.7] text-petrol/80 sm:text-[1.1rem]">
            Leadvertize helps real estate agencies and property developers{" "}
            <strong className="font-bold text-petrol">
              reactivate dormant CRM leads, qualify buyers with approved facts,
              and book confirmed appointments
            </strong>{" "}
            — with five connected AI engines working as one system.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-petrol bg-petrol px-7 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-petrol-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4 text-lime" aria-hidden="true" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border-2 border-petrol bg-white px-7 py-3 text-sm font-bold text-petrol transition-all hover:-translate-y-0.5 hover:bg-lime"
            >
              See How It Works
            </a>
          </div>

          {/* Crisp Proof Row */}
          <div className="mt-9 grid max-w-[540px] grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white p-4 shadow-card-aqua">
              <strong className="font-heading block text-2xl font-bold text-petrol sm:text-3xl">
                50
              </strong>
              <span className="mt-1 block text-xs font-semibold leading-snug text-petrol-muted">
                Real estate firms worked with
              </span>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-card-aqua">
              <strong className="font-heading block text-2xl font-bold text-petrol sm:text-3xl">
                8 yrs
              </strong>
              <span className="mt-1 block text-xs font-semibold leading-snug text-petrol-muted">
                Marketing &amp; RevOps experience
              </span>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-card-aqua">
              <strong className="font-heading block text-2xl font-bold text-petrol sm:text-3xl">
                5
              </strong>
              <span className="mt-1 block text-xs font-semibold leading-snug text-petrol-muted">
                Connected AI engines
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs font-semibold text-petrol-muted">
            Launching in Dubai, UAE → Expanding to the United Kingdom &amp; Pakistan.
          </p>
        </div>

        {/* Right Column: Interactive Petrol Phone Conversation Recovery Card (5 cols) */}
        <div className="lg:col-span-5">
          <div
            role="region"
            aria-label="Illustrative dormant lead reactivation conversation"
            className="shadow-petrol rounded-[36px] bg-petrol p-5 text-white sm:p-6"
          >
            {/* Device Header */}
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-petrol">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <strong className="font-heading block text-sm font-bold text-white">
                    Lead Recovery Thread
                  </strong>
                  <span className="text-[0.7rem] text-aqua/75">
                    Human-approved · Takeover ready
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.68rem] font-bold text-lime">
                {visibleCount}/{CONVERSATION_STEPS.length}
              </span>
            </div>

            {/* Interactive Message Stream */}
            <ol className="flex min-h-[345px] flex-col justify-end gap-2.5">
              {CONVERSATION_STEPS.slice(0, visibleCount).map((msg, idx) => {
                if (msg.sender === "booked") {
                  return (
                    <li
                      key={idx}
                      className="mt-1 flex items-center justify-center gap-2.5 rounded-2xl bg-coral px-4 py-3 text-left text-petrol"
                    >
                      <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <div className="leading-tight">
                        <strong className="font-heading block text-xs font-bold uppercase tracking-wide">
                          {msg.label}
                        </strong>
                        <span className="mt-0.5 block text-xs font-semibold text-petrol/90">
                          {msg.text}
                        </span>
                      </div>
                    </li>
                  );
                }

                const isBuyer = msg.sender === "buyer";
                return (
                  <li
                    key={idx}
                    className={`max-w-[90%] px-4 py-3 text-petrol ${
                      isBuyer
                        ? "self-end rounded-[22px_22px_6px_22px] bg-lime"
                        : "self-start rounded-[22px_22px_22px_6px] bg-white"
                    }`}
                  >
                    <span className="block text-[0.64rem] font-bold uppercase tracking-wider text-petrol/60">
                      {msg.label}
                    </span>
                    <p className="mt-1 text-[0.84rem] font-medium leading-snug">
                      {msg.text}
                    </p>
                  </li>
                );
              })}
            </ol>

            {/* Interactive Step Button */}
            <button
              type="button"
              onClick={handleAdvance}
              className="mt-5 flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-petrol transition-colors hover:bg-lime-hover"
            >
              {isComplete ? (
                <>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Replay conversation
                </>
              ) : (
                <>
                  Send next message
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[0.72rem] text-aqua/70">
              Illustrative conversation — showing how dormant leads convert.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
