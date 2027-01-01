"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  submitDemoRequest,
  subscribePilotUpdates,
  type CompanyType,
  type DemoRequestSuccess,
  type LandingConfig,
  type TargetMarket,
} from "@/lib/api";

interface BookDemoSectionProps {
  config: LandingConfig;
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

const COMMON_TIMEZONES = [
  "Asia/Dubai",
  "Europe/London",
  "Asia/Karachi",
  "Asia/Riyadh",
  "Europe/Paris",
  "America/New_York",
];

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function BookDemoSection({ config }: BookDemoSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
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
      if (detected) setForm((prev) => ({ ...prev, timezone: detected }));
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

  const handleNextStep = () => {
    const errors: Record<string, string[]> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = ["Please enter your full name."];
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = ["Please enter a valid work email."];
    }
    if (form.phone.trim().length < 6) {
      errors.phone = ["Please enter a phone or WhatsApp number."];
    }
    if (form.companyName.trim().length < 2) {
      errors.companyName = ["Please enter your agency or company name."];
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setErrorMessage(null);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (!form.consentAccepted) {
      setFieldErrors({
        consentAccepted: [
          "Please confirm consent so our team can coordinate your demo.",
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
      planInterest: "undecided",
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
        if (
          result.error.fields.fullName ||
          result.error.fields.email ||
          result.error.fields.phone ||
          result.error.fields.companyName
        ) {
          setStep(1);
        }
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
    <section id="book-demo" className="bg-aqua pb-16 pt-10 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="shadow-petrol grid grid-cols-1 overflow-hidden rounded-[32px] bg-white lg:grid-cols-12">
          {/* Left Panel (5 cols): Deep Petrol + Electric Lime Accents */}
          <div className="flex flex-col justify-between gap-8 bg-petrol p-7 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex items-center rounded-full bg-lime px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-petrol">
                Get Started
              </span>
              <h2 className="font-heading mt-4 text-3xl font-bold leading-[1.08] text-white">
                Your next appointment may already be in your database.
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-aqua/85 sm:text-base">
                Book a 20-minute walkthrough with Murad and the team to see how
                Leadvertize revives dormant leads and books qualified meetings
                for your advisors.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-white/95">
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                  <span>Consent-first, human-approved workflows</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CalendarClock className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                  <span>Timezone-aware scheduling &amp; direct reply</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-petrol-soft p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lime">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Email</span>
                </div>
                <p className="mt-1 text-sm text-aqua/90">
                  Prefer email?{" "}
                  <a
                    href={`mailto:${config.contactEmail}?subject=Leadvertize%20%E2%80%94%20Book%20a%20Demo`}
                    className="font-bold text-white underline decoration-lime underline-offset-4 hover:text-lime"
                  >
                    {config.contactEmail}
                  </a>
                </p>
              </div>

              <form
                onSubmit={handlePilotSubscribe}
                className="rounded-2xl bg-petrol-soft p-4"
              >
                <label
                  htmlFor="pilot-updates-email"
                  className="block text-xs font-bold text-white"
                >
                  Not ready for a call? Get Dubai pilot updates
                </label>
                <div className="mt-2.5 flex gap-2">
                  <input
                    id="pilot-updates-email"
                    type="email"
                    required
                    value={pilotEmail}
                    onChange={(e) => setPilotEmail(e.target.value)}
                    placeholder="you@agency.ae"
                    className="min-h-[42px] min-w-0 flex-1 rounded-full border border-white/15 bg-petrol px-4 text-sm text-white placeholder:text-aqua/50 focus:border-lime focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pilotSubmitting}
                    className="shrink-0 cursor-pointer rounded-full bg-lime px-4 text-xs font-extrabold text-petrol transition-colors hover:bg-lime-hover disabled:opacity-60"
                  >
                    {pilotSubmitting ? "..." : "Join"}
                  </button>
                </div>
                {pilotStatus && (
                  <p role="status" className="mt-2 text-xs font-semibold text-lime">
                    {pilotStatus.text}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Right Panel (7 cols): User-Friendly 2-Step Guided Booking Form */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-center justify-center py-6 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lime text-petrol">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <span className="mt-4 rounded-full bg-petrol px-4 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-lime">
                  Ref: {confirmation.data.referenceCode}
                </span>
                <h3 className="font-heading mt-4 text-2xl font-bold text-petrol">
                  Demo request received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-petrol-muted">
                  {confirmation.message}
                </p>

                <div className="mt-6 w-full max-w-md rounded-2xl bg-aqua-soft p-5 text-left text-xs sm:text-sm">
                  <div className="flex justify-between py-1">
                    <span className="text-petrol-muted">Company</span>
                    <strong className="text-petrol">
                      {confirmation.data.companyName}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-petrol-muted">Email</span>
                    <strong className="text-petrol">
                      {confirmation.data.email}
                    </strong>
                  </div>
                  {confirmation.data.preferredDate && (
                    <div className="flex justify-between py-1">
                      <span className="text-petrol-muted">Preferred time</span>
                      <strong className="text-petrol">
                        {confirmation.data.preferredDate}{" "}
                        {confirmation.data.preferredTimeSlot || ""}
                      </strong>
                    </div>
                  )}
                  <div className="flex justify-between py-1">
                    <span className="text-petrol-muted">Timezone</span>
                    <strong className="text-petrol">
                      {confirmation.data.timezone}
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setStep(1);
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
                  className="mt-6 cursor-pointer text-sm font-bold text-coral-deep underline underline-offset-4"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6 flex items-center justify-between border-b border-aqua-line/70 pb-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-petrol sm:text-2xl">
                      {step === 1
                        ? "Step 1 of 2 — About your team"
                        : "Step 2 of 2 — Pick a time"}
                    </h3>
                    <p className="mt-0.5 text-xs text-petrol-muted">
                      {step === 1
                        ? "Just the essentials so we can tailor your walkthrough."
                        : "Choose your market and preferred demo window."}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className={`h-2 w-8 rounded-full transition-colors ${
                        step >= 1 ? "bg-petrol" : "bg-aqua"
                      }`}
                    />
                    <span
                      className={`h-2 w-8 rounded-full transition-colors ${
                        step === 2 ? "bg-coral" : "bg-aqua"
                      }`}
                    />
                  </div>
                </div>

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

                {step === 1 ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-fullName"
                          className="mb-1.5 block text-xs font-bold text-petrol"
                        >
                          Full Name <span className="text-coral-deep">*</span>
                        </label>
                        <input
                          id="demo-fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          placeholder="Omar Al-Mansoori"
                          className="min-h-[46px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-4 text-sm text-petrol placeholder:text-petrol-muted/60 focus:border-petrol focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.fullName?.[0] && (
                          <p className="mt-1 text-xs font-semibold text-coral-deep">
                            {fieldErrors.fullName[0]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-email"
                          className="mb-1.5 block text-xs font-bold text-petrol"
                        >
                          Work Email <span className="text-coral-deep">*</span>
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="omar@agency.ae"
                          className="min-h-[46px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-4 text-sm text-petrol placeholder:text-petrol-muted/60 focus:border-petrol focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.email?.[0] && (
                          <p className="mt-1 text-xs font-semibold text-coral-deep">
                            {fieldErrors.email[0]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-phone"
                          className="mb-1.5 block text-xs font-bold text-petrol"
                        >
                          Phone / WhatsApp <span className="text-coral-deep">*</span>
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="+971 50 123 4567"
                          className="min-h-[46px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-4 text-sm text-petrol placeholder:text-petrol-muted/60 focus:border-petrol focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.phone?.[0] && (
                          <p className="mt-1 text-xs font-semibold text-coral-deep">
                            {fieldErrors.phone[0]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-companyName"
                          className="mb-1.5 block text-xs font-bold text-petrol"
                        >
                          Agency / Company <span className="text-coral-deep">*</span>
                        </label>
                        <input
                          id="demo-companyName"
                          type="text"
                          required
                          autoComplete="organization"
                          value={form.companyName}
                          onChange={(e) =>
                            updateField("companyName", e.target.value)
                          }
                          placeholder="Marina Prime Properties"
                          className="min-h-[46px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-4 text-sm text-petrol placeholder:text-petrol-muted/60 focus:border-petrol focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.companyName?.[0] && (
                          <p className="mt-1 text-xs font-semibold text-coral-deep">
                            {fieldErrors.companyName[0]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block text-xs font-bold text-petrol">
                        Business Type
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {BUSINESS_TYPES.map((option) => {
                          const active = form.companyType === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() =>
                                updateField("companyType", option.value)
                              }
                              className={`cursor-pointer rounded-full border-2 px-4 py-2 text-xs font-bold transition-colors ${
                                active
                                  ? "border-petrol bg-petrol text-white"
                                  : "border-aqua bg-aqua-soft text-petrol hover:border-petrol/40"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="mt-2 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-petrol px-6 text-sm font-bold text-white transition-all hover:bg-petrol-soft"
                    >
                      Continue to Scheduling
                      <ArrowRight className="h-4 w-4 text-lime" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <span className="mb-2 block text-xs font-bold text-petrol">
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
                              className={`cursor-pointer rounded-full border-2 px-4 py-2 text-xs font-bold transition-colors ${
                                active
                                  ? "border-petrol bg-lime text-petrol"
                                  : "border-aqua bg-aqua-soft text-petrol hover:border-petrol/40"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-date"
                          className="mb-1.5 block text-xs font-bold text-petrol"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="demo-date"
                          type="date"
                          min={getTomorrowIsoDate()}
                          value={form.preferredDate}
                          onChange={(e) =>
                            updateField("preferredDate", e.target.value)
                          }
                          className="min-h-[44px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-3.5 text-sm text-petrol focus:border-petrol focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="demo-timezone"
                          className="mb-1.5 flex items-center gap-1 text-xs font-bold text-petrol"
                        >
                          <Globe2 className="h-3.5 w-3.5 text-coral-deep" aria-hidden="true" />
                          Timezone
                        </label>
                        <select
                          id="demo-timezone"
                          value={form.timezone}
                          onChange={(e) => updateField("timezone", e.target.value)}
                          className="min-h-[44px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-3.5 text-sm text-petrol focus:border-petrol focus:bg-white focus:outline-none"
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
                      <span className="mb-2 block text-xs font-bold text-petrol">
                        Preferred Time Window
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {config.demoSlots.map((slot) => {
                          const active = form.preferredTimeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => updateField("preferredTimeSlot", slot)}
                              className={`cursor-pointer rounded-full border-2 px-3.5 py-2 text-xs font-bold transition-colors ${
                                active
                                  ? "border-petrol bg-petrol text-lime"
                                  : "border-aqua bg-aqua-soft text-petrol hover:border-petrol/40"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-notes"
                        className="mb-1.5 block text-xs font-bold text-petrol"
                      >
                        Current CRM or Notes{" "}
                        <span className="font-normal text-petrol-muted">(Optional)</span>
                      </label>
                      <input
                        id="demo-notes"
                        type="text"
                        value={form.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        placeholder="e.g. HubSpot / Excel, ~3,000 past leads"
                        className="min-h-[44px] w-full rounded-2xl border-2 border-aqua bg-aqua-soft/70 px-4 text-sm text-petrol placeholder:text-petrol-muted/60 focus:border-petrol focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-petrol-muted">
                        <input
                          type="checkbox"
                          checked={form.consentAccepted}
                          onChange={(e) =>
                            updateField("consentAccepted", e.target.checked)
                          }
                          className="mt-0.5 h-4 w-4 shrink-0 accent-petrol"
                        />
                        <span>
                          I agree to be contacted by the Leadvertize team to
                          coordinate this demo. Details are never shared or sold.
                        </span>
                      </label>
                      {fieldErrors.consentAccepted?.[0] && (
                        <p className="mt-1 text-xs font-semibold text-coral-deep">
                          {fieldErrors.consentAccepted[0]}
                        </p>
                      )}
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="rounded-2xl border border-coral bg-coral/15 px-4 py-3 text-xs font-semibold text-coral-deep"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="flex gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-petrol/20 bg-white px-5 text-sm font-bold text-petrol hover:border-petrol"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-petrol px-6 text-sm font-bold text-white transition-colors hover:bg-petrol-soft disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Confirm Demo Request
                            <ArrowRight className="h-4 w-4 text-lime" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
