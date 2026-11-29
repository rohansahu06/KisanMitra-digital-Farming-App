
import type {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";

import multer from "multer";

export const errorMiddleware: ErrorRequestHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (res.headersSent) {
    return;
  }

  // Multer upload errors
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      res.status(413).json({
        success: false,
        message: "Image size must not exceed 8 MB.",
      });
      return;
    }

    if (error.code === "LIMIT_FILE_COUNT") {
      res.status(400).json({
        success: false,
        message: "Only one image can be uploaded at a time.",
      });
      return;
    }

    if (error.code === "LIMIT_UNEXPECTED_FILE") {
      res.status(400).json({
        success: false,
        message: "Unexpected image field. Use the field name 'image'.",
      });
      return;
    }

    res.status(400).json({
      success: false,
      message: "Image upload failed.",
    });
    return;
  }

  // Invalid JSON request
  if (
    error instanceof SyntaxError &&
    "status" in error &&
    error.status === 400
  ) {
    res.status(400).json({
      success: false,
      message: "Invalid JSON request body.",
    });
    return;
  }

  // Unsupported image format
  if (
    error instanceof Error &&
    error.message === "Only JPEG, PNG and WEBP images are allowed."
  ) {
    res.status(415).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // Log internal error without exposing sensitive details
  console.error(
    "[API ERROR]",
    error instanceof Error ? error.message : "Unknown server error"
  );

  res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again later.",
  });
};
