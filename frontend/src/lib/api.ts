import { getActiveCompanySession } from "@/lib/companySession";

export interface TrackResult {
  user_id?: string;
  emissions_kg: number;
  total_emissions: number;
  users: Record<string, number>;
  timestamp?: string;
  tx_hash?: string;
  block_number?: number;
  model_id?: string;
  region?: string;
}

export interface SessionData {
  company_name: string;
  llm_name: string;
  total_emissions: number;
  users: Record<string, number>;
  results: TrackResult[];
}

export interface MarketplaceData {
  company_name: string;
  llm_name: string;
  total_emissions_kg: number;
  total_credits: number;
  estimated_cost_inr: number;
  emission_logs: Array<{
    user_id?: string;
    timestamp?: string;
    emissions_kg: number;
    credits: number;
    cost_inr: number;
    tx_hash?: string;
  }>;
  user_count: number;
  user_emissions: Record<string, number>;
}

export interface RunAIResponse {
  user: string;
  task: string;
  message: string;
  tracking: TrackResult;
}

const API_BASE_URL = "http://127.0.0.1:8000";

const getSessionQuery = () => {
  const session = getActiveCompanySession();

  if (!session) {
    throw new Error("Missing active company session");
  }

  return new URLSearchParams({
    company_name: session.companyName,
    llm_name: session.llmName,
  });
};

export const fetchSessionData = async (): Promise<SessionData> => {
  const query = getSessionQuery();
  const response = await fetch(`${API_BASE_URL}/session?${query.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch session data");
  }

  return response.json();
};

export const runTracking = async (userId?: string): Promise<TrackResult> => {
  const query = getSessionQuery();

  if (userId) {
    query.set("user_id", userId);
  }

  const response = await fetch(`${API_BASE_URL}/track?${query.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to run model tracking");
  }

  return response.json();
};

export const runAIChat = async (user: string, task: string): Promise<RunAIResponse> => {
  const session = getActiveCompanySession();

  if (!session) {
    throw new Error("Missing active company session");
  }

  const response = await fetch(`${API_BASE_URL}/run-ai`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      company_name: session.companyName,
      llm_name: session.llmName,
      user,
      task,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to run AI simulation");
  }

  return response.json();
};

export const fetchMarketplaceData = async (): Promise<MarketplaceData> => {
  const query = getSessionQuery();
  const response = await fetch(`${API_BASE_URL}/marketplace/data?${query.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch marketplace data");
  }

  return response.json();
};
