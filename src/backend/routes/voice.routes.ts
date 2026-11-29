
import { Router } from "express";
import { voiceChatController } from "../controllers/voice.controller";

const router = Router();

router.post("/chat", voiceChatController);

export default router;
