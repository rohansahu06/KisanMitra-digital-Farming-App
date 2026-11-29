
import type { Request, Response, NextFunction } from "express";

import {
  generateVoiceResponse,
  type ChatMessage,
  type SupportedLanguage,
} from "../services/voice.service";

export const voiceChatController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = req.body as Record<string, unknown>;

    const { message, language, history } = body;

    if (typeof message !== "string" || !message.trim()) {
      res.status(400).json({
        success: false,
        message: "Please provide a valid message.",
      });
      return;
    }

    if (typeof language !== "string") {
      res.status(400).json({
        success: false,
        message: "Please select a language.",
      });
      return;
    }

    if (!["Hindi", "Chhattisgarhi"].includes(language)) {
      res.status(400).json({
        success: false,
        message: "Supported languages are Hindi and Chhattisgarhi.",
      });
      return;
    }

    if (history !== undefined && !Array.isArray(history)) {
      res.status(400).json({
        success: false,
        message: "Invalid conversation history.",
      });
      return;
    }

    if (Array.isArray(history) && history.length > 10) {
      res.status(400).json({
        success: false,
        message: "Maximum 10 conversation messages are allowed.",
      });
      return;
    }

    const answer = await generateVoiceResponse({
      message,
      language: language as SupportedLanguage,
      history: history as ChatMessage[] | undefined,
    });

    res.status(200).json({
      success: true,
      message: "Response generated successfully.",
      data: {
        answer,
        language,
      },
    });
  } catch (error) {
    next(error);
  }
};
