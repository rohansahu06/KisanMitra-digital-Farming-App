
import type { Request, Response, NextFunction } from "express";

import {
  generateVoiceResponse,
  type SupportedLanguage,
} from "../services/voice.service";

const ALLOWED_TOPICS = [
  "Crop Disease",
  "Soil Health",
  "Pest Control",
  "Fertilizers",
  "Irrigation",
  "Other",
];

export const aiAdviceController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = req.body as Record<string, unknown>;

    const { topic, message } = body;

    const language =
      body.language === undefined ? "Hindi" : body.language;

    if (
      typeof topic !== "string" ||
      !ALLOWED_TOPICS.includes(topic)
    ) {
      res.status(400).json({
        success: false,
        message: "Please select a valid farming topic.",
      });
      return;
    }

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Please describe your farming problem.",
      });
      return;
    }

    if (message.trim().length > 1000) {
      res.status(400).json({
        success: false,
        message: "Problem description cannot exceed 1000 characters.",
      });
      return;
    }

    if (
      typeof language !== "string" ||
      !["Hindi", "Chhattisgarhi"].includes(language)
    ) {
      res.status(400).json({
        success: false,
        message: "Supported languages are Hindi and Chhattisgarhi.",
      });
      return;
    }

    const prompt = `
Farming problem category: ${topic}

Farmer's problem:
${message.trim()}

Provide practical agricultural guidance for this specific problem.
Explain possible causes, recommended next steps and precautions.
Do not invent pesticide names, dosage instructions or guaranteed cures.
Recommend a local agricultural expert when the information is insufficient.
`;

    const answer = await generateVoiceResponse({
      message: prompt,
      language: language as SupportedLanguage,
      history: [],
    });

    res.status(200).json({
      success: true,
      message: "AI farming advice generated successfully.",
      data: {
        topic,
        answer,
        language,
      },
    });
  } catch (error) {
    next(error);
  }
};
