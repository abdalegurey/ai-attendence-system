import type { Request, Response } from "express";
import { EmployeeRole } from "../models";

// CREATE ROLE
export const createRole = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { name, description } = req.body;

    // 🔥 FIX: duplicate check
    const existing = await EmployeeRole.findOne({
      name,
      userId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Role already exists",
      });
    }

    const role = await EmployeeRole.create({
      name,
      description,
      userId,
    });

    res.status(201).json({
      success: true,
      message: "Role created successfully",
      data: role,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL ROLES (only logged-in user)
export const getRoles = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const roles = await EmployeeRole.find({ userId }).populate(
      "userId",
      "name email"
    );

    res.json({
      success: true,
      data: roles,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE ROLE
export const getRole = async (req: Request, res: Response) => {
  try {
    const userId =  req.user?.userId;

    const role = await EmployeeRole.findOne({
      _id: req.params.id,
      userId,
    });

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    res.json({
      success: true,
      data: role,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE ROLE
export const updateRole = async (req: Request, res: Response) => {
  try {
    const userId =  req.user?.userId;

    const role = await EmployeeRole.findOneAndUpdate(
      {
        _id: req.params.id,
        userId,
      },
      req.body,
      { new: true }
    );

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    res.json({
      success: true,
      message: "Updated successfully",
      data: role,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE ROLE
export const deleteRole = async (req: Request, res: Response) => {
  try {
    const userId =  req.user?.userId;

    const role = await EmployeeRole.findOneAndDelete({
      _id: req.params.id,
      userId,
    });

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    res.json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
