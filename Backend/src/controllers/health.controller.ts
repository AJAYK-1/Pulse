import { Request, Response } from "express";
import { HealthService } from "../services/health.service.js";

export class HealthController {
  private healthService: HealthService;

  constructor() {
    this.healthService = new HealthService();
  }

  checkHealth = (req: Request, res: Response): void => {
    const result = this.healthService.getHealthStatus();

    res.status(200).json(result);
  };
}
