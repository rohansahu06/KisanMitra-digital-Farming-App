
import { Router } from "express";

import { aiAdviceController } from "../controllers/advice.controller";

const router = Router();

router.post("/ask", aiAdviceController);

export default router;
