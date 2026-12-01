import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error.js";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const statusCode: number = err instanceof AppError ? err.statusCode : 500;

  const message =
    statusCode === 500
      ? "Internal Server Error..."
      : err instanceof Error
        ? err.message
        : "Something went wrong...";

  console.log(err);

  res.status(statusCode).json({ success: false, message });
};
