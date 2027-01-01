"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Globe2,
  Loader2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  submitDemoRequest,
  subscribePilotUpdates,
  type CompanyType,
  type DemoRequestSuccess,
  type LandingConfig,
  type PlanInterest,
  type TargetMarket,
} from "@/lib/api";

interface BookDemoSectionProps {
  config: LandingConfig;
  selectedPlan: PlanInterest;
  onPlanChange: (plan: PlanInterest) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  companyType: CompanyType;
  market: TargetMarket;
  databaseSize: string;
  preferredDate: string;
  preferredTimeSlot: string;
  timezone: string;
  notes: string;
  consentAccepted: boolean;
  website: string;
}

const COMMON_TIMEZONES = [
  "Asia/Dubai",
  "Europe/London",
  "Asia/Karachi",
  "Asia/Riyadh",
  "Europe/Paris",
  "America/New_York",
  "Asia/Singapore",
];

const BUSINESS_TYPES: { value: CompanyType; label: string }[] = [
  { value: "real_estate_agency", label: "Real Estate Agency" },
  { value: "property_developer", label: "Property Developer" },
  { value: "brokerage_group", label: "Brokerage Group" },
  { value: "other", label: "Other" },
];

const MARKETS: { value: TargetMarket; label: string }[] = [
  { value: "dubai_uae", label: "Dubai / UAE" },
  { value: "united_kingdom", label: "United Kingdom" },
  { value: "pakistan", label: "Pakistan" },
  { value: "other", label: "Other" },
];

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function BookDemoSection({
  config,
  selectedPlan,
  onPlanChange,
}: BookDemoSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    companyType: "real_estate_agency",
    market: "dubai_uae",
    databaseSize: config.databaseSizes[1] ?? "1,000 – 5,000 leads",
    preferredDate: "",
    preferredTimeSlot: config.demoSlots[1] ?? "11:00 – 12:00",
    timezone: "Asia/Dubai",
    notes: "",
    consentAccepted: false,
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [confirmation, setConfirmation] = useState<DemoRequestSuccess | null>(null);

  const [pilotEmail, setPilotEmail] = useState("");
  const [pilotSubmitting, setPilotSubmitting] = useState(false);
  const [pilotStatus, setPilotStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) {
        setForm((prev) => ({ ...prev, timezone: detected }));
      }
    } catch {
      // Keep Asia/Dubai fallback
    }
  }, []);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (!form.consentAccepted) {
      setFieldErrors({
        consentAccepted: [
          "Please confirm consent so our team can contact you about your demo.",
        ],
      });
      return;
    }

    setSubmitting(true);
    const result = await submitDemoRequest({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      companyName: form.companyName,
      companyType: form.companyType,
      market: form.market,
      planInterest: selectedPlan,
      databaseSize: form.databaseSize || undefined,
      preferredDate: form.preferredDate || undefined,
      preferredTimeSlot: form.preferredTimeSlot || undefined,
      timezone: form.timezone,
      notes: form.notes || undefined,
      consentAccepted: true,
      sourcePage: "landing_page",
      website: form.website,
    });
    setSubmitting(false);

    if (result.ok) {
      setConfirmation(result);
    } else {
      setErrorMessage(result.error.message);
      if (result.error.fields) {
        setFieldErrors(result.error.fields);
      }
    }
  };

  const handlePilotSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!pilotEmail.trim()) return;
    setPilotSubmitting(true);
    setPilotStatus(null);

    const res = await subscribePilotUpdates({
      email: pilotEmail.trim(),
      market: form.market,
      consentAccepted: true,
      website: "",
    });
    setPilotSubmitting(false);

    if (res.ok) {
      setPilotStatus({ type: "success", text: res.message });
      setPilotEmail("");
    } else {
      setPilotStatus({ type: "error", text: res.error.message });
    }
  };

  const timezoneOptions = COMMON_TIMEZONES.includes(form.timezone)
    ? COMMON_TIMEZONES
    : [form.timezone, ...COMMON_TIMEZONES];

  return (
    <section
      id="book-demo"
      className="border-t border-stone-line bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="shadow-elevated grid grid-cols-1 overflow-hidden rounded-[30px] border border-stone-line bg-white lg:grid-cols-12">
          {/* Left Panel (5 cols): Dark Obsidian Concierge Panel */}
          <div className="bg-dark-grid flex flex-col justify-between gap-8 bg-obsidian p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live Walkthrough
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] text-white sm:text-[2.15rem]">
                Your next appointment may already be in{" "}
                <span className="font-serif font-normal italic text-emerald-300">
                  your database.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Book a focused 20-minute session with Murad and the Leadvertize
                team. We’ll map how a controlled reactivation pilot works for
                your brokerage or development portfolio.
              </p>

              <ul className="mt-7 space-y-3.5 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Live walkthrough of all 5 connected AI engines</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                    <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Timezone-aware booking with direct confirmation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Consent-first design with human approval gates</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-wider text-amber-300">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Contact</span>
                </div>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Prefer email? Write to{" "}
                  <a
                    href={`mailto:${config.contactEmail}?subject=Leadvertize%20%E2%80%94%20Book%20a%20Demo`}
                    className="font-bold text-white underline decoration-emerald-400/60 underline-offset-4 hover:text-emerald-300"
                  >
                    {config.contactEmail}
                  </a>
                </p>
              </div>

              <form
                onSubmit={handlePilotSubscribe}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <label
                  htmlFor="pilot-updates-email"
                  className="block text-[0.72rem] font-bold uppercase tracking-wider text-slate-300"
                >
                  Just exploring? Get pilot rollout updates
                </label>
                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="pilot-updates-email"
                    type="email"
                    required
                    value={pilotEmail}
                    onChange={(e) => setPilotEmail(e.target.value)}
                    placeholder="you@agency.ae"
                    className="min-h-[42px] flex-1 rounded-xl border border-white/15 bg-obsidian px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pilotSubmitting}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl bg-emerald-400 px-4 text-xs font-extrabold text-obsidian transition-colors hover:bg-emerald-300 disabled:opacity-60"
                  >
                    {pilotSubmitting ? "Saving..." : "Notify Me"}
                  </button>
                </div>
                {pilotStatus && (
                  <p
                    role="status"
                    className={`mt-2 text-xs font-semibold ${
                      pilotStatus.type === "success"
                        ? "text-emerald-300"
                        : "text-amber-300"
                    }`}
                  >
                    {pilotStatus.text}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Right Panel (7 cols): User-Friendly Booking Form */}
          <div className="p-7 sm:p-9 lg:col-span-7">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-center justify-center py-8 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-deep ring-1 ring-emerald-500/20">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <span className="mt-5 rounded-full border border-stone-line bg-ivory px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-obsidian">
                  Reference: {confirmation.data.referenceCode}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-obsidian">
                  Demo request confirmed
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {confirmation.message}
                </p>

                <div className="mt-6 w-full max-w-md rounded-2xl border border-stone-line bg-ivory p-4 text-left text-xs sm:text-sm">
                  <div className="flex justify-between py-1">
                    <span className="text-muted">Company</span>
                    <strong className="text-obsidian">
                      {confirmation.data.companyName}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted">Email</span>
                    <strong className="text-obsidian">{confirmation.data.email}</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted">Plan interest</span>
                    <strong className="capitalize text-emerald-deep">
                      {confirmation.data.planInterest}
                    </strong>
                  </div>
                  {confirmation.data.preferredDate && (
                    <div className="flex justify-between py-1">
                      <span className="text-muted">Preferred slot</span>
                      <strong className="text-obsidian">
                        {confirmation.data.preferredDate}{" "}
                        {confirmation.data.preferredTimeSlot || ""}
                      </strong>
                    </div>
                  )}
                  <div className="flex justify-between py-1">
                    <span className="text-muted">Timezone</span>
                    <strong className="text-obsidian">
                      {confirmation.data.timezone}
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setForm((prev) => ({
                      ...prev,
                      fullName: "",
                      email: "",
                      phone: "",
                      companyName: "",
                      notes: "",
                      consentAccepted: false,
                    }));
                  }}
                  className="mt-6 cursor-pointer text-sm font-bold text-emerald-deep underline-offset-4 hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-stone-line pb-4">
                  <h3 className="text-xl font-extrabold text-obsidian">
                    Request Your Demo Session
                  </h3>
                  <p className="mt-1 text-xs text-muted sm:text-sm">
                    Takes less than 60 seconds — select your market and preferred
                    time window.
                  </p>
                </div>

                {/* Anti-spam honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="demo-website">Website</label>
                  <input
                    id="demo-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </div>

                {/* Row 1: Contact Name & Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-fullName"
                      className="mb-1.5 block text-xs font-bold text-obsidian"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="demo-fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="Omar Al-Mansoori"
                      className="min-h-[44px] w-full rounded-xl border border-stone-line bg-ivory/60 px-3.5 text-sm text-obsidian placeholder:text-muted/65 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
                    />
                    {fieldErrors.fullName?.[0] && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.fullName[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1.5 block text-xs font-bold text-obsidian"
                    >
                      Work Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="omar@agency.ae"
                      className="min-h-[44px] w-full rounded-xl border border-stone-line bg-ivory/60 px-3.5 text-sm text-obsidian placeholder:text-muted/65 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
                    />
                    {fieldErrors.email?.[0] && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.email[0]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="mb-1.5 block text-xs font-bold text-obsidian"
                    >
                      Phone / WhatsApp <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="min-h-[44px] w-full rounded-xl border border-stone-line bg-ivory/60 px-3.5 text-sm text-obsidian placeholder:text-muted/65 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
                    />
                    {fieldErrors.phone?.[0] && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.phone[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-companyName"
                      className="mb-1.5 block text-xs font-bold text-obsidian"
                    >
                      Agency / Company <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="demo-companyName"
                      type="text"
                      required
                      autoComplete="organization"
                      value={form.companyName}
                      onChange={(e) => updateField("companyName", e.target.value)}
                      placeholder="Marina Prime Properties"
                      className="min-h-[44px] w-full rounded-xl border border-stone-line bg-ivory/60 px-3.5 text-sm text-obsidian placeholder:text-muted/65 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
                    />
                    {fieldErrors.companyName?.[0] && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.companyName[0]}
                      </p>
                    )}
                  </div>
                </div>

                {/* User-Friendly Pill Selector: Business Type */}
                <div>
                  <span className="mb-2 block text-xs font-bold text-obsidian">
                    Business Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS_TYPES.map((option) => {
                      const active = form.companyType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => updateField("companyType", option.value)}
                          className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                            active
                              ? "border-obsidian bg-obsidian text-white"
                              : "border-stone-line bg-ivory text-ink hover:border-obsidian/35 hover:bg-white"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* User-Friendly Pill Selector: Primary Market */}
                <div>
                  <span className="mb-2 block text-xs font-bold text-obsidian">
                    Primary Market
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {MARKETS.map((option) => {
                      const active = form.market === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => updateField("market", option.value)}
                          className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                            active
                              ? "border-emerald-deep bg-emerald-deep text-white"
                              : "border-stone-line bg-ivory text-ink hover:border-obsidian/35 hover:bg-white"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Plan & Database Size */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-plan"
                      className="mb-1.5 block text-xs font-bold text-obsidian"
                    >
                      Plan Interest
                    </label>
                    <select
                      id="demo-plan"
                      value={selectedPlan}
                      onChange={(e) => onPlanChange(e.target.value as PlanInterest)}
                      className="min-h-[44px] w-full rounded-xl border border-stone-line bg-ivory/60 px-3 text-sm text-obsidian focus:border-emerald-brand focus:bg-white focus:outline-none"
                    >
                      <option value="undecided">Not sure yet — recommend one</option>
                      <option value="starter">Starter ($149/mo proposed)</option>
                      <option value="growth">Growth ($299/mo proposed)</option>
                      <option value="professional">
                        Professional ($599/mo proposed)
                      </option>
                      <option value="enterprise">Enterprise (Custom)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-dbSize"
                      className="mb-1.5 block text-xs font-bold text-obsidian"
                    >
                      Dormant Lead Database
                    </label>
                    <select
                      id="demo-dbSize"
                      value={form.databaseSize}
                      onChange={(e) => updateField("databaseSize", e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-stone-line bg-ivory/60 px-3 text-sm text-obsidian focus:border-emerald-brand focus:bg-white focus:outline-none"
                    >
                      {config.databaseSizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Timezone-Aware Scheduling Row */}
                <div className="grid grid-cols-1 gap-3 rounded-2xl border border-stone-line bg-ivory p-3.5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="demo-date"
                      className="mb-1 flex items-center gap-1 text-[0.72rem] font-bold text-obsidian"
                    >
                      <CalendarClock
                        className="h-3.5 w-3.5 text-emerald-deep"
                        aria-hidden="true"
                      />
                      Preferred Date
                    </label>
                    <input
                      id="demo-date"
                      type="date"
                      min={getTomorrowIsoDate()}
                      value={form.preferredDate}
                      onChange={(e) => updateField("preferredDate", e.target.value)}
                      className="min-h-[40px] w-full rounded-lg border border-stone-line bg-white px-2.5 text-xs font-medium text-obsidian focus:border-emerald-brand focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-slot"
                      className="mb-1 flex items-center gap-1 text-[0.72rem] font-bold text-obsidian"
                    >
                      <Clock
                        className="h-3.5 w-3.5 text-emerald-deep"
                        aria-hidden="true"
                      />
                      Time Window
                    </label>
                    <select
                      id="demo-slot"
                      value={form.preferredTimeSlot}
                      onChange={(e) =>
                        updateField("preferredTimeSlot", e.target.value)
                      }
                      className="min-h-[40px] w-full rounded-lg border border-stone-line bg-white px-2 text-xs font-medium text-obsidian focus:border-emerald-brand focus:outline-none"
                    >
                      {config.demoSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-timezone"
                      className="mb-1 flex items-center gap-1 text-[0.72rem] font-bold text-obsidian"
                    >
                      <Globe2
                        className="h-3.5 w-3.5 text-emerald-deep"
                        aria-hidden="true"
                      />
                      Timezone
                    </label>
                    <select
                      id="demo-timezone"
                      value={form.timezone}
                      onChange={(e) => updateField("timezone", e.target.value)}
                      className="min-h-[40px] w-full rounded-lg border border-stone-line bg-white px-2 text-xs font-medium text-obsidian focus:border-emerald-brand focus:outline-none"
                    >
                      {timezoneOptions.map((tz) => (
                        <option key={tz} value={tz}>
                          {tz}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Notes */}
                <div>
                  <label
                    htmlFor="demo-notes"
                    className="mb-1.5 block text-xs font-bold text-obsidian"
                  >
                    Current CRM or Goals{" "}
                    <span className="font-normal text-muted">(Optional)</span>
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    placeholder="e.g. HubSpot / Excel leads, reactivating off-plan enquiries from last year"
                    className="w-full rounded-xl border border-stone-line bg-ivory/60 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-muted/65 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
                  />
                </div>

                {/* Consent */}
                <div>
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) =>
                        updateField("consentAccepted", e.target.checked)
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-stone-line accent-emerald-deep"
                    />
                    <span>
                      I agree to be contacted by the Leadvertize team regarding
                      this demo request. Details are used only to coordinate your
                      session and never shared.
                    </span>
                  </label>
                  {fieldErrors.consentAccepted?.[0] && (
                    <p className="mt-1 text-xs font-semibold text-red-700">
                      {fieldErrors.consentAccepted[0]}
                    </p>
                  )}
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800"
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-obsidian px-6 py-3.5 text-[0.96rem] font-bold text-white shadow-[0_18px_34px_-14px_rgba(11,18,21,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-deep disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Confirm Demo Request
                      <ArrowRight className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
