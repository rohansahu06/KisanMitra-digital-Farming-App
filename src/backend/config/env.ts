
import dotenv from "dotenv";

dotenv.config();

const getRequiredValue = (key: string): string => {
  const value = process.env[key]?.trim();

  if (!value) {
    throw new Error(`Environment variable "${key}" is missing.`);
  }

  return value;
};

const getPort = (): number => {
  const value = Number(process.env.PORT || 5000);

  if (!Number.isInteger(value) || value < 1 || value > 65535) {
    throw new Error("PORT must be a valid port between 1 and 65535.");
  }

  return value;
};

const nodeEnv = process.env.NODE_ENV || "development";

if (!["development", "production", "test"].includes(nodeEnv)) {
  throw new Error("NODE_ENV must be development, production or test.");
}

const geminiApiKey = getRequiredValue("GEMINI_API_KEY");

if (
  geminiApiKey === "YOUR_API_KEY" ||
  geminiApiKey === "YOUR_ACTUAL_API_KEY"
) {
  throw new Error("Please provide a valid Gemini API key.");
}

export const env = Object.freeze({
  PORT: getPort(),
  GEMINI_API_KEY: geminiApiKey,
  GEMINI_MODEL: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
  NODE_ENV: nodeEnv,
  IS_PRODUCTION: nodeEnv === "production",
});
