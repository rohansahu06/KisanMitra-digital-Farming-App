
import { Router } from "express";
import multer from "multer";

import { diagnosePlantController } from "../controllers/plant.controller";

const router = Router();

const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 8 * 1024 * 1024,
    files: 1,
    fields: 0,
  },

  fileFilter: (_req, file, callback) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      callback(
        new Error("Only JPEG, PNG and WEBP images are allowed.")
      );
      return;
    }

    callback(null, true);
  },
});

router.post(
  "/diagnose",
  upload.single("image"),
  diagnosePlantController
);

export default router;
