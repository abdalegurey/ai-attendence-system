// src/routes/employee.routes.ts

import { employee } from "@/src/controllers";
import { authenticate } from "@/src/middleware/auth.middleware";
import express from "express";
// import {
//   createEmployee,
//   getEmployees,
//   updateEmployee,
//   deleteEmployee,
// } from "../controllers/employee.controller";

// import { protect } from "../middlewares/auth";

const router = express.Router();
router.use(authenticate)
router.post("/",  employee.createEmployee);
router.get("/",  employee.getEmployees);
router.put("/:id", employee.updateEmployee);
router.delete("/:id", employee.deleteEmployee);

export default router;
