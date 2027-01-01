import type { PlanInterest } from "@/lib/api";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Problem", href: "#problem", id: "problem" },
  { label: "Platform", href: "#engines", id: "engines" },
  { label: "Workflow", href: "#workflow", id: "workflow" },
  { label: "Founder", href: "#founder", id: "founder" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "Roadmap", href: "#roadmap", id: "roadmap" },
];

export interface EngineItem {
  id: string;
  number: string;
  tabLabel: string;
  tag: string;
  title: string;
  lede: string;
  bullets: string[];
  preview: {
    badge: string;
    heading: string;
    sublabel: string;
    rows: {
      title: string;
      detail: string;
      status: string;
      tone: "teal" | "blue" | "navy" | "amber";
    }[];
    footerNote: string;
  };
}

export const ENGINES: EngineItem[] = [
  {
    id: "reactivation",
    number: "1",
    tabLabel: "Lead Reactivation",
    tag: "Engine 01 · Recover",
    title: "AI Lead Reactivation",
    lede: "Your existing database is your lowest-cost pipeline. Leadvertize imports it, segments dormant contacts, and re-engages the prospects most likely to move now — with human approval before launch.",
    bullets: [
      "Import leads from CRMs, CSV spreadsheets, and legacy databases with duplicate checks",
      "Segment dormant contacts by location interest, property type, budget, and last activity",
      "Generate personalised reactivation drafts grounded in approved company facts",
      "Surface buyers showing renewed intent and pause automation immediately on reply or opt-out",
    ],
    preview: {
      badge: "Illustrative Campaign Preview",
      heading: "Dormant Buyer Segment",
      sublabel: "Consent-checked · Approval required",
      rows: [
        {
          title: "Dubai Marina — 2BR Investors (90d+ inactive)",
          detail: "Eligible contacts segmented · suppression list applied",
          status: "Ready",
          tone: "teal",
        },
        {
          title: "Off-Plan Waterfront Enquiries",
          detail: "Personalised follow-up drafts awaiting manager approval",
          status: "In Review",
          tone: "blue",
        },
        {
          title: "Renewed-Intent Replies",
          detail: "Warm prospects surfaced directly for sales handover",
          status: "Prioritised",
          tone: "amber",
        },
      ],
      footerNote: "Human review gate enabled · Opt-out & quiet-hour safeguards active",
    },
  },
  {
    id: "authority",
    number: "2",
    tabLabel: "Authority & Content",
    tag: "Engine 02 · Build Trust",
    title: "AI Authority & Content",
    lede: "High-value property buyers research long before they book a viewing. Build consistent market authority shaped around your founder voice, listings focus, and real investor questions.",
    bullets: [
      "Learns your brokerage brand voice, founder persona, services, and positioning",
      "Researches real buyer and investor questions across your target communities",
      "Drafts articles, market briefs, social posts, and video scripts in your style",
      "Distributes approved content across your website and connected channels",
    ],
    preview: {
      badge: "Illustrative Content Brief",
      heading: "Company Persona Studio",
      sublabel: "Grounded in approved knowledge base",
      rows: [
        {
          title: "Investor Guide: Rental Yields in Emerging Communities",
          detail: "Long-form article · matched to agency advisory tone",
          status: "Approved",
          tone: "teal",
        },
        {
          title: "Founder Short-Form Script: Off-Plan Due Diligence",
          detail: "60-second authority brief · zero unverified claims",
          status: "Scheduled",
          tone: "blue",
        },
        {
          title: "Quarterly Buyer FAQ Digest",
          detail: "Repurposed across LinkedIn, email, and landing hub",
          status: "Drafted",
          tone: "navy",
        },
      ],
      footerNote: "Consistent authority publishing without generic filler",
    },
  },
  {
    id: "prospecting",
    number: "3",
    tabLabel: "Prospecting & Outreach",
    tag: "Engine 03 · Grow",
    title: "AI Prospecting & Outreach",
    lede: "Expand beyond existing databases with structured, market-specific prospecting that identifies relevant buyers and investors and initiates tailored conversations.",
    bullets: [
      "Identify relevant prospective buyers, landlords, and property investors",
      "Build targeted prospect segments aligned to your active developments",
      "Run personalised outreach with managed, compliant follow-up sequences",
      "Route interested replies directly into your qualification and booking pipeline",
    ],
    preview: {
      badge: "Illustrative Outreach Flow",
      heading: "Targeted Investor Pipeline",
      sublabel: "Managed sequences · compliance-first",
      rows: [
        {
          title: "GCC & UK Cross-Border Portfolio Buyers",
          detail: "Curated audience matched to developer inventory",
          status: "Segmented",
          tone: "blue",
        },
        {
          title: "Tailored Market Introduction Sequence",
          detail: "Multi-touch follow-up with automatic stop-on-reply",
          status: "Active",
          tone: "teal",
        },
        {
          title: "Interested Prospect Handover",
          detail: "Transferred with full context into pipeline inbox",
          status: "Qualified",
          tone: "amber",
        },
      ],
      footerNote: "Every reply routes cleanly into the unified Leadvertize inbox",
    },
  },
  {
    id: "sales-agent",
    number: "4",
    tabLabel: "AI Sales Agent",
    tag: "Engine 04 · Convert",
    title: "AI Sales Agent",
    lede: "Respond to incoming enquiries within minutes using only approved business knowledge — qualifying budget, timeline, and property intent before handing a warm meeting to your human team.",
    bullets: [
      "Answers buyer enquiries strictly from approved company facts — never inventing prices or returns",
      "Qualifies location preference, property type, budget range, and purchase timeline",
      "Supports instant human takeover, assignment, and pause controls from a shared inbox",
      "Books qualified meetings with automated reminders and structured handover notes",
    ],
    preview: {
      badge: "Illustrative Inbox Handover",
      heading: "AI-Assisted Qualification",
      sublabel: "Human takeover available anytime",
      rows: [
        {
          title: "Inbound Reply: “Still exploring 2BR investment units”",
          detail: "AI responds with approved community overview & timeline check",
          status: "AI Active",
          tone: "blue",
        },
        {
          title: "Qualification Captured: Q2 Timeline · Investment Purpose",
          detail: "Structured notes attached to lead timeline",
          status: "Qualified",
          tone: "teal",
        },
        {
          title: "Advisor Consultation Booked & Confirmed",
          detail: "Calendar invite sent · assigned to Senior Sales Advisor",
          status: "Handed Over",
          tone: "amber",
        },
      ],
      footerNote: "Guardrailed AI: escalates unknowns to your team automatically",
    },
  },
  {
    id: "revops",
    number: "5",
    tabLabel: "Revenue Operations",
    tag: "Engine 05 · Measure",
    title: "Revenue Operations",
    lede: "One operational source of truth across marketing, reactivation, conversations, and appointments — so leadership sees exactly where pipeline grows and where deals stall.",
    bullets: [
      "Unified lead database with full activity timeline, consent history, and ownership",
      "Campaign delivery, reply rate, opt-out, and follow-up monitoring in one view",
      "End-to-end lead-to-appointment attribution across every active engine",
      "Clear stage progression and team handoff visibility without spreadsheet stitching",
    ],
    preview: {
      badge: "Illustrative Pipeline Attribution",
      heading: "Full-Funnel Visibility",
      sublabel: "Every stage reconciled to live events",
      rows: [
        {
          title: "Database Eligibility & Suppression Audit",
          detail: "Clear count of reachable vs. suppressed contacts",
          status: "Tracked",
          tone: "navy",
        },
        {
          title: "Reactivation → Qualified Reply Progression",
          detail: "Attribution linked per campaign, segment, and owner",
          status: "Measured",
          tone: "blue",
        },
        {
          title: "Appointments Confirmed & Completed",
          detail: "Real booking status — never conflating leads with closed sales",
          status: "Verified",
          tone: "teal",
        },
      ],
      footerNote: "Transparent metrics with explicit reporting windows",
    },
  },
];

export interface WorkflowStep {
  step: number;
  title: string;
  shortDesc: string;
  detail: string;
  engine: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    title: "Content & Authority",
    shortDesc: "Persona-driven content builds investor trust.",
    detail:
      "Establish brokerage credibility with market insights tailored to your real estate niche and founder voice.",
    engine: "Authority Engine",
  },
  {
    step: 2,
    title: "Lead Capture & Prospecting",
    shortDesc: "New buyers and investors enter one system.",
    detail:
      "Bring portal enquiries, ad leads, and targeted investor prospects into a single clean database.",
    engine: "Prospecting Engine",
  },
  {
    step: 3,
    title: "Lead Reactivation",
    shortDesc: "Dormant database contacts are re-engaged.",
    detail:
      "Import legacy CRM and spreadsheet contacts, verify eligibility, and launch approved reactivation campaigns.",
    engine: "Reactivation Engine",
  },
  {
    step: 4,
    title: "Personalised Engagement",
    shortDesc: "Relevant follow-up, timed and tailored.",
    detail:
      "Contextual messages reflect each contact's past property interest while respecting quiet hours and opt-outs.",
    engine: "Reactivation Engine",
  },
  {
    step: 5,
    title: "AI Sales Agent",
    shortDesc: "Enquiries answered with approved information.",
    detail:
      "Prompt, accurate responses grounded solely in your approved business facts — with instant human takeover.",
    engine: "AI Sales Agent",
  },
  {
    step: 6,
    title: "Lead Qualification",
    shortDesc: "Serious buyers separated from browsers.",
    detail:
      "Capture location preference, property type, budget range, and timeline before consuming advisor hours.",
    engine: "AI Sales Agent",
  },
  {
    step: 7,
    title: "Appointment Booking",
    shortDesc: "Qualified meetings scheduled and reminded.",
    detail:
      "Sync with your calendar or booking link, send reminders, and hand over full conversation context.",
    engine: "AI Sales Agent",
  },
  {
    step: 8,
    title: "Revenue Tracking",
    shortDesc: "Every step measured in one dashboard.",
    detail:
      "Monitor delivery, replies, qualification rates, and confirmed appointments across your team.",
    engine: "RevOps Dashboard",
  },
];

export interface PricingTier {
  id: PlanInterest;
  name: string;
  price: string;
  cadence?: string;
  audience: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$149",
    cadence: "/month",
    audience: "For smaller agencies starting with dormant lead reactivation.",
    ctaLabel: "Enquire about Starter",
    features: [
      "Lead CSV import, deduplication & segmentation",
      "AI-drafted reactivation campaigns with approval",
      "Automated follow-up with opt-out safeguards",
      "Assisted onboarding & workspace setup",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$299",
    cadence: "/month",
    audience: "For growing teams adding AI qualification and booking.",
    featured: true,
    ctaLabel: "Enquire about Growth",
    features: [
      "Everything in Starter",
      "Authority & company-persona content engine",
      "AI Sales Agent with human inbox takeover",
      "Calendar appointment booking & reminders",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "$599",
    cadence: "/month",
    audience: "For property developers and larger agencies running full RevOps.",
    ctaLabel: "Enquire about Professional",
    features: [
      "Everything in Growth",
      "Prospecting & targeted outreach engine",
      "Full RevOps dashboard & funnel attribution",
      "Priority implementation & team training",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    audience: "For brokerage groups needing bespoke integrations and scale.",
    ctaLabel: "Talk to Us",
    features: [
      "Everything in Professional",
      "Enterprise CRM & custom API integrations",
      "Higher-volume AI usage & multi-branch workspaces",
      "Dedicated RevOps implementation support",
    ],
  },
];

export interface RoadmapStage {
  stage: number;
  label: string;
  title: string;
  description: string;
  status: "active" | "upcoming";
}

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: 1,
    label: "Stage 1 · Active Focus",
    title: "Reactivate",
    description:
      "Core CRM/CSV import, lead segmentation, consent controls, and approved reactivation campaigns with Dubai pilot agencies.",
    status: "active",
  },
  {
    stage: 2,
    label: "Stage 2",
    title: "Converse & Book",
    description:
      "Personalised AI follow-ups, guardrailed qualification conversations, human takeover, and calendar booking.",
    status: "upcoming",
  },
  {
    stage: 3,
    label: "Stage 3",
    title: "Measure",
    description:
      "Unified Revenue Operations dashboard, funnel attribution, and team handoff reporting.",
    status: "upcoming",
  },
  {
    stage: 4,
    label: "Stage 4",
    title: "Build Authority",
    description:
      "Company-persona content intelligence and multi-channel market publishing.",
    status: "upcoming",
  },
  {
    stage: 5,
    label: "Stage 5",
    title: "Scale",
    description:
      "Browser extension, broader CRM ecosystem integrations, and self-service onboarding across UK & Pakistan.",
    status: "upcoming",
  },
];
