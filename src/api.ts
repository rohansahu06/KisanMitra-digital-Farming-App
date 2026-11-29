
const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL || ""
).replace(/\/+$/, "");

export type SupportedLanguage = "Hindi" | "Chhattisgarhi";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

type PlantImage = {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
};

type VoiceResponse = {
  answer: string;
  language: SupportedLanguage;
};

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit,
  timeout = 60000
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error(
      "API URL missing. Configure EXPO_PUBLIC_API_URL in .env."
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    timeout
  );

  try {
    const response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      {
        ...options,
        signal: controller.signal,
      }
    );

    const result = await response.json().catch(() => null);

    if (!response.ok || result?.success !== true) {
      throw new Error(
        result?.message || `Request failed (${response.status})`
      );
    }

    return (result as ApiResponse<T>).data;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timed out. Please try again.");
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Backend connection failed. Check server and network."
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function diagnosePlant<T = unknown>(
  image: PlantImage
): Promise<T> {
  if (!image.uri) {
    throw new Error("Please select a plant image.");
  }

  const mimeType = image.mimeType || "image/jpeg";

  if (
    !["image/jpeg", "image/png", "image/webp"].includes(mimeType)
  ) {
    throw new Error("Only JPEG, PNG and WEBP images are supported.");
  }

  const formData = new FormData();

  formData.append(
    "image",
    {
      uri: image.uri,
      name: image.fileName || "plant-image.jpg",
      type: mimeType,
    } as any
  );

  return apiRequest<T>(
    "/api/plant/diagnose",
    {
      method: "POST",
      body: formData,
    },
    75000
  );
}

export async function sendVoiceMessage(
  message: string,
  language: SupportedLanguage
): Promise<VoiceResponse> {
  if (!message.trim()) {
    throw new Error("Please enter your message.");
  }

  return apiRequest<VoiceResponse>(
    "/api/voice/chat",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message.trim(),
        language,
      }),
    },
    45000
  );
}
