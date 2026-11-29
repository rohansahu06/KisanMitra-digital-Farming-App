
import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env";

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
});

export type SupportedLanguage = "Hindi" | "Chhattisgarhi";

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

interface VoiceAssistantInput {
  message: string;
  language: SupportedLanguage;
  history?: ChatMessage[];
}

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 10;

const getLanguageInstruction = (
  language: SupportedLanguage
): string => {
  if (language === "Chhattisgarhi") {
    return `
Respond in natural, simple Chhattisgarhi.
Use familiar Chhattisgarhi expressions understandable
to farmers in Chhattisgarh.
Avoid complicated English and technical vocabulary.
`;
  }

  return `
Respond in simple, natural Hindi.
Use language that Indian farmers can easily understand.
Avoid unnecessary English words.
`;
};

export const generateVoiceResponse = async ({
  message,
  language,
  history = [],
}: VoiceAssistantInput): Promise<string> => {
  const trimmedMessage = message?.trim();

  if (!trimmedMessage) {
    throw new Error("Please enter a message.");
  }

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    throw new Error("Message cannot exceed 2000 characters.");
  }

  if (!["Hindi", "Chhattisgarhi"].includes(language)) {
    throw new Error("Unsupported language selected.");
  }

  if (!Array.isArray(history)) {
    throw new Error("Invalid conversation history.");
  }

  if (history.length > MAX_HISTORY_MESSAGES) {
    throw new Error("Conversation history limit exceeded.");
  }

  const validHistory = history.map((item) => {
    if (
      !item ||
      !["user", "assistant"].includes(item.role) ||
      typeof item.text !== "string" ||
      !item.text.trim() ||
      item.text.length > MAX_MESSAGE_LENGTH
    ) {
      throw new Error("Invalid conversation history message.");
    }

    return {
      role: item.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: item.text.trim() }],
    };
  });

  const systemInstruction = `
You are KisanMitra, a helpful agricultural assistant
for farmers in India, especially Chhattisgarh.

Your responsibilities:
- Answer farming and agriculture questions.
- Help with crop diseases, pests and plant care.
- Explain irrigation, fertilizers and soil management.
- Give practical, safe farming guidance.
- Explain agricultural concepts in farmer-friendly language.

Safety rules:
- Never invent scientific facts or medicine availability.
- Never guarantee crop recovery or yield.
- Do not recommend dangerous pesticide combinations.
- Do not invent pesticide dosage instructions.
- Advise farmers to follow approved product labels.
- Recommend local agricultural experts when diagnosis is uncertain.
- If a question is unrelated to agriculture, politely guide
  the user back to farming topics.
- Never claim to be a human agricultural expert.

${getLanguageInstruction(language)}
`;

  try {
    const response = await ai.models.generateContent({
      model: env.GEMINI_MODEL,

      contents: [
        ...validHistory,
        {
          role: "user",
          parts: [{ text: trimmedMessage }],
        },
      ],

      config: {
        systemInstruction,
        temperature: 0.5,
        maxOutputTokens: 1024,
      },
    });

    const answer = response.text?.trim();

    if (!answer) {
      throw new Error("AI returned an empty response.");
    }

    return answer;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "AI returned an empty response."
    ) {
      throw error;
    }

    throw new Error(
      "Voice assistant is temporarily unavailable. Please try again."
    );
  }
};
