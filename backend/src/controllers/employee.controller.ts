// src/controllers/employee.controller.ts

import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { employeeSchema } from "../validators/employee.validator";
import { Employee } from "../models/employee.register";

import {
  ConflictError,
  NotFoundError,
  UnAuthorizedError,

} from "../util/errors";

import { logger } from "../util/logger";
import { sendResponse } from "../util/response";

/* ======================================================
   CREATE EMPLOYEE
====================================================== */
export const createEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      throw new  UnAuthorizedError("Unauthorized");
    }

    const validated = employeeSchema.parse(req.body);

    // same email per same user
    const exists = await Employee.findOne({
      email: validated.email,
      userId,
    });

    if (exists) {
      throw new ConflictError(
        "Employee email already exists"
      );
    }

    const employee = await Employee.create({
      ...validated,
      userId,
    });

    logger.info("Employee Created", {
      employeeId: employee._id,
      userId,
    });

    return sendResponse(
      res,
      201,
      true,
      "Employee created successfully",
      employee
    );
  } catch (error: any) {
    logger.error("Create Employee Failed", {
      error: error.message,
    });

    

    next(error);
  }
};

/* ======================================================
   GET ALL EMPLOYEES
====================================================== */
export const getEmployees = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnAuthorizedError("Unauthorized");
    }

    const employees = await Employee.find({
      userId,
    })
      .populate("roleId", "name")
      .sort({ createdAt: -1 });

    logger.info("Employees fetched", {
      userId,
      count: employees.length,
    });

    return sendResponse(
      res,
      200,
      true,
      "Employees fetched successfully",
      employees
    );
  } catch (error: any) {
    logger.error("Fetch Employees Failed", {
      error: error.message,
    });

    next(error);
  }
};

/* ======================================================
   GET SINGLE EMPLOYEE
====================================================== */
export const getEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnAuthorizedError("Unauthorized");
    }

    const employee = await Employee.findOne({
      _id: req.params.id,
      userId,
    }).populate("roleId", "name");

    if (!employee) {
      throw new NotFoundError(
        "Employee not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "Employee fetched successfully",
      employee
    );
  } catch (error: any) {
    logger.error("Get Employee Failed", {
      error: error.message,
    });

    next(error);
  }
};

/* ======================================================
   UPDATE EMPLOYEE
====================================================== */
export const updateEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnAuthorizedError("Unauthorized");
    }

    const validated = employeeSchema.partial().parse(
      req.body
    );

    // haddii email la bedelayo duplicate check
    if (validated.email) {
      const exists = await Employee.findOne({
        email: validated.email,
        userId,
        _id: { $ne: req.params.id },
      });

      if (exists) {
        throw new ConflictError(
          "Employee email already exists"
        );
      }
    }

    const employee = await Employee.findOneAndUpdate(
      {
        _id: req.params.id,
        userId,
      },
      validated,
      {
        new: true,
        runValidators: true,
      }
    ).populate("roleId", "name");

    if (!employee) {
      throw new NotFoundError(
        "Employee not found"
      );
    }

    logger.info("Employee Updated", {
      employeeId: employee._id,
      userId,
    });

    return sendResponse(
      res,
      200,
      true,
      "Employee updated successfully",
      employee
    );
  } catch (error: any) {
    logger.error("Update Employee Failed", {
      error: error.message,
    });

    next(error);
  }
};

/* ======================================================
   DELETE EMPLOYEE
====================================================== */
export const deleteEmployee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      throw new  UnAuthorizedError("Unauthorized");
    }

    const employee = await Employee.findOneAndDelete({
      _id: req.params.id,
      userId,
    });

    if (!employee) {
      throw new NotFoundError(
        "Employee not found"
      );
    }

    logger.warn("Employee Deleted", {
      employeeId: employee._id,
      userId,
    });

    return sendResponse(
      res,
      200,
      true,
      "Employee deleted successfully"
    );
  } catch (error: any) {
    logger.error("Delete Employee Failed", {
      error: error.message,
    });

    next(error);
  }
};
