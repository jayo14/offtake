import type {
  AnalyzeResponse,
  FactoryChallengeInput,
  PresetsResponse,
  PrototypeIntakeInput,
  ResearchPrototype,
} from "@/types/offtake";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") || "http://localhost:8000";

const API_TIMEOUT_MS = 1800;

async function fetchWithTimeout<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs: number = API_TIMEOUT_MS
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API error ${response.status}: ${response.statusText}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchPresetsFromApi(): Promise<PresetsResponse> {
  return fetchWithTimeout<PresetsResponse>("/api/v1/presets", { method: "GET" });
}

export async function diagnoseViaApi(
  payload: FactoryChallengeInput
): Promise<AnalyzeResponse> {
  return fetchWithTimeout<AnalyzeResponse>("/api/v1/diagnose", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function onboardPrototypeViaApi(
  payload: PrototypeIntakeInput
): Promise<ResearchPrototype> {
  return fetchWithTimeout<ResearchPrototype>("/api/v1/prototypes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
