import { Router } from "express";

import { ai } from "@/src/controllers";
import { authenticate } from "@/src/middleware/auth.middleware";

const router = Router();

router.use(authenticate)
router.post("/", ai.askAI);

export default router;

