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
  website: string; // Honeypot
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

  // Pilot updates mini-form state
  const [pilotEmail, setPilotEmail] = useState("");
  const [pilotSubmitting, setPilotSubmitting] = useState(false);
  const [pilotStatus, setPilotStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Auto-detect browser timezone cleanly on client mount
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
    <section id="book-demo" className="bg-white pb-20 pt-6 lg:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-[#EAF2FE] via-[#F2F8FD] to-[#E6F5F4] p-6 sm:p-10 lg:p-12">
          {/* Architectural grid pattern */}
          <div
            aria-hidden="true"
            className="bg-arch-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,#000,transparent_85%)]"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
            {/* Left Column — Value & Direct Contact */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-teal">
                  <span
                    className="h-[2.5px] w-7 rounded-full bg-gradient-to-r from-electric to-teal"
                    aria-hidden="true"
                  />
                  <span>Get Started</span>
                </div>

                <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] text-ink sm:text-4xl lg:text-[2.6rem]">
                  Your next appointment may already be in your database.
                </h2>

                <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.04rem]">
                  Book a 20-minute walkthrough with Murad and the Leadvertize team.
                  We’ll review how your dormant leads are structured today and map
                  out a controlled reactivation pilot for your brokerage or
                  development team.
                </p>

                <ul className="mt-7 space-y-3.5 text-sm font-medium text-ink">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-teal shadow-xs ring-1 ring-line">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Tailored walkthrough of all 5 connected AI engines for real estate
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-electric shadow-xs ring-1 ring-line">
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Timezone-aware scheduling with direct confirmation from our team
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-navy shadow-xs ring-1 ring-line">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Consent-first pilot design — human approval on every outbound campaign
                    </span>
                  </li>
                </ul>
              </div>

              {/* Direct email & Pilot Updates Card */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-line bg-white/85 p-5 backdrop-blur-xs">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
                    <Mail className="h-4 w-4 text-electric" aria-hidden="true" />
                    <span>Direct Founder Contact</span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted">
                    Prefer email? Reach out directly at{" "}
                    <a
                      href={`mailto:${config.contactEmail}?subject=Leadvertize%20%E2%80%94%20Book%20a%20Demo`}
                      className="font-bold text-electric underline-offset-4 hover:underline"
                    >
                      {config.contactEmail}
                    </a>
                  </p>
                </div>

                {/* Pilot Rollout Updates */}
                <form
                  onSubmit={handlePilotSubscribe}
                  className="rounded-2xl border border-line bg-white/85 p-5 backdrop-blur-xs"
                >
                  <label
                    htmlFor="pilot-updates-email"
                    className="block text-xs font-extrabold uppercase tracking-[0.12em] text-navy"
                  >
                    Not ready for a demo? Get pilot rollout updates
                  </label>
                  <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                    <input
                      id="pilot-updates-email"
                      type="email"
                      required
                      value={pilotEmail}
                      onChange={(e) => setPilotEmail(e.target.value)}
                      placeholder="you@agency.com"
                      className="min-h-[44px] flex-1 rounded-xl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20"
                    />
                    <button
                      type="submit"
                      disabled={pilotSubmitting}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl bg-navy px-4 text-sm font-bold text-white transition-colors hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {pilotSubmitting ? "Saving..." : "Notify Me"}
                    </button>
                  </div>
                  {pilotStatus && (
                    <p
                      role="status"
                      className={`mt-2 text-xs font-semibold ${
                        pilotStatus.type === "success"
                          ? "text-teal-dark"
                          : "text-red-700"
                      }`}
                    >
                      {pilotStatus.text}
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Right Column — Interactive Demo Request Form */}
            <div className="shadow-brand rounded-[26px] border border-line bg-white p-6 sm:p-8">
              {confirmation ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full flex-col items-center justify-center py-6 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/12 text-teal">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <span className="mt-5 rounded-full bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-navy ring-1 ring-line">
                    Reference: {confirmation.data.referenceCode}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-ink">
                    Demo request received
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    {confirmation.message}
                  </p>

                  <div className="mt-6 w-full max-w-md rounded-2xl border border-line bg-surface p-4 text-left text-xs sm:text-sm">
                    <div className="flex justify-between py-1">
                      <span className="text-muted">Company</span>
                      <strong className="text-ink">{confirmation.data.companyName}</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-muted">Email</span>
                      <strong className="text-ink">{confirmation.data.email}</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-muted">Plan interest</span>
                      <strong className="capitalize text-navy">
                        {confirmation.data.planInterest}
                      </strong>
                    </div>
                    {confirmation.data.preferredDate && (
                      <div className="flex justify-between py-1">
                        <span className="text-muted">Preferred slot</span>
                        <strong className="text-ink">
                          {confirmation.data.preferredDate}{" "}
                          {confirmation.data.preferredTimeSlot || ""}
                        </strong>
                      </div>
                    )}
                    <div className="flex justify-between py-1">
                      <span className="text-muted">Timezone</span>
                      <strong className="text-ink">{confirmation.data.timezone}</strong>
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
                    className="mt-6 cursor-pointer text-sm font-bold text-electric underline-offset-4 hover:underline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="border-b border-line pb-4">
                    <h3 className="text-xl font-extrabold text-ink">
                      Book Your Live Demo
                    </h3>
                    <p className="mt-1 text-xs text-muted sm:text-sm">
                      Tell us about your team and preferred time — we’ll follow up
                      with a tailored walkthrough.
                    </p>
                  </div>

                  {/* Honeypot anti-spam field */}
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

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-fullName"
                        className="mb-1.5 block text-xs font-bold text-navy"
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
                        placeholder="e.g. Omar Al-Mansoori"
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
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
                        className="mb-1.5 block text-xs font-bold text-navy"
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
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                      />
                      {fieldErrors.email?.[0] && (
                        <p className="mt-1 text-xs font-semibold text-red-700">
                          {fieldErrors.email[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="mb-1.5 block text-xs font-bold text-navy"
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
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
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
                        className="mb-1.5 block text-xs font-bold text-navy"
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
                        placeholder="e.g. Marina Prime Properties"
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                      />
                      {fieldErrors.companyName?.[0] && (
                        <p className="mt-1 text-xs font-semibold text-red-700">
                          {fieldErrors.companyName[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-companyType"
                        className="mb-1.5 block text-xs font-bold text-navy"
                      >
                        Business Type
                      </label>
                      <select
                        id="demo-companyType"
                        value={form.companyType}
                        onChange={(e) =>
                          updateField("companyType", e.target.value as CompanyType)
                        }
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3 text-sm text-ink focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                      >
                        <option value="real_estate_agency">Real Estate Agency</option>
                        <option value="property_developer">Property Developer</option>
                        <option value="brokerage_group">Multi-Branch Brokerage</option>
                        <option value="other">Other Property Business</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-market"
                        className="mb-1.5 block text-xs font-bold text-navy"
                      >
                        Primary Market
                      </label>
                      <select
                        id="demo-market"
                        value={form.market}
                        onChange={(e) =>
                          updateField("market", e.target.value as TargetMarket)
                        }
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3 text-sm text-ink focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                      >
                        <option value="dubai_uae">Dubai / UAE</option>
                        <option value="united_kingdom">United Kingdom</option>
                        <option value="pakistan">Pakistan</option>
                        <option value="other">Other Region</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-plan"
                        className="mb-1.5 block text-xs font-bold text-navy"
                      >
                        Plan Interest
                      </label>
                      <select
                        id="demo-plan"
                        value={selectedPlan}
                        onChange={(e) => onPlanChange(e.target.value as PlanInterest)}
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3 text-sm text-ink focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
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
                        className="mb-1.5 block text-xs font-bold text-navy"
                      >
                        Estimated Lead Database
                      </label>
                      <select
                        id="demo-dbSize"
                        value={form.databaseSize}
                        onChange={(e) => updateField("databaseSize", e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-line bg-surface/40 px-3 text-sm text-ink focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                      >
                        {config.databaseSizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Timezone-aware scheduling row */}
                  <div className="grid grid-cols-1 gap-3 rounded-2xl border border-line bg-surface/65 p-3.5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="demo-date"
                        className="mb-1 flex items-center gap-1 text-[0.72rem] font-bold text-navy"
                      >
                        <CalendarClock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                        Preferred Date
                      </label>
                      <input
                        id="demo-date"
                        type="date"
                        min={getTomorrowIsoDate()}
                        value={form.preferredDate}
                        onChange={(e) => updateField("preferredDate", e.target.value)}
                        className="min-h-[40px] w-full rounded-lg border border-line bg-white px-2.5 text-xs font-medium text-ink focus:border-electric focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-slot"
                        className="mb-1 flex items-center gap-1 text-[0.72rem] font-bold text-navy"
                      >
                        <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                        Time Window
                      </label>
                      <select
                        id="demo-slot"
                        value={form.preferredTimeSlot}
                        onChange={(e) =>
                          updateField("preferredTimeSlot", e.target.value)
                        }
                        className="min-h-[40px] w-full rounded-lg border border-line bg-white px-2 text-xs font-medium text-ink focus:border-electric focus:outline-none"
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
                        className="mb-1 flex items-center gap-1 text-[0.72rem] font-bold text-navy"
                      >
                        <Globe2 className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                        Timezone
                      </label>
                      <select
                        id="demo-timezone"
                        value={form.timezone}
                        onChange={(e) => updateField("timezone", e.target.value)}
                        className="min-h-[40px] w-full rounded-lg border border-line bg-white px-2 text-xs font-medium text-ink focus:border-electric focus:outline-none"
                      >
                        {timezoneOptions.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="mb-1.5 block text-xs font-bold text-navy"
                    >
                      Current CRM or Goals{" "}
                      <span className="font-normal text-muted">(Optional)</span>
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => updateField("notes", e.target.value)}
                      placeholder="e.g. Using HubSpot / spreadsheets, looking to reactivate 6-month-old off-plan leads"
                      className="w-full rounded-xl border border-line bg-surface/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                    />
                  </div>

                  {/* Consent checkbox per PRD Section 5 & 12 */}
                  <div>
                    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
                      <input
                        type="checkbox"
                        checked={form.consentAccepted}
                        onChange={(e) =>
                          updateField("consentAccepted", e.target.checked)
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-electric focus:ring-electric"
                      />
                      <span>
                        I agree to be contacted by the Leadvertize team regarding
                        this demo request. Your contact details are used solely to
                        coordinate your walkthrough and never sold or shared.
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
                    className="bg-brand-gradient inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-[0.98rem] font-bold text-white shadow-[0_16px_32px_-12px_rgba(52,120,246,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_-12px_rgba(52,120,246,0.78)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Submitting Demo Request...
                      </>
                    ) : (
                      <>
                        Book Your Demo
                        <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
