import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error.js";

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next(new AppError(404, `Route ${req.originalUrl} not found.`));
};
