// src/controllers/attendance.controller.ts

import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { Attendance } from "../models/attendance.model";
import { sendResponse } from "../util/response";
import { logger } from "../util/logger";
import { NotFoundError } from "../util/errors";

// ===================================================
// CREATE + UPDATE ATTENDANCE
// ===================================================
export const checkIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;

    const {
      id,
      employeeId,
      checkIn,
      checkOut,
      status,
      date,
    } = req.body;

    // ===============================
    // UPDATE
    // ===============================
    if (id) {
      const attendance =
        await Attendance.findOne({
          _id: id,
          userId,
        });

      if (!attendance) {
        throw new NotFoundError(
          "Attendance not found"
        );
      }

      attendance.employeeId =
        employeeId ||
        attendance.employeeId;

      attendance.checkIn = checkIn
        ? new Date(checkIn)
        : attendance.checkIn;

      attendance.checkOut = checkOut
        ? new Date(checkOut)
        : attendance.checkOut;

      attendance.status =
        status || attendance.status;

      await attendance.save();

      logger.info(
        "Attendance Updated",
        {
          userId,
          id,
        }
      );

      return sendResponse(
        res,
        200,
        true,
        "Attendance updated successfully",
        attendance
      );
    }

    // ===============================
    // CREATE
    // ===============================
    const attendance =
      await Attendance.create({
        userId,
        employeeId,
        date: date
          ? new Date(date)
          : new Date(),

        checkIn: checkIn
          ? new Date(checkIn)
          : null,

        checkOut: checkOut
          ? new Date(checkOut)
          : null,

        status:
          status || "PRESENT",
      });

    logger.info(
      "Attendance Created",
      {
        userId,
        employeeId,
      }
    );

    return sendResponse(
      res,
      201,
      true,
      "Attendance created successfully",
      attendance
    );
  } catch (err) {
    next(err);
  }
};

// ===================================================
// DELETE ATTENDANCE
// ===================================================
export const deleteAttendance =
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const userId =
        req.user?.userId;

      const { id } = req.params;

      const attendance =
        await Attendance.findOneAndDelete(
          {
            _id: id,
            userId,
          }
        );

      if (!attendance) {
        throw new NotFoundError(
          "Attendance not found"
        );
      }

      logger.info(
        "Attendance Deleted",
        {
          userId,
          id,
        }
      );

      return sendResponse(
        res,
        200,
        true,
        "Attendance deleted successfully",
        attendance
      );
    } catch (err) {
      next(err);
    }
  };

// ===================================================
// GET ALL ATTENDANCE
// ===================================================
export const getAttendance =
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const userId =
        req.user?.userId;

      const data =
        await Attendance.find({
          userId,
        })
          .populate("employeeId")
          .sort({
            createdAt: -1,
          });

      return sendResponse(
        res,
        200,
        true,
        "Attendance fetched",
        data
      );
    } catch (err) {
      next(err);
    }
  };
