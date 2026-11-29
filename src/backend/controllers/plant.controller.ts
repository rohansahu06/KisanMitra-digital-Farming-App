import type { Request, Response, NextFunction } from "express";
import type {} from "multer";

import { diagnosePlant } from "../services/plant.service";

export const diagnosePlantController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const image = req.file;

    if (!image) {
      res.status(400).json({
        success: false,
        message: "Plant image is required.",
      });
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(image.mimetype)) {
      res.status(415).json({
        success: false,
        message: "Unsupported image format.",
      });
      return;
    }

    if (!image.buffer || image.buffer.length === 0) {
      res.status(400).json({
        success: false,
        message: "Uploaded image is empty.",
      });
      return;
    }

    const diagnosis = await diagnosePlant(
      image.buffer.toString("base64"),
      image.mimetype
    );

    res.status(200).json({
      success: true,
      message: "Plant diagnosis completed successfully.",
      data: diagnosis,
    });
  } catch (error) {
    next(error);
  }
};
