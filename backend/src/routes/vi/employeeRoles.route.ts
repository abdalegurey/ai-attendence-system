import { employeeRole } from "@/src/controllers";
import { authenticate } from "@/src/middleware/auth.middleware";
import { validate } from "@/src/middleware/validation.middleware";
import { employeeRoleValidateSchema } from "@/src/validators/employeRole.validate";
import express from "express";

// import {
//   createRole,
//   getRoles,
//   getRole,
//   updateRole,
//   deleteRole,
// } from "../controllers/employeeRole.controller";

const router = express.Router();





router.use(authenticate)
router.post("/",  validate(employeeRoleValidateSchema),employeeRole.createRole);
router.get("/", employeeRole.getRoles);
router.get("/:id",  employeeRole.getRole);
router.put("/:id", employeeRole. updateRole);
router.delete("/:id",employeeRole.deleteRole);

export default router;
