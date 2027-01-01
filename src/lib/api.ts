const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

export type PlanInterest =
  | "starter"
  | "growth"
  | "professional"
  | "enterprise"
  | "undecided";

export type CompanyType =
  | "real_estate_agency"
  | "property_developer"
  | "brokerage_group"
  | "other";

export type TargetMarket = "dubai_uae" | "united_kingdom" | "pakistan" | "other";

export interface LandingConfig {
  brand: string;
  tagline: string;
  contactEmail: string;
  pilot: {
    activeMarket: string;
    cohortLabel: string;
    upcomingMarkets: string[];
  };
  demoSlots: string[];
  databaseSizes: string[];
}

export interface DemoRequestPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  companyType: CompanyType;
  market: TargetMarket;
  planInterest: PlanInterest;
  databaseSize?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  timezone: string;
  notes?: string;
  consentAccepted: true;
  sourcePage?: string;
  website?: string;
}

export interface DemoRequestSuccess {
  ok: true;
  duplicate: boolean;
  message: string;
  data: {
    id: string;
    referenceCode: string;
    fullName: string;
    email: string;
    companyName: string;
    planInterest: PlanInterest;
    preferredDate: string | null;
    preferredTimeSlot: string | null;
    timezone: string;
    status: string;
    createdAt: string;
  };
}

export interface ApiErrorResponse {
  ok: false;
  error: {
    code: string;
    message: string;
    fields?: Record<string, string[]>;
  };
}

export interface PilotUpdateSuccess {
  ok: true;
  alreadySubscribed: boolean;
  message: string;
  data: {
    id: string;
    email: string;
    market: TargetMarket;
    createdAt: string;
  };
}

export const DEFAULT_LANDING_CONFIG: LandingConfig = {
  brand: "Leadvertize",
  tagline: "Turn Missed Opportunities Into Revenue.",
  contactEmail: "muradbutt256@gmail.com",
  pilot: {
    activeMarket: "Dubai, UAE",
    cohortLabel: "Dubai Real Estate Pilot — Accepting Agencies & Developers",
    upcomingMarkets: ["United Kingdom", "Pakistan"],
  },
  demoSlots: [
    "09:00 – 10:00",
    "11:00 – 12:00",
    "14:00 – 15:00",
    "16:00 – 17:00",
    "18:00 – 19:00",
  ],
  databaseSizes: [
    "Under 1,000 leads",
    "1,000 – 5,000 leads",
    "5,000 – 25,000 leads",
    "25,000+ leads",
  ],
};

export async function fetchLandingConfig(): Promise<LandingConfig> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/landing/config`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return DEFAULT_LANDING_CONFIG;
    const json = (await response.json()) as { ok: boolean; data?: LandingConfig };
    return json.ok && json.data ? json.data : DEFAULT_LANDING_CONFIG;
  } catch {
    return DEFAULT_LANDING_CONFIG;
  }
}

export async function submitDemoRequest(
  payload: DemoRequestPayload
): Promise<DemoRequestSuccess | ApiErrorResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/demo-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    const json = (await response.json()) as DemoRequestSuccess | ApiErrorResponse;
    return json;
  } catch {
    return {
      ok: false,
      error: {
        code: "NETWORK_ERROR",
        message:
          "Unable to reach the Leadvertize server right now. Please try again or email muradbutt256@gmail.com directly.",
      },
    };
  }
}

export async function subscribePilotUpdates(payload: {
  email: string;
  market: TargetMarket;
  consentAccepted: true;
  website?: string;
}): Promise<PilotUpdateSuccess | ApiErrorResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/pilot-updates`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    const json = (await response.json()) as PilotUpdateSuccess | ApiErrorResponse;
    return json;
  } catch {
    return {
      ok: false,
      error: {
        code: "NETWORK_ERROR",
        message: "Unable to connect right now. Please try again in a moment.",
      },
    };
  }
}

export interface ChatReplySuccess {
  ok: true;
  data: {
    reply: string;
    suggestDemo: boolean;
    quickReplies: string[];
    timestamp: string;
  };
}

export async function sendChatMessage(
  message: string
): Promise<ChatReplySuccess | ApiErrorResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ message }),
    });
    const json = (await response.json()) as ChatReplySuccess | ApiErrorResponse;
    return json;
  } catch {
    return {
      ok: false,
      error: {
        code: "NETWORK_ERROR",
        message:
          "I couldn’t reach the server right now. You can book a demo below or email muradbutt256@gmail.com directly.",
      },
    };
  }
}
