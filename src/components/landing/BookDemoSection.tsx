"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Mail,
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
    <section id="book-demo" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="shadow-folio grid grid-cols-1 border border-espresso/20 bg-paper lg:grid-cols-12">
          {/* Left Brief Column (5 cols) — Warm Espresso */}
          <div className="flex flex-col justify-between gap-8 bg-espresso p-7 text-paper sm:p-10 lg:col-span-5">
            <div>
              <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-terracotta-light">
                04 / Consultation Folio
              </span>

              <h2 className="font-editorial mt-4 text-3xl font-medium leading-[1.08] text-paper sm:text-[2.4rem]">
                See what’s hiding inside your{" "}
                <span className="italic text-terracotta-light">database.</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-[0.95rem]">
                Book a 20-minute private walkthrough with Murad and the
                Leadvertize team. No hard pitch — just a clear plan for reviving
                dormant leads and booking qualified advisor calls.
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/12 pt-6 text-sm text-stone-200">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-terracotta-light" aria-hidden="true" />
                  <span>Tailored to real estate agencies &amp; developers</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-terracotta-light" aria-hidden="true" />
                  <span>Timezone-aware booking with direct response</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-terracotta-light" aria-hidden="true" />
                  <span>Consent-first &amp; human-approved pilot design</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="border border-white/12 bg-espresso-soft p-4">
                <div className="font-mono-tech flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-stone-400">
                  <Mail className="h-3.5 w-3.5 text-terracotta-light" aria-hidden="true" />
                  <span>Direct Founder Desk</span>
                </div>
                <p className="mt-1.5 text-sm text-stone-300">
                  Write directly to{" "}
                  <a
                    href={`mailto:${config.contactEmail}?subject=Leadvertize%20%E2%80%94%20Book%20a%20Demo`}
                    className="font-semibold text-paper underline decoration-terracotta-light underline-offset-4 hover:text-terracotta-light"
                  >
                    {config.contactEmail}
                  </a>
                </p>
              </div>

              <form
                onSubmit={handlePilotSubscribe}
                className="border border-white/12 bg-espresso-soft p-4"
              >
                <label
                  htmlFor="pilot-updates-email"
                  className="font-mono-tech block text-[0.68rem] uppercase tracking-[0.12em] text-stone-300"
                >
                  Follow Dubai pilot updates
                </label>
                <div className="mt-2.5 flex gap-2">
                  <input
                    id="pilot-updates-email"
                    type="email"
                    required
                    value={pilotEmail}
                    onChange={(e) => setPilotEmail(e.target.value)}
                    placeholder="you@agency.ae"
                    className="min-h-[40px] min-w-0 flex-1 border border-white/15 bg-espresso px-3 text-sm text-paper placeholder:text-stone-500 focus:border-terracotta-light focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pilotSubmitting}
                    className="font-mono-tech shrink-0 cursor-pointer bg-terracotta px-4 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-terracotta-dark disabled:opacity-60"
                  >
                    {pilotSubmitting ? "..." : "Join"}
                  </button>
                </div>
                {pilotStatus && (
                  <p role="status" className="mt-2 text-xs text-terracotta-light">
                    {pilotStatus.text}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Right Form Column (7 cols) — Crisp Tactile Paper 2-Step Form */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-start justify-center py-4"
              >
                <span className="font-mono-tech border border-sage/40 bg-sage-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                  CONFIRMED · REF {confirmation.data.referenceCode}
                </span>
                <h3 className="font-editorial mt-5 text-3xl font-medium text-espresso">
                  Your walkthrough is queued.
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-charcoal">
                  {confirmation.message}
                </p>

                <div className="mt-6 w-full divide-y divide-rule border-y border-rule text-sm">
                  <div className="flex justify-between py-2.5">
                    <span className="font-mono-tech text-xs uppercase text-stone-muted">
                      Company
                    </span>
                    <strong className="text-espresso">
                      {confirmation.data.companyName}
                    </strong>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="font-mono-tech text-xs uppercase text-stone-muted">
                      Email
                    </span>
                    <strong className="text-espresso">
                      {confirmation.data.email}
                    </strong>
                  </div>
                  {confirmation.data.preferredDate && (
                    <div className="flex justify-between py-2.5">
                      <span className="font-mono-tech text-xs uppercase text-stone-muted">
                        Preferred Slot
                      </span>
                      <strong className="text-espresso">
                        {confirmation.data.preferredDate}{" "}
                        {confirmation.data.preferredTimeSlot || ""}
                      </strong>
                    </div>
                  )}
                  <div className="flex justify-between py-2.5">
                    <span className="font-mono-tech text-xs uppercase text-stone-muted">
                      Timezone
                    </span>
                    <strong className="text-espresso">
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
                  className="font-mono-tech mt-6 cursor-pointer text-xs font-semibold uppercase tracking-[0.12em] text-terracotta underline underline-offset-4"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-7 flex items-baseline justify-between border-b border-rule pb-4">
                  <div>
                    <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-terracotta">
                      Step 0{step} / 02
                    </span>
                    <h3 className="font-editorial mt-1 text-2xl font-medium text-espresso">
                      {step === 1
                        ? "Tell us about your agency"
                        : "Choose a walkthrough window"}
                    </h3>
                  </div>
                  <span className="font-mono-tech hidden text-[0.68rem] uppercase tracking-wider text-stone-muted sm:inline">
                    ~45 seconds
                  </span>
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
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-fullName"
                          className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
                        >
                          Full Name *
                        </label>
                        <input
                          id="demo-fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          placeholder="Omar Al-Mansoori"
                          className="min-h-[46px] w-full border border-rule bg-limestone/45 px-3.5 text-sm text-espresso placeholder:text-stone-muted/70 focus:border-espresso focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.fullName?.[0] && (
                          <p className="mt-1 text-xs font-medium text-terracotta">
                            {fieldErrors.fullName[0]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-email"
                          className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
                        >
                          Work Email *
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="omar@agency.ae"
                          className="min-h-[46px] w-full border border-rule bg-limestone/45 px-3.5 text-sm text-espresso placeholder:text-stone-muted/70 focus:border-espresso focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.email?.[0] && (
                          <p className="mt-1 text-xs font-medium text-terracotta">
                            {fieldErrors.email[0]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-phone"
                          className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="+971 50 123 4567"
                          className="min-h-[46px] w-full border border-rule bg-limestone/45 px-3.5 text-sm text-espresso placeholder:text-stone-muted/70 focus:border-espresso focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.phone?.[0] && (
                          <p className="mt-1 text-xs font-medium text-terracotta">
                            {fieldErrors.phone[0]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-companyName"
                          className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
                        >
                          Agency / Company *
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
                          className="min-h-[46px] w-full border border-rule bg-limestone/45 px-3.5 text-sm text-espresso placeholder:text-stone-muted/70 focus:border-espresso focus:bg-white focus:outline-none"
                        />
                        {fieldErrors.companyName?.[0] && (
                          <p className="mt-1 text-xs font-medium text-terracotta">
                            {fieldErrors.companyName[0]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono-tech mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal">
                        Business Type
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {BUSINESS_TYPES.map((option) => {
                          const active = form.companyType === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() =>
                                updateField("companyType", option.value)
                              }
                              className={`cursor-pointer border px-3 py-2.5 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-espresso bg-espresso text-paper"
                                  : "border-rule bg-limestone/45 text-espresso hover:border-espresso"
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
                      className="mt-2 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 bg-terracotta px-6 text-xs font-bold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-terracotta-dark"
                    >
                      Continue to Scheduling
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <span className="font-mono-tech mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal">
                        Primary Market
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {MARKETS.map((option) => {
                          const active = form.market === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => updateField("market", option.value)}
                              className={`cursor-pointer border px-3 py-2.5 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-espresso bg-espresso text-paper"
                                  : "border-rule bg-limestone/45 text-espresso hover:border-espresso"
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
                          className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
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
                          className="min-h-[44px] w-full border border-rule bg-limestone/45 px-3 text-sm text-espresso focus:border-espresso focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="demo-timezone"
                          className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
                        >
                          Timezone
                        </label>
                        <select
                          id="demo-timezone"
                          value={form.timezone}
                          onChange={(e) => updateField("timezone", e.target.value)}
                          className="min-h-[44px] w-full border border-rule bg-limestone/45 px-3 text-sm text-espresso focus:border-espresso focus:bg-white focus:outline-none"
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
                      <span className="font-mono-tech mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal">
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
                              className={`font-mono-tech cursor-pointer border px-3 py-2 text-xs font-medium transition-colors ${
                                active
                                  ? "border-terracotta bg-terracotta text-paper"
                                  : "border-rule bg-limestone/45 text-espresso hover:border-espresso"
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
                        className="font-mono-tech mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal"
                      >
                        Current CRM or Notes (Optional)
                      </label>
                      <input
                        id="demo-notes"
                        type="text"
                        value={form.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        placeholder="e.g. HubSpot / Excel, ~3,000 past leads"
                        className="min-h-[44px] w-full border border-rule bg-limestone/45 px-3.5 text-sm text-espresso placeholder:text-stone-muted/70 focus:border-espresso focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-charcoal">
                        <input
                          type="checkbox"
                          checked={form.consentAccepted}
                          onChange={(e) =>
                            updateField("consentAccepted", e.target.checked)
                          }
                          className="mt-0.5 h-4 w-4 shrink-0 accent-terracotta"
                        />
                        <span>
                          I agree to be contacted by the Leadvertize team to
                          coordinate this walkthrough. Details are never shared
                          or sold.
                        </span>
                      </label>
                      {fieldErrors.consentAccepted?.[0] && (
                        <p className="mt-1 text-xs font-medium text-terracotta">
                          {fieldErrors.consentAccepted[0]}
                        </p>
                      )}
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="border border-terracotta/50 bg-terracotta/8 px-4 py-3 text-xs font-medium text-terracotta-dark"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="flex gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="font-mono-tech inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-1.5 border border-rule bg-paper px-4 text-xs font-semibold uppercase tracking-wider text-espresso hover:border-espresso"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Back
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 bg-terracotta px-6 text-xs font-bold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-terracotta-dark disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Confirm Walkthrough
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
