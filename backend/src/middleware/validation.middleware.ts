import type z from "zod";
import  type { Request, Response, NextFunction } from "express";
import { object, ZodError } from "zod";
import { AppError, ValidationError } from "../util/errors";
//import { AppError, ValidationError } from "@/util/errors";

export const validate=(schema: z.ZodType<any>)=>{


    return (req: Request, res: Response, next: NextFunction)=>{

        try {

            const validated= schema.parse(req.body)
             req.body = validated;
      next();
            
        } catch (error) {

              if (error instanceof ZodError) {
        // convert zod error to json

        const errors = error.issues.map((issue) => ({
          
          path: issue.path.join("."),

      
          message: issue.message,
        }));

        

        res.status(400).json({
            status:"error",
            message:"validation error",
            errors
        })
      next(new ValidationError("Validation error", errors));
      // return next(new Error("Validation error"));
       next(errors)
      } else {
       next(new AppError("Validation error", 400));
      //  next(error)
      }
            
        }

    }

}

export const  validateQuery= (schema: z.ZodType<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse(req.query);
      Object.assign(req.query, validated)
    
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        }));

        return next(new ValidationError("Validation error", errors));
        //return next(new Error("Validation error"));
      }

      return next(error);
    }
  };
};
