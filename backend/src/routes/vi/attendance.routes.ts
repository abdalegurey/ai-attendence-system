// src/routes/attendance.routes.ts

import { attendence } from "@/src/controllers";
import { authenticate } from "@/src/middleware/auth.middleware";
import express from "express";
// import {
//   checkIn,
//   checkOut,
//   getAttendance,
// } from "../controllers/attendance.controller";
// import { protect } from "../middlewares/auth";

const router = express.Router();
router.use(authenticate)
router.post("/check-in",  attendence.checkIn);
router.delete("/:id", attendence.deleteAttendance);

router.get("/",  attendence.getAttendance);

export default router;
